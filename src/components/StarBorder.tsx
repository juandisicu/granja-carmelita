// <StarBorder /> de React Bits (https://reactbits.dev), adaptado: se usa como
// enlace con forma de píldora y colores del sitio. Solo CSS (sirve en servidor).

import type { ReactNode } from 'react';
import './StarBorder.css';

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Color del destello que recorre el borde. */
  color?: string;
  speed?: string;
  thickness?: number;
};

export default function StarBorder({ href, children, className = '', color = 'var(--section-alt)', speed = '5s', thickness = 2 }: Props) {
  const brillo = { background: `radial-gradient(circle, ${color}, transparent 10%)`, animationDuration: speed };
  return (
    <a href={href} className={`star-border-container ${className}`} style={{ padding: `${thickness}px 0` }}>
      <span className="border-gradient-bottom" style={brillo} aria-hidden="true" />
      <span className="border-gradient-top" style={brillo} aria-hidden="true" />
      <span className="inner-content">{children}</span>
    </a>
  );
}
