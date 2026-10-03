import 'server-only';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@/generated/prisma/client';
import { env } from './env';

// El driver mariadb también habla con MySQL; solo cambia el esquema de la URL.
function createClient() {
  const url = env.DATABASE_URL.replace(/^mysql:\/\//, 'mariadb://');
  return new PrismaClient({ adapter: new PrismaMariaDb(url) });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function db() {
  globalForPrisma.prisma ??= createClient();
  return globalForPrisma.prisma;
}
