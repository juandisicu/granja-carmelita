'use client';

import { useEffect, useRef, useState } from 'react';

// Cuenta de 0 al valor en 2s al entrar en pantalla (como el odometer de
// cabanaselabuelo.com). Sin JS, con reduced motion o si el valor no es un
// número (p. ej. "[X]"), muestra el valor tal cual.
export function Contador({ valor }: { valor: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [texto, setTexto] = useState(valor);
  const objetivo = Number(valor);
  const decimales = valor.includes('.') ? valor.split('.')[1].length : 0;

  useEffect(() => {
    const el = ref.current;
    if (!el || !Number.isFinite(objetivo) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTexto((0).toFixed(decimales));

    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const inicio = performance.now();
      const paso = (t: number) => {
        const x = Math.min((t - inicio) / 2000, 1);
        const suave = 1 - Math.pow(1 - x, 3);
        setTexto((objetivo * suave).toFixed(decimales));
        if (x < 1) raf = requestAnimationFrame(paso);
      };
      raf = requestAnimationFrame(paso);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [objetivo, decimales]);

  return (
    <span ref={ref} aria-label={valor}>
      <span aria-hidden>{texto}</span>
    </span>
  );
}
