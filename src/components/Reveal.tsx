'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Marca con .is-visible los [data-reveal] cuando entran en pantalla (una vez).
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const pendientes = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      pendientes.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    pendientes.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
