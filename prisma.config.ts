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
    // En Hostinger la define hPanel; sin ella, `prisma generate` igual funciona.
    url: process.env.DATABASE_URL ?? 'mysql://localhost:3306/granja',
  },
});
