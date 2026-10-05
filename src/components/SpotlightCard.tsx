'use client';

// <SpotlightCard /> de React Bits (https://reactbits.dev), adaptado: la luz
// usa el color del sitio y la tarjeta conserva sus propios estilos.

import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import './SpotlightCard.css';

type Props = {
  as?: 'div' | 'figure' | 'article';
  className?: string;
  /** Color de la luz que sigue al cursor (cualquier color CSS). */
  spotlightColor?: string;
  style?: CSSProperties;
  children: ReactNode;
} & Record<`data-${string}`, string | undefined>;

export default function SpotlightCard({ as: Tag = 'div', className = '', spotlightColor = 'color-mix(in srgb, var(--accent) 22%, transparent)', style, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  const mover = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
  };

  return (
    <Tag
      ref={ref as never}
      onMouseMove={mover}
      className={`card-spotlight ${className}`}
      style={{ ...style, '--spotlight-color': spotlightColor } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}
