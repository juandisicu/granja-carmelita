import { getServicios } from '@/lib/data';
import { json } from '@/lib/peticion';

export const dynamic = 'force-dynamic';

export async function GET() {
  return json(await getServicios());
}
