// Crea (o actualiza la contraseña de) un administrador.
// Uso: npm run admin:create -- correo@dominio "Nombre" "contraseña-larga"
import { config } from 'dotenv';
config({ path: '.env.local' });

import bcrypt from 'bcryptjs';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client';

const [email, nombre, password] = process.argv.slice(2);
if (!email || !nombre || !password || password.length < 10) {
  console.error('Uso: npm run admin:create -- correo "Nombre" "contraseña (mín. 10 caracteres)"');
  process.exit(1);
}

const url = process.env.DATABASE_URL;
if (!url) throw new Error('Falta DATABASE_URL en .env.local');
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url.replace(/^mysql:\/\//, 'mariadb://')) });

async function main() {
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.admin.upsert({
    where: { email: email.toLowerCase() },
    update: { passwordHash, nombre },
    create: { email: email.toLowerCase(), nombre, passwordHash },
  });
  console.log(`Admin ${email} listo.`);
}

main().finally(() => prisma.$disconnect());
