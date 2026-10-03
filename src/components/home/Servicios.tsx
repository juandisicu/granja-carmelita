import Link from 'next/link';
import type { ServicioPublico } from '@/content/sitio';
import { precioTexto } from '@/lib/data';
import { whatsappLink } from '@/lib/public';
import { Foto } from '../Foto';
import { Clock, Users, WhatsApp } from '../icons';

export function capacidadTexto(s: ServicioPublico) {
  return s.capacidadMin ? `${s.capacidadMin}–${s.capacidadMax} personas` : `Hasta ${s.capacidadMax} personas`;
}

export function Servicios({ servicios }: { servicios: ServicioPublico[] }) {
  const paquetes = servicios.filter((s) => !s.esExtra);
  const extras = servicios.filter((s) => s.esExtra);

  return (
    <section id="servicios" className="section" aria-labelledby="servicios-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <span className="script">elige tu día</span>
          <h2 id="servicios-titulo">Paquetes</h2>
          <p className="lead">Precios claros desde el principio. Elige el paquete, revisa la fecha y nos escribes.</p>
        </header>

        <div className="services">
          {paquetes.map((s, i) => (
            <article key={s.id} className="service" data-reveal style={{ '--i': i } as React.CSSProperties}>
              <Foto etiqueta={s.nombre} src={s.imagenUrl} alt={s.nombre} alt2={i % 2 === 1} />
              <div className="service-body">
                <h3>{s.nombre}</h3>
                <div className="service-meta">
                  <span><Users />{capacidadTexto(s)}</span>
                  {s.duracion && <span><Clock />{s.duracion}</span>}
                </div>
                <p>{s.descripcion}</p>
                {s.incluye.length > 0 && (
                  <ul className="checklist" aria-label="Incluye">
                    {s.incluye.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                )}
                <p className="service-price">Desde<strong>{precioTexto(s)}</strong></p>
                <div className="service-actions">
                  <Link href={`/servicios/${s.slug}`} className="btn btn--ghost">Ver detalle</Link>
                  <a
                    className="btn btn--wa"
                    href={whatsappLink(`Hola, me interesa el ${s.nombre}. ¿Qué fechas tienen disponibles?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsApp /> Preguntar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {extras.map((s) => (
          <div key={s.id} className="extra">
            <div>
              <span className="badge">Extra</span>
              <h3 style={{ marginTop: 8 }}>{s.nombre}</h3>
              <p>{s.descripcion} Costo adicional: {precioTexto(s)}{s.duracion ? ` · ${s.duracion}` : ''}.</p>
            </div>
            <a
              className="btn btn--ghost"
              href={whatsappLink(`Hola, quiero agregar ${s.nombre.toLowerCase()} a mi reserva.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agregar a mi paquete
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
