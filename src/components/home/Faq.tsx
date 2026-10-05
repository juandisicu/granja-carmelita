import type { ContenidoSitio } from '@/content/sitio';

export function Faq({ faq }: { faq: ContenidoSitio['faq'] }) {
  return (
    <section id="preguntas" className="section" aria-labelledby="faq-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <h2 id="faq-titulo">Preguntas frecuentes</h2>
        </header>
        <div className="faq">
          {faq.map((f) => (
            <details key={f.p}>
              <summary>{f.p}</summary>
              <p>{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
