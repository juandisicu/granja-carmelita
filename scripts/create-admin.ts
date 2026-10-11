// Crea (o actualiza la contraseña de) un administrador.
// Uso: npm run admin:create -- correo@dominio "Nombre"
// La contraseña se pide al correr (no se ve al escribirla) para que no quede en
// el historial de la terminal. Para automatizar: variable ADMIN_PASSWORD.
import { config } from 'dotenv';
config({ path: '.env.local' });

import { createInterface } from 'node:readline';
import bcrypt from 'bcryptjs';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client';

const MIN = 12;
// Las más usadas; si alguien elige una así, se rechaza aunque sea larga.
const COMUNES = ['123456789012', 'contraseña123', 'password1234', 'qwertyuiop12', 'granjacarmelita', 'carmelita123'];

function pedirOculta(pregunta: string) {
  return new Promise<string>((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    const salida = rl as unknown as { _writeToOutput: (s: string) => void; output: NodeJS.WriteStream };
    salida._writeToOutput = (s) => {
      if (s.includes(pregunta)) salida.output.write(s);
    };
    rl.question(pregunta, (r) => {
      rl.close();
      process.stdout.write('\n');
      resolve(r);
    });
  });
}

const [email, nombre] = process.argv.slice(2);
if (!email || !nombre) {
  console.error('Uso: npm run admin:create -- correo "Nombre"   (la contraseña se pide después)');
  process.exit(1);
}

const url = process.env.DATABASE_URL;
if (!url) throw new Error('Falta DATABASE_URL en .env.local');
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url.replace(/^mysql:\/\//, 'mariadb://')) });

async function main() {
  const password = process.env.ADMIN_PASSWORD || (await pedirOculta(`Contraseña (mín. ${MIN} caracteres): `));
  if (password.length < MIN || COMUNES.some((c) => password.toLowerCase().includes(c))) {
    console.error(`Contraseña rechazada: mínimo ${MIN} caracteres y que no sea una de las comunes.`);
    process.exit(1);
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.admin.upsert({
    where: { email: email.toLowerCase() },
    update: { passwordHash, nombre },
    create: { email: email.toLowerCase(), nombre, passwordHash },
  });
  console.log(`Admin ${email} listo.`);
}

main().finally(() => prisma.$disconnect());
