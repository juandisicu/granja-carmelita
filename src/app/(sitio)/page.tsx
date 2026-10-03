import { ComoLlegar } from '@/components/home/ComoLlegar';
import { Contacto } from '@/components/home/Contacto';
import { Faq } from '@/components/home/Faq';
import { Galeria } from '@/components/home/Galeria';
import { Hero } from '@/components/home/Hero';
import { Historia } from '@/components/home/Historia';
import { Numeros } from '@/components/home/Numeros';
import { ReservaCta } from '@/components/home/ReservaCta';
import { ServiciosSlider } from '@/components/home/ServiciosSlider';
import { Testimonios } from '@/components/home/Testimonios';
import { getServicios, getTestimonios } from '@/lib/data';

export const dynamic = 'force-dynamic';

// Orden (REFERENCIAS_WEB.md): Hero → Servicios → Números → Historia → Galería →
// Testimonios → Reservar (franja; el calendario está en /reservas) → FAQ →
// Cómo llegar → Contacto.
export default async function Home() {
  const [servicios, testimonios] = await Promise.all([getServicios(), getTestimonios()]);

  return (
    <>
      <Hero />
      <ServiciosSlider paquetes={servicios.filter((s) => !s.esExtra)} />
      <Numeros />
      <Historia />
      <Galeria />
      <Testimonios testimonios={testimonios} />
      <ReservaCta />
      <Faq />
      <ComoLlegar />
      <Contacto />
    </>
  );
}
