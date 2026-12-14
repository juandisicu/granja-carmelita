import { esFecha } from './fechas';
import { z } from './zod';

const telefono = z.string().trim().regex(/^[+\d\s()-]{10,20}$/, 'Escribe un teléfono de 10 dígitos.');
const email = z.string().trim().email('Correo no válido.').max(160);
// Campo opcional: "" del formulario cuenta como vacío.
const vacioAUndefined = (v: unknown) => (v === '' || v === null ? undefined : v);

export const solicitudSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre.').max(120),
  telefono,
  email: z.preprocess(vacioAUndefined, email.optional()),
  servicio: z.preprocess(vacioAUndefined, z.string().trim().max(120).optional()),
  fecha: z.preprocess(vacioAUndefined, z.string().refine(esFecha, 'Fecha no válida.').optional()),
  personas: z.preprocess(vacioAUndefined, z.coerce.number().int().min(1, 'Mínimo 1 persona.').max(500).optional()),
  mensaje: z.preprocess(vacioAUndefined, z.string().trim().max(1000).optional()),
  aceptaAviso: z.literal(true, { error: 'Debes aceptar el Aviso de Privacidad.' }),
  aceptaPromos: z.boolean().default(false),
  empresa: z.string().optional(), // honeypot: los humanos lo dejan vacío
});

export const testimonioSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre.').max(120),
  texto: z.string().trim().min(10, 'Cuéntanos un poco más.').max(800),
  estrellas: z.coerce.number().int().min(1).max(5),
  autorizaPublicar: z.boolean().default(false),
  aceptaAviso: z.literal(true, { error: 'Debes aceptar el Aviso de Privacidad.' }),
  empresa: z.string().optional(),
});

export const arcoSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre.').max(120),
  email,
  tipo: z.enum(['A', 'R', 'C', 'O', 'revocacion']),
  detalle: z.string().trim().min(10, 'Describe tu solicitud.').max(2000),
  empresa: z.string().optional(),
});
