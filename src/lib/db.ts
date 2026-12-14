import 'server-only';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';
import { env } from './env';

// PostgreSQL. DATABASE_URL = postgresql://usuario:password@host:5432/basedatos
// (con ?sslmode=require si el proveedor lo pide).
function createClient() {
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function db() {
  globalForPrisma.prisma ??= createClient();
  return globalForPrisma.prisma;
}
