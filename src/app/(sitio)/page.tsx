import { ComoLlegar } from '@/components/home/ComoLlegar';
import { Contacto } from '@/components/home/Contacto';
import { Disponibilidad } from '@/components/home/Disponibilidad';
import { Faq } from '@/components/home/Faq';
import { Galeria } from '@/components/home/Galeria';
import { Hero } from '@/components/home/Hero';
import { Historia } from '@/components/home/Historia';
import { Numeros } from '@/components/home/Numeros';
import { Servicios } from '@/components/home/Servicios';
import { Testimonios } from '@/components/home/Testimonios';
import { getServicios, getTestimonios } from '@/lib/data';
import { hoyMx } from '@/lib/fechas';

export const dynamic = 'force-dynamic';

// Orden (REFERENCIAS_WEB.md): Hero → Servicios → Números → Historia → Galería →
// Testimonios → Disponibilidad → FAQ → Cómo llegar → Contacto.
export default async function Home({ searchParams }: { searchParams: Promise<{ servicio?: string }> }) {
  const [{ servicio }, servicios, testimonios] = await Promise.all([searchParams, getServicios(), getTestimonios()]);
  const paquetes = servicios.filter((s) => !s.esExtra);
  const inicial = paquetes.find((s) => s.slug === servicio)?.slug ?? paquetes[0]?.slug;
  const hoy = hoyMx();

  return (
    <>
      <Hero />
      <Servicios servicios={servicios} />
      <Numeros />
      <Historia />
      <Galeria />
      <Testimonios testimonios={testimonios} />
      {inicial && <Disponibilidad servicios={paquetes} servicioInicial={inicial} mesInicial={hoy.slice(0, 7)} hoy={hoy} />}
      <Faq />
      <ComoLlegar />
      <Contacto />
    </>
  );
}
