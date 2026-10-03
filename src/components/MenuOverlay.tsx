'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { whatsappLink } from '@/lib/public';
import { Close, WhatsApp } from './icons';
import { ThemeToggle } from './ThemeToggle';

type Item = { href: string; texto: string };

// Menú de pantalla completa. <dialog> con showModal(): atrapa el foco,
// cierra con Esc y deja inerte el resto de la página.
export function MenuOverlay({ links }: { links: Item[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState(false);
  const pathname = usePathname();

  const abrir = () => {
    ref.current?.showModal();
    setAbierto(true);
  };
  const cerrar = () => {
    // Liberar el scroll ya (no en el efecto) para que el salto al ancla funcione.
    document.documentElement.style.overflow = '';
    ref.current?.close();
  };

  // Sin scroll de fondo mientras el menú está abierto.
  useEffect(() => {
    document.documentElement.style.overflow = abierto ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [abierto]);

  // Cambiar de página cierra el menú.
  useEffect(() => { cerrar(); }, [pathname]);

  return (
    <>
      <button type="button" className="menu-btn" aria-label="Abrir menú" aria-haspopup="dialog" aria-expanded={abierto} onClick={abrir}>
        <span aria-hidden />
        <span aria-hidden />
        <span aria-hidden />
      </button>

      <dialog ref={ref} className="menu" aria-label="Menú" onClose={() => setAbierto(false)}>
        <div className="menu-top">
          <button type="button" className="menu-close" aria-label="Cerrar menú" onClick={cerrar}>
            <Close />
          </button>
        </div>
        <nav aria-label="Principal">
          <ul className="menu-links">
            {links.map((l, i) => {
              const actual = !l.href.includes('#') && pathname === l.href;
              return (
                <li key={l.href} style={{ '--i': i } as React.CSSProperties}>
                  {/* Los anclas cierran el menú antes de saltar a la sección. */}
                  <Link href={l.href} aria-current={actual ? 'page' : undefined} onClick={cerrar}>
                    {l.texto}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="menu-foot">
          <a className="btn btn--wa" href={whatsappLink('Hola, quiero información sobre Granja Carmelita.')} target="_blank" rel="noopener noreferrer">
            <WhatsApp /> Escríbenos
          </a>
          <ThemeToggle />
        </div>
      </dialog>
    </>
  );
}
