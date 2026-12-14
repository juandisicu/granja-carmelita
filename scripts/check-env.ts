// Revisa que estén definidas todas las variables de .env.example.
// Uso: npm run env:check   (lee .env.local; en Hostinger, las de hPanel)
// No imprime valores, solo nombres.
import { config } from 'dotenv';
import { readFileSync } from 'node:fs';

config({ path: '.env.local', quiet: true });

const nombres = readFileSync('.env.example', 'utf8')
  .split('\n')
  .map((l) => l.match(/^([A-Z0-9_]+)=/)?.[1])
  .filter((n): n is string => Boolean(n));

// Las que el sitio necesita en producción; el resto tiene un valor por defecto.
const OBLIGATORIAS = ['DATABASE_URL', 'AUTH_SECRET', 'NEXT_PUBLIC_SITE_URL', 'NEXT_PUBLIC_WHATSAPP'];
// En Vercel cada visita puede caer en otra instancia: sin Upstash el límite de
// intentos (login y formularios) queda en memoria y casi no frena a nadie.
// Para revisar las de Vercel desde tu PC: VERCEL=1 npm run env:check
if (process.env.VERCEL) OBLIGATORIAS.push('UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN');

let faltan = 0;
for (const n of nombres) {
  const ok = Boolean(process.env[n]);
  const marca = ok ? 'ok      ' : OBLIGATORIAS.includes(n) ? 'FALTA   ' : 'vacía   ';
  if (!ok && OBLIGATORIAS.includes(n)) faltan++;
  console.log(marca + n);
}

// Una clave nunca debe ir en NEXT_PUBLIC_ (se manda al navegador).
const sospechosas = Object.keys(process.env).filter((n) => n.startsWith('NEXT_PUBLIC_') && /SECRET|PASS|TOKEN|KEY/.test(n));
if (sospechosas.length) {
  console.error(`\nPELIGRO: variables públicas con nombre de secreto: ${sospechosas.join(', ')}`);
  process.exit(1);
}
if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.length < 32) {
  console.error('\nAUTH_SECRET debe tener al menos 32 caracteres.');
  process.exit(1);
}
console.log(faltan ? `\nFaltan ${faltan} obligatorias para producción.` : '\nTodo listo.');
process.exit(faltan ? 1 : 0);
