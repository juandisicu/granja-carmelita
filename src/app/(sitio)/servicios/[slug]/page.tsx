import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Foto } from '@/components/Foto';
import { capacidadTexto } from '@/components/home/Servicios';
import { ChevronLeft, Clock, Users, WhatsApp } from '@/components/icons';
import { getServicio, precioTexto } from '@/lib/data';
import { whatsappLink } from '@/lib/public';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getServicio((await params).slug);
  return s ? { title: s.nombre, description: s.descripcion } : {};
}

export default async function ServicioPage({ params }: Props) {
  const s = await getServicio((await params).slug);
  if (!s || s.esExtra) notFound();

  return (
    <>
      <section className="page-hero">
        <Foto etiqueta={`${s.nombre} · foto principal`} src={s.imagenUrl} alt={s.nombre} priority />
        <div className="wrap"><h1>{s.nombre}</h1></div>
      </section>
      <section className="section">
        <div className="wrap">
          <Link href="/#servicios" className="back"><ChevronLeft width={16} height={16} /> Todos los paquetes</Link>
          <div className="detail">
            <div>
              <p className="lead" style={{ color: 'var(--text)' }}>{s.descripcion}</p>
              <div className="thumbs">
                {[1, 2, 3].map((n) => <Foto key={n} etiqueta={`Foto ${n}`} alt2={n === 2} />)}
              </div>
            </div>
            <aside className="panel" style={{ display: 'grid', gap: 16 }}>
              <p className="service-price">Desde<strong>{precioTexto(s)}</strong></p>
              <div className="service-meta">
                <span><Users />{capacidadTexto(s)}</span>
                {s.duracion && <span><Clock />{s.duracion}</span>}
              </div>
              {s.incluye.length > 0 && (
                <>
                  <h3>Incluye</h3>
                  <ul className="checklist">{s.incluye.map((x) => <li key={x}>{x}</li>)}</ul>
                </>
              )}
              <Link href={`/?servicio=${s.slug}#disponibilidad`} className="btn btn--primary btn--block">Ver fechas disponibles</Link>
              <a
                className="btn btn--wa btn--block"
                href={whatsappLink(`Hola, me interesa el ${s.nombre}. ¿Qué fechas tienen disponibles?`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsApp /> Preguntar por WhatsApp
              </a>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
