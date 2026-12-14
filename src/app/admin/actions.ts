'use server';

import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import type { Prisma } from '@/generated/prisma/client';
import { z } from '@/lib/zod';
import { cerrarSesion, crearSesion, esDispositivoDe, recordarDispositivo, requireAdmin } from '@/lib/auth';
import { SECCIONES, type Seccion } from '@/lib/contenido';
import { getServicios } from '@/lib/data';
import { db } from '@/lib/db';
import { puedeApartar } from '@/lib/disponibilidad';
import { esFecha, isoADate } from '@/lib/fechas';
import { bloqueado, ipDeHeaders, limitar, registrarFallo } from '@/lib/peticion';

export type EstadoForm = { error?: string; ok?: string } | undefined;

const texto = (max: number) => z.string().trim().max(max);
const opcional = (v: FormDataEntryValue | null) => (v === null || v === '' ? undefined : v);
const fechaIso = z.string().refine(esFecha, 'Fecha no válida.');
// URL completa o ruta del propio sitio (/paquetes/nogal.webp).
// Solo https; "//otro-sitio" no cuenta como ruta propia.
const urlImagen = z.string().trim().max(500).regex(/^(https:\/\/|\/(?!\/))\S+$/, 'La imagen debe ser una URL (https://…) o una ruta (/paquetes/…).');
// IDs que llegan de los formularios del panel: entero positivo o error claro.
const idDe = (form: FormData) => z.coerce.number().int().positive().parse(form.get('id'));
const idOpcional = (form: FormData) => z.coerce.number().int().positive().safeParse(form.get('id')).data ?? null;
const lineas = (v: FormDataEntryValue | null) => String(v ?? '').split('\n').map((l) => l.trim()).filter(Boolean);

/* ── Sesión ───────────────────────────────── */

// Hash de relleno: si el correo no existe, igual se compara (mismo tiempo de respuesta).
let hashFalso: string | undefined;
const HASH_FALSO = () => (hashFalso ??= bcrypt.hashSync('correo-inexistente', 12));

export async function login(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  const ip = ipDeHeaders(await headers());
  if (await limitar(`login:${ip}`, 8, 15 * 60_000)) return { error: 'Demasiados intentos. Espera 15 minutos.' };

  const email = String(form.get('email') ?? '').trim().toLowerCase().slice(0, 200);
  const password = String(form.get('password') ?? '');
  // Además del límite por IP, 10 fallos por correo en 15 minutos frenan a quien
  // prueba contraseñas desde muchas IPs contra la misma cuenta. No aplica en un
  // navegador donde ese admin ya entró (dispositivo de confianza): así nadie
  // puede dejarlo afuera fallando a propósito con su correo.
  const claveCorreo = `login-mail:${email}`;
  const VENTANA_CORREO = 15 * 60_000;
  if ((await bloqueado(claveCorreo, 10, VENTANA_CORREO)) && !(await esDispositivoDe(email))) {
    return { error: 'Demasiados intentos con este correo. Espera 15 minutos.' };
  }
  const admin = await db().admin.findUnique({ where: { email } });
  const valido = await bcrypt.compare(password, admin?.passwordHash ?? HASH_FALSO());
  if (!admin || !valido) {
    await registrarFallo(claveCorreo, 10, VENTANA_CORREO);
    return { error: 'Correo o contraseña incorrectos.' };
  }

  await crearSesion({ adminId: admin.id, nombre: admin.nombre });
  await recordarDispositivo(email);
  redirect('/admin');
}

export async function logout() {
  await cerrarSesion();
  redirect('/admin/login');
}

export async function logoutOlvidar() {
  await cerrarSesion({ olvidarDispositivo: true });
  redirect('/admin/login');
}

/* ── Reservas ─────────────────────────────── */

const reservaSchema = z.object({
  fecha: fechaIso,
  servicioId: z.coerce.number().int().positive(),
  nombre: texto(120).min(2, 'Escribe el nombre del cliente.'),
  telefono: texto(30).min(10, 'Teléfono no válido.'),
  email: z.string().trim().email('Correo no válido.').max(160).optional(),
  numPersonas: z.coerce.number().int().min(1, 'Mínimo 1 persona.').max(500),
  horaInicio: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  total: z.coerce.number().min(0).optional(),
  anticipo: z.coerce.number().min(0).optional(),
  notas: texto(1000).optional(),
  estado: z.enum(['apartada', 'confirmada']),
  solicitudId: z.coerce.number().int().positive().optional(),
});

// Siguiente código del año: el más alto que exista + 1 (no el conteo, que baja
// si se borra una reserva y repetiría un código). Los números van con 4 dígitos,
// así que el orden de texto coincide con el numérico. Si dos admins lo calculan
// a la vez, el @unique hace fallar al segundo (P2002) y el reintento vuelve a
// leer el más alto, que ya incluye al primero.
async function siguienteCodigo(tx: Prisma.TransactionClient, anio: string) {
  const prefijo = `GC-${anio}-`;
  const ultima = await tx.reserva.findFirst({
    where: { codigo: { startsWith: prefijo } },
    orderBy: { codigo: 'desc' },
    select: { codigo: true },
  });
  const n = ultima ? Number(ultima.codigo.slice(prefijo.length)) || 0 : 0;
  return `${prefijo}${String(n + 1).padStart(4, '0')}`;
}

export async function crearReserva(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  const sesion = await requireAdmin();
  const parsed = reservaSchema.safeParse({
    fecha: form.get('fecha'),
    servicioId: form.get('servicioId'),
    nombre: form.get('nombre'),
    telefono: form.get('telefono'),
    email: opcional(form.get('email')),
    numPersonas: form.get('numPersonas'),
    horaInicio: opcional(form.get('horaInicio')),
    total: opcional(form.get('total')),
    anticipo: opcional(form.get('anticipo')),
    notas: opcional(form.get('notas')),
    estado: form.get('estado'),
    solicitudId: opcional(form.get('solicitudId')),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;

  const servicio = (await getServicios()).find((s) => s.id === d.servicioId);
  if (!servicio) return { error: 'Paquete no encontrado.' };
  if (!(await puedeApartar(d.fecha, servicio, d.numPersonas))) {
    return { error: 'Esa fecha ya no está disponible para este paquete (ocupada, bloqueada o sin cupo).' };
  }

  // Reintento por si dos admins generan el mismo código a la vez.
  let creada = false;
  for (let intento = 0; intento < 3 && !creada; intento++) {
    try {
      await db().$transaction(async (tx) => {
        const cliente = await tx.cliente.create({ data: { nombre: d.nombre, telefono: d.telefono, email: d.email } });
        await tx.reserva.create({
          data: {
            codigo: await siguienteCodigo(tx, d.fecha.slice(0, 4)),
            clienteId: cliente.id,
            servicioId: d.servicioId,
            fecha: isoADate(d.fecha),
            horaInicio: d.horaInicio,
            numPersonas: d.numPersonas,
            estado: d.estado,
            total: d.total,
            anticipo: d.anticipo,
            notas: d.notas,
            creadaPor: sesion.adminId,
            solicitudId: d.solicitudId,
          },
        });
        if (d.solicitudId) {
          await tx.solicitud.update({ where: { id: d.solicitudId }, data: { estado: 'convertida' } });
          // El consentimiento de la solicitud pasa a estar ligado al cliente.
          await tx.consentimiento.updateMany({ where: { solicitudId: d.solicitudId }, data: { clienteId: cliente.id } });
        }
      });
      creada = true;
    } catch (e) {
      if ((e as { code?: string }).code !== 'P2002') throw e;
    }
  }
  if (creada) redirect(`/admin/dia/${d.fecha}?ok=reserva`);
  return { error: 'No se pudo generar el código de reserva. Intenta de nuevo.' };
}

export async function cambiarEstadoReserva(form: FormData) {
  await requireAdmin();
  const id = idDe(form);
  const estado = z.enum(['apartada', 'confirmada', 'cancelada', 'completada']).parse(form.get('estado'));
  const r = await db().reserva.update({ where: { id }, data: { estado } });
  redirect(`/admin/dia/${r.fecha.toISOString().slice(0, 10)}`);
}

/* ── Bloqueos ─────────────────────────────── */

export async function crearBloqueo(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  await requireAdmin();
  const parsed = z
    .object({
      fechaInicio: fechaIso,
      fechaFin: fechaIso,
      servicioId: z.coerce.number().int().positive().optional(),
      motivo: texto(200).optional(),
    })
    .refine((b) => b.fechaFin >= b.fechaInicio, 'La fecha final debe ser igual o posterior a la inicial.')
    .safeParse({
      fechaInicio: form.get('fechaInicio'),
      fechaFin: opcional(form.get('fechaFin')) ?? form.get('fechaInicio'),
      servicioId: opcional(form.get('servicioId')),
      motivo: opcional(form.get('motivo')),
    });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;
  await db().bloqueo.create({
    data: { fechaInicio: isoADate(d.fechaInicio), fechaFin: isoADate(d.fechaFin), servicioId: d.servicioId ?? null, motivo: d.motivo },
  });
  redirect(`/admin/dia/${d.fechaInicio}?ok=bloqueo`);
}

export async function eliminarBloqueo(form: FormData) {
  await requireAdmin();
  const b = await db().bloqueo.delete({ where: { id: idDe(form) } });
  const volver = fechaIso.safeParse(form.get('volver')).data;
  redirect(`/admin/dia/${volver ?? b.fechaInicio.toISOString().slice(0, 10)}`);
}

/* ── Solicitudes ──────────────────────────── */

export async function cambiarEstadoSolicitud(form: FormData) {
  await requireAdmin();
  const estado = z.enum(['nueva', 'contactada', 'descartada']).parse(form.get('estado'));
  await db().solicitud.update({ where: { id: idDe(form) }, data: { estado } });
  redirect('/admin/solicitudes');
}

/* ── Paquetes ─────────────────────────────── */

const servicioSchema = z.object({
  nombre: texto(120).min(2, 'Escribe el nombre.'),
  slug: z.string().trim().regex(/^[a-z0-9-]{2,120}$/, 'El slug solo admite minúsculas, números y guiones.'),
  descripcion: texto(300).min(5, 'Escribe una descripción corta.'),
  historiaCorta: texto(600).optional(),
  chips: z.array(texto(40)).max(5),
  animal: texto(40).optional(),
  animalImg: urlImagen.optional(),
  incluye: z.array(texto(120)).max(15),
  precios: z.array(z.object({ concepto: texto(80).min(1), monto: z.number().positive() })).max(6),
  tipo: z.enum(['exclusivo', 'por_cupo']),
  capacidadMin: z.coerce.number().int().min(1).optional(),
  capacidadMax: z.coerce.number().int().min(1).optional(),
  capacidadDetalle: texto(120).optional(),
  duracion: texto(60).optional(),
  activo: z.boolean(),
  orden: z.coerce.number().int().default(0),
  imagenUrl: urlImagen.optional(),
});

// "1 cabaña · 2 personas | 3500" → { concepto, monto }. Una línea sin "|" no es válida.
function leerPrecios(v: FormDataEntryValue | null) {
  return lineas(v).map((l) => {
    const [concepto, monto] = l.split('|').map((x) => x.trim());
    return { concepto: concepto ?? '', monto: Number((monto ?? '').replace(/[$,\s]/g, '')) };
  });
}

export async function guardarServicio(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  await requireAdmin();
  const parsed = servicioSchema.safeParse({
    nombre: form.get('nombre'),
    slug: form.get('slug'),
    descripcion: form.get('descripcion'),
    historiaCorta: opcional(form.get('historiaCorta')),
    chips: lineas(form.get('chips')),
    animal: opcional(form.get('animal')),
    animalImg: opcional(form.get('animalImg')),
    incluye: lineas(form.get('incluye')),
    precios: leerPrecios(form.get('precios')),
    tipo: form.get('tipo'),
    capacidadMin: opcional(form.get('capacidadMin')),
    capacidadMax: opcional(form.get('capacidadMax')),
    capacidadDetalle: opcional(form.get('capacidadDetalle')),
    duracion: opcional(form.get('duracion')),
    activo: form.get('activo') === 'on',
    orden: form.get('orden') || 0,
    imagenUrl: opcional(form.get('imagenUrl')),
  });
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return { error: i.path[0] === 'precios' ? 'Cada precio va en una línea: concepto | monto (ej. "Evento de 6 horas | 3500").' : i.message };
  }
  const d = parsed.data;
  // El precio "desde" es el más bajo de las opciones; sin opciones = pendiente.
  const datos = {
    ...d,
    capacidadMin: d.capacidadMin ?? null,
    capacidadMax: d.capacidadMax ?? null,
    precioBase: d.precios.length ? Math.min(...d.precios.map((p) => p.monto)) : 0,
  };
  const extras = form.getAll('extras').map((v) => ({ id: Number(v) })).filter((e) => e.id > 0);
  const id = idOpcional(form);
  try {
    if (id) await db().servicio.update({ where: { id }, data: { ...datos, extras: { set: extras } } });
    else await db().servicio.create({ data: { ...datos, extras: { connect: extras } } });
  } catch (e) {
    if ((e as { code?: string }).code === 'P2002') return { error: 'Ya existe un paquete con ese slug.' };
    throw e;
  }
  redirect('/admin/paquetes?ok=1');
}

/* ── Extras ───────────────────────────────── */

export async function guardarExtra(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  await requireAdmin();
  const parsed = z
    .object({
      nombre: texto(120).min(2, 'Escribe el nombre del extra.'),
      slug: z.string().trim().regex(/^[a-z0-9-]{2,60}$/, 'El slug solo admite minúsculas, números y guiones.'),
      monto: z.coerce.number().min(0).optional(),
      unidad: z.enum(['hora', 'persona', 'pieza']),
      activo: z.boolean(),
    })
    .safeParse({
      nombre: form.get('nombre'),
      slug: form.get('slug'),
      monto: opcional(form.get('monto')),
      unidad: form.get('unidad'),
      activo: form.get('activo') === 'on',
    });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const data = { ...parsed.data, monto: parsed.data.monto ?? null };
  const id = idOpcional(form);
  try {
    if (id) await db().extra.update({ where: { id }, data });
    else await db().extra.create({ data: { ...data, orden: await db().extra.count() } }); // al final de la lista
  } catch (e) {
    if ((e as { code?: string }).code === 'P2002') return { error: 'Ya existe un extra con ese slug.' };
    throw e;
  }
  redirect('/admin/extras?ok=1');
}

/* ── Reseñas ──────────────────────────────── */

export async function moderarTestimonio(form: FormData) {
  await requireAdmin();
  const id = idDe(form);
  const accion = form.get('accion');
  if (accion === 'eliminar') await db().testimonio.delete({ where: { id } });
  else await db().testimonio.update({ where: { id }, data: { aprobado: accion === 'aprobar' } });
  redirect('/admin/resenas');
}

export async function crearTestimonio(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  await requireAdmin();
  const parsed = z
    .object({
      nombre: texto(120).min(2, 'Escribe el nombre.'),
      texto: texto(800).min(5, 'Escribe la reseña.'),
      estrellas: z.coerce.number().int().min(1).max(5),
      origen: z.enum(['web', 'google', 'instagram']),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  // Se carga a mano solo con permiso del cliente para publicarla.
  await db().testimonio.create({ data: { ...parsed.data, aprobado: true, autorizaPublicar: true } });
  redirect('/admin/resenas');
}

/* ── ARCO ─────────────────────────────────── */

export async function cambiarEstadoArco(form: FormData) {
  await requireAdmin();
  const estado = z.enum(['recibida', 'en_proceso', 'respondida']).parse(form.get('estado'));
  await db().solicitudArco.update({
    where: { id: idDe(form) },
    data: { estado, fechaRespuesta: estado === 'respondida' ? new Date() : null },
  });
  redirect('/admin/arco');
}

/* ── Contenido del sitio ──────────────────── */

const separar = (linea: string) => linea.split('|').map((c) => c.trim());
// Bloques separados por una línea en blanco.
const bloques = (v: FormDataEntryValue | null) =>
  String(v ?? '').replace(/\r/g, '').split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
const campo = (form: FormData, nombre: string, max: number) => String(form.get(nombre) ?? '').trim().slice(0, max);

function leerSeccion(seccion: Seccion, form: FormData): { valor?: unknown; error?: string } {
  switch (seccion) {
    case 'hero': {
      const lema = String(form.get('lema') ?? '').split(',').map((l) => l.trim()).filter(Boolean).slice(0, 5);
      const valor = { lema, titulo: campo(form, 'titulo', 60), subtitulo: campo(form, 'subtitulo', 120), texto: campo(form, 'texto', 400) };
      if (!valor.titulo) return { error: 'El título no puede ir vacío.' };
      return { valor };
    }
    case 'historia': {
      const parrafos = bloques(form.get('parrafos')).map((p) => p.replace(/\s*\n\s*/g, ' ').slice(0, 1200)).slice(0, 8);
      if (!parrafos.length) return { error: 'Escribe al menos un párrafo.' };
      return { valor: { etiqueta: campo(form, 'etiqueta', 60), titulo: campo(form, 'titulo', 80), parrafos, firma: campo(form, 'firma', 120), rol: campo(form, 'rol', 80) } };
    }
    case 'numeros': {
      const numeros = lineas(form.get('numeros')).slice(0, 8).map(separar);
      if (numeros.some((n) => n.length !== 3)) return { error: 'Cada línea debe tener 3 partes: valor | unidad | texto.' };
      return { valor: numeros.map(([valor, unidad, texto]) => ({ valor: valor.slice(0, 12), unidad: unidad.slice(0, 30), texto: texto.slice(0, 120) })) };
    }
    case 'faq': {
      const faq = bloques(form.get('faq')).slice(0, 30).map((b) => {
        const [p, ...r] = b.split('\n');
        return { p: p.trim().slice(0, 200), r: r.join(' ').trim().slice(0, 1500) };
      });
      if (faq.some((f) => !f.r)) return { error: 'Cada pregunta necesita su respuesta en la línea de abajo.' };
      return { valor: faq };
    }
    case 'llegada': {
      const rutas = lineas(form.get('rutas')).slice(0, 6).map(separar);
      if (rutas.some((r) => r.length !== 4)) return { error: 'Cada ruta debe tener 4 partes: desde | tiempo | vía | referencia.' };
      return {
        valor: {
          direccion: campo(form, 'direccion', 200),
          rutas: rutas.map(([desde, tiempo, via, referencia]) => ({ desde, tiempo, via, referencia })),
          notas: lineas(form.get('notas')).slice(0, 8).map((n) => n.slice(0, 160)),
        },
      };
    }
  }
}

export async function guardarContenido(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  await requireAdmin();
  const seccion = z.enum(SECCIONES).safeParse(form.get('seccion'));
  if (!seccion.success) return { error: 'Sección no válida.' };
  const { valor, error } = leerSeccion(seccion.data, form);
  if (error) return { error };
  const json = valor as Prisma.InputJsonValue;
  await db().contenido.upsert({ where: { clave: seccion.data }, create: { clave: seccion.data, valor: json }, update: { valor: json } });
  revalidatePath('/');
  return { ok: 'Guardado. Ya se ve en el sitio.' };
}

export async function restaurarContenido(form: FormData) {
  await requireAdmin();
  const seccion = z.enum(SECCIONES).parse(form.get('seccion'));
  await db().contenido.deleteMany({ where: { clave: seccion } });
  revalidatePath('/');
  redirect('/admin/contenido?restaurado=' + seccion);
}

/* ── Galería ──────────────────────────────── */

export async function guardarGaleria(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  await requireAdmin();
  const fotos = lineas(form.get('fotos')).slice(0, 60).map(separar);
  for (const [url] of fotos) {
    if (!urlImagen.safeParse(url).success) return { error: `“${url}” no es una URL (https://…) ni una ruta (/galeria/…).` };
  }
  await db().$transaction([
    db().galeria.deleteMany(),
    db().galeria.createMany({ data: fotos.map(([url, alt = ''], orden) => ({ url, alt: alt.slice(0, 200), orden })) }),
  ]);
  revalidatePath('/');
  return { ok: fotos.length ? `Galería guardada (${fotos.length} fotos).` : 'Galería vacía: el sitio muestra las fotos de respaldo.' };
}
