import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Foto } from '@/components/Foto';
import { LogoServicio } from '@/components/LogoServicio';
import { ChevronLeft, WhatsApp } from '@/components/icons';
import { DisponibilidadToggle } from '@/components/reservas/DisponibilidadToggle';
import { getServicios } from '@/lib/data';
import { hoyMx } from '@/lib/fechas';
import { whatsappLink } from '@/lib/public';
import { chipsDe, extraTexto, numeroPaquete, pesos } from '@/lib/servicios';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

async function cargar(slug: string) {
  const paquetes = await getServicios();
  const i = paquetes.findIndex((s) => s.slug === slug);
  return i === -1 ? null : { s: paquetes[i], numero: numeroPaquete(i) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await cargar((await params).slug);
  return r
    ? { title: r.s.nombre, description: r.s.historiaCorta ?? r.s.descripcion, alternates: { canonical: `/servicios/${r.s.slug}` } }
    : {};
}

// Detalle del paquete (SLIDER_SERVICIOS_PROTOTIPO.html): ficha con historia,
// chips, incluye y extras; el calendario solo se despliega bajo demanda.
export default async function ServicioPage({ params }: Props) {
  const r = await cargar((await params).slug);
  if (!r) notFound();
  const { s, numero } = r;

  return (
    <>
      <section className="page-hero">
        <Foto etiqueta={`${s.nombre} · foto principal`} priority />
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
                <LogoServicio slug={s.slug} nombre={s.nombre} className="ficha-logo" />
                {s.historiaCorta && <p className="ficha-story">{s.historiaCorta}</p>}
                <ul className="chips" aria-label="Datos del paquete">
                  {chipsDe(s).map((c) => <li key={c} className="chip">{c}</li>)}
                </ul>
                {s.precios.length > 1 && (
                  <table className="precios">
                    <caption className="sr-only">Precios</caption>
                    <tbody>
                      {s.precios.map((p) => (
                        <tr key={p.concepto}><th scope="row">{p.concepto}</th><td>{pesos(p.monto)}</td></tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {s.imagenUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="ficha-img" src={s.imagenUrl} alt={`Paquete ${s.nombre}: qué incluye y precio`} loading="lazy" />
                ) : (
                  <Foto etiqueta={`Imagen de ${s.nombre}`} className="ficha-img" />
                )}
              </div>

              <div className="ficha-col">
                {s.incluye.length > 0 && (
                  <div>
                    <h3>Incluye</h3>
                    <ul className="checklist">{s.incluye.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                )}
                {s.incluye.length === 0 && <p className="notice">[Lo que incluye este paquete está por confirmarse. Pregúntanos por WhatsApp.]</p>}
                {s.extras.length > 0 && (
                  <div>
                    <h3>Extras</h3>
                    <ul className="checklist">
                      {s.extras.map((x) => (
                        <li key={x.slug}>{x.nombre}: {extraTexto(x)}</li>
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
