import { getTestimonios } from '@/lib/data';
import { db } from '@/lib/db';
import { hasDatabase } from '@/lib/env';
import { errorValidacion, ipDe, json, leerJson, limitar } from '@/lib/peticion';
import { AVISO_VERSION } from '@/lib/public';
import { testimonioSchema } from '@/lib/validacion';

export const dynamic = 'force-dynamic';

export async function GET() {
  return json(await getTestimonios());
}

// Las reseñas nuevas quedan pendientes hasta que un admin las apruebe.
export async function POST(req: Request) {
  const ip = ipDe(req);
  if (await limitar(`tes:${ip}`, 3)) return json({ ok: false, error: 'Demasiados envíos. Intenta más tarde.' }, 429);

  const parsed = testimonioSchema.safeParse(await leerJson(req));
  if (!parsed.success) return errorValidacion(parsed.error);
  const d = parsed.data;
  if (d.empresa) return json({ ok: true });

  if (hasDatabase()) {
    await db().$transaction([
      db().testimonio.create({
        data: { nombre: d.nombre, texto: d.texto, estrellas: d.estrellas, autorizaPublicar: d.autorizaPublicar, origen: 'web' },
      }),
      db().consentimiento.create({
        data: { contexto: 'testimonio', versionAviso: AVISO_VERSION, aceptaAviso: true, ip },
      }),
    ]);
  }
  return json({ ok: true }, 201);
}
