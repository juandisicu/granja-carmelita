import type { CSSProperties } from 'react';
import type { ContenidoSitio } from '@/content/sitio';
import { Foto } from '../Foto';

// **texto** = negritas (lo único que se permite en los párrafos editables).
function ConNegritas({ texto }: { texto: string }) {
  return texto.split(/\*\*(.+?)\*\*/g).map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));
}

export function Historia({ historia }: { historia: ContenidoSitio['historia'] }) {
  return (
    <section id="historia" className="section" aria-labelledby="historia-titulo">
      <div className="wrap story">
        <div data-reveal="right">
          <Foto etiqueta="Foto de Doña Carmen" src="/galeria/retrato-senora-collar-perlas.webp" alt="Retrato familiar de época: señora con collar de perlas" />
        </div>
        <div className="story-text" data-reveal="left" style={{ '--i': 1 } as CSSProperties}>
          <span className="script" style={{ color: 'var(--accent)' }}>{historia.etiqueta}</span>
          <h2 id="historia-titulo">{historia.titulo}</h2>
          {historia.parrafos.map((p, i) => (
            <p key={i}><ConNegritas texto={p} /></p>
          ))}
          <p className="story-firma">{historia.firma}</p>
          <p className="story-rol">{historia.rol}</p>
        </div>
      </div>
    </section>
  );
}
