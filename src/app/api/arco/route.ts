import { db } from '@/lib/db';
import { hasDatabase } from '@/lib/env';
import { destinoPrivacidad, enviarCorreo } from '@/lib/mail';
import { errorValidacion, ipDe, json, leerJson, limitar } from '@/lib/peticion';
import { arcoSchema } from '@/lib/validacion';

const NOMBRES = { A: 'Acceso', R: 'Rectificación', C: 'Cancelación', O: 'Oposición', revocacion: 'Revocación del consentimiento' };

// POST /api/arco — solicitudes de derechos ARCO (LFPDPPP).
export async function POST(req: Request) {
  if (await limitar(`arco:${ipDe(req)}`, 3)) return json({ ok: false, error: 'Demasiados envíos. Intenta más tarde.' }, 429);

  const parsed = arcoSchema.safeParse(await leerJson(req));
  if (!parsed.success) return errorValidacion(parsed.error);
  const { empresa, ...d } = parsed.data;
  if (empresa) return json({ ok: true });

  if (hasDatabase()) await db().solicitudArco.create({ data: d });

  const destino = destinoPrivacidad();
  if (destino) {
    await enviarCorreo({
      to: destino,
      replyTo: d.email,
      subject: `Solicitud ARCO: ${NOMBRES[d.tipo]}`,
      text: `Nombre: ${d.nombre}\nCorreo: ${d.email}\nDerecho: ${NOMBRES[d.tipo]}\n\n${d.detalle}\n\nRecuerda pedir identificación y responder dentro del plazo legal.`,
    }).catch((e) => console.error('No se pudo enviar el correo ARCO', e));
  }
  return json({ ok: true }, 201);
}
