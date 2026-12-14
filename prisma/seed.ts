// Carga los paquetes reales (con sus extras). Las reseñas no se siembran:
// solo entran reseñas reales (formulario del sitio o /admin/resenas).
// Uso: npm run db:seed. No pisa lo que ya se editó en /admin.
import { config } from 'dotenv';
config({ path: '.env.local' });

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { EXTRAS_DEMO, SERVICIOS_DEMO } from '../src/content/sitio';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('Falta DATABASE_URL en .env.local');
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });

async function main() {
  for (const [orden, e] of EXTRAS_DEMO.entries()) {
    await prisma.extra.upsert({ where: { slug: e.slug }, update: {}, create: { ...e, orden } });
  }
  for (const [orden, s] of SERVICIOS_DEMO.entries()) {
    const { id: _id, extras, ...data } = s;
    await prisma.servicio.upsert({
      where: { slug: s.slug },
      update: {},
      create: { ...data, orden, extras: { connect: extras.map((e) => ({ slug: e.slug })) } },
    });
  }
  console.log('Seed listo.');
}

main().finally(() => prisma.$disconnect());
