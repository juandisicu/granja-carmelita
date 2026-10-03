import type { Metadata } from 'next';
import Link from 'next/link';
import { WhatsApp } from '@/components/icons';
import { Calendario } from '@/components/reservas/Calendario';
import { getServicios } from '@/lib/data';
import { hoyMx } from '@/lib/fechas';
import { whatsappLink } from '@/lib/public';

export const metadata: Metadata = {
  title: 'Reservar',
  description: 'Consulta las fechas disponibles de Granja Carmelita y solicita la tuya por WhatsApp.',
};

export const dynamic = 'force-dynamic';

const PASOS = [
  { titulo: 'Elige paquete y día', texto: 'Revisa en el calendario qué fechas están libres para el paquete que te interesa.' },
  { titulo: 'Envíanos tu solicitud', texto: 'Por WhatsApp, con el mensaje ya escrito, o con el formulario si lo prefieres.' },
  { titulo: 'Apartamos tu fecha', texto: 'Te confirmamos los detalles y la fecha queda reservada para tu grupo.' },
];

export default async function ReservasPage({ searchParams }: { searchParams: Promise<{ servicio?: string }> }) {
  const [{ servicio }, servicios] = await Promise.all([searchParams, getServicios()]);
  const paquetes = servicios.filter((s) => !s.esExtra);
  const inicial = paquetes.find((s) => s.slug === servicio)?.slug ?? paquetes[0]?.slug;
  const hoy = hoyMx();

  return (
    <>
      <section className="section reservas-intro" aria-labelledby="reservas-titulo">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <span className="script">tu fecha</span>
            <h1 id="reservas-titulo">Reserva tu fecha</h1>
            <p className="lead">Elige paquete y día. Te confirmamos por WhatsApp y apartamos la fecha por ti.</p>
          </header>
          <ol className="pasos">
            {PASOS.map((p, i) => (
              <li key={p.titulo} data-reveal style={{ '--i': i } as React.CSSProperties}>
                <span className="paso-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {inicial ? (
        <Calendario servicios={paquetes} servicioInicial={inicial} mesInicial={hoy.slice(0, 7)} hoy={hoy} />
      ) : (
        <p className="wrap notice">Pronto publicaremos los paquetes disponibles.</p>
      )}

      <section className="section">
        <div className="wrap reservas-ayuda" data-reveal>
          <div>
            <h2>¿Tienes dudas?</h2>
            <p className="lead">Qué llevar, mascotas, lluvia o cancelaciones: revisa las preguntas frecuentes o escríbenos.</p>
          </div>
          <div className="acciones-cta">
            <Link href="/#preguntas" className="btn btn--ghost">Preguntas frecuentes</Link>
            <a className="btn btn--wa" href={whatsappLink('Hola, tengo una duda antes de reservar en Granja Carmelita.')} target="_blank" rel="noopener noreferrer">
              <WhatsApp /> Escríbenos
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
