// Carga los paquetes reales (con sus extras) y los testimonios de ejemplo.
// Uso: npm run db:seed. No pisa lo que ya se editó en /admin.
import { config } from 'dotenv';
config({ path: '.env.local' });

import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client';
import { EXTRAS_DEMO, SERVICIOS_DEMO, TESTIMONIOS_DEMO } from '../src/content/sitio';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('Falta DATABASE_URL en .env.local');
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url.replace(/^mysql:\/\//, 'mariadb://')) });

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
  if ((await prisma.testimonio.count()) === 0) {
    await prisma.testimonio.createMany({
      data: TESTIMONIOS_DEMO.map(({ id: _id, ...t }) => ({ ...t, aprobado: true, autorizaPublicar: true })),
    });
  }
  console.log('Seed listo.');
}

main().finally(() => prisma.$disconnect());
