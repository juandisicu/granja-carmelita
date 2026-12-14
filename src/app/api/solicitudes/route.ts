import { getServicio } from '@/lib/data';
import { db } from '@/lib/db';
import { hasDatabase } from '@/lib/env';
import { fechaLarga, isoADate } from '@/lib/fechas';
import { destinoContacto, enviarCorreo } from '@/lib/mail';
import { errorValidacion, ipDe, json, leerJson, limitar } from '@/lib/peticion';
import { AVISO_VERSION } from '@/lib/public';
import { solicitudSchema } from '@/lib/validacion';

// POST /api/solicitudes — el visitante pide una fecha; un admin la confirma
// por WhatsApp y la aparta desde /admin (no hay reserva en línea).
export async function POST(req: Request) {
  const ip = ipDe(req);
  if (await limitar(`sol:${ip}`)) return json({ ok: false, error: 'Demasiadas solicitudes. Intenta más tarde.' }, 429);

  const parsed = solicitudSchema.safeParse(await leerJson(req));
  if (!parsed.success) return errorValidacion(parsed.error);
  const d = parsed.data;
  if (d.empresa) return json({ ok: true }); // bot

  const servicio = d.servicio ? await getServicio(d.servicio) : null;

  if (hasDatabase()) {
    await db().$transaction(async (tx) => {
      const sol = await tx.solicitud.create({
        data: {
          nombre: d.nombre,
          telefono: d.telefono,
          email: d.email,
          servicioId: servicio?.id,
          fechaDeseada: d.fecha ? isoADate(d.fecha) : undefined,
          numPersonas: d.personas,
          mensaje: d.mensaje,
        },
      });
      await tx.consentimiento.create({
        data: { solicitudId: sol.id, contexto: 'solicitud', versionAviso: AVISO_VERSION, aceptaAviso: true, aceptaPromos: d.aceptaPromos, ip },
      });
    });
  }

  const destino = destinoContacto();
  if (destino) {
    await enviarCorreo({
      to: destino,
      replyTo: d.email,
      subject: `Nueva solicitud: ${servicio?.nombre ?? 'Consulta'}${d.fecha ? ` · ${d.fecha}` : ''}`,
      text: [
        `Nombre: ${d.nombre}`,
        `Teléfono: ${d.telefono}`,
        `Correo: ${d.email ?? '—'}`,
        `Servicio: ${servicio?.nombre ?? '—'}`,
        `Fecha deseada: ${d.fecha ? fechaLarga(d.fecha) : '—'}`,
        `Personas: ${d.personas ?? '—'}`,
        `Promociones: ${d.aceptaPromos ? 'sí' : 'no'}`,
        '',
        d.mensaje ?? '',
        '',
        'Confirma con el cliente y aparta la fecha en /admin.',
      ].join('\n'),
    }).catch((e) => console.error('No se pudo enviar el correo de solicitud', e));
  }

  return json({ ok: true }, 201);
}
