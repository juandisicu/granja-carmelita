import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

config({ path: '.env.local' });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    // En Vercel la define el panel del proyecto; sin ella, `prisma generate` igual funciona.
    url: process.env.DATABASE_URL ?? 'postgresql://localhost:5432/granja',
  },
});
