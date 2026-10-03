import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Foto } from '@/components/Foto';
import { ChevronLeft, WhatsApp } from '@/components/icons';
import { DisponibilidadToggle } from '@/components/reservas/DisponibilidadToggle';
import { getServicios } from '@/lib/data';
import { hoyMx } from '@/lib/fechas';
import { whatsappLink } from '@/lib/public';
import { chipsDe, numeroPaquete, precioTexto } from '@/lib/servicios';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

async function cargar(slug: string) {
  const servicios = await getServicios();
  const paquetes = servicios.filter((s) => !s.esExtra);
  const i = paquetes.findIndex((s) => s.slug === slug);
  return i === -1 ? null : { s: paquetes[i], numero: numeroPaquete(i), extras: servicios.filter((x) => x.esExtra) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await cargar((await params).slug);
  return r ? { title: r.s.nombre, description: r.s.historiaCorta ?? r.s.descripcion } : {};
}

// Detalle del paquete (SLIDER_SERVICIOS_PROTOTIPO.html): ficha con historia,
// chips, incluye y extras; el calendario solo se despliega bajo demanda.
export default async function ServicioPage({ params }: Props) {
  const r = await cargar((await params).slug);
  if (!r) notFound();
  const { s, numero, extras } = r;

  return (
    <>
      <section className="page-hero">
        <Foto etiqueta={`${s.nombre} · foto principal`} src={s.imagenUrl} alt={s.nombre} priority />
        <div className="wrap"><h1>{s.nombre}</h1></div>
      </section>

      <section className="section">
        <div className="wrap">
          <Link href="/#servicios" className="back"><ChevronLeft width={16} height={16} /> Todos los servicios</Link>

          <article className="ficha" data-reveal>
            <div className="ficha-head">
              <span className="slide-num">{numero}</span>
              <h2 className="ficha-title">{s.descripcion}</h2>
            </div>

            <div className="ficha-body">
              <div className="ficha-col">
                {s.historiaCorta && <p className="ficha-story">{s.historiaCorta}</p>}
                <ul className="chips" aria-label="Datos del paquete">
                  {chipsDe(s).map((c) => <li key={c} className="chip">{c}</li>)}
                </ul>
                <div className="thumbs">
                  {[1, 2, 3].map((n) => <Foto key={n} etiqueta={`Foto ${n}`} alt2={n === 2} />)}
                </div>
              </div>

              <div className="ficha-col">
                {s.incluye.length > 0 && (
                  <div>
                    <h3>Incluye</h3>
                    <ul className="checklist">{s.incluye.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                )}
                {extras.length > 0 && (
                  <div>
                    <h3>Extras</h3>
                    <ul className="checklist">
                      {extras.map((x) => (
                        <li key={x.slug}>{x.nombre} (costo adicional: {precioTexto(x)})</li>
                      ))}
                    </ul>
                  </div>
                )}
                <a
                  className="btn btn--wa"
                  href={whatsappLink(`Hola, me interesa el ${s.nombre}. Tengo una pregunta.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsApp /> Preguntar por WhatsApp
                </a>
              </div>
            </div>

            <DisponibilidadToggle servicio={s} hoy={hoyMx()} />
          </article>
        </div>
      </section>
    </>
  );
}
