// <GlareHover /> de React Bits (https://reactbits.dev), adaptado: sin fondo ni
// borde propios (envuelve una foto) y el destello acepta cualquier color CSS.
// Solo CSS: puede usarse desde componentes de servidor.

import type { CSSProperties, ReactNode } from 'react';
import './GlareHover.css';

type Props = {
  children?: ReactNode;
  glareColor?: string;
  glareAngle?: number;
  glareSize?: number;
  transitionDuration?: number;
  playOnce?: boolean;
  className?: string;
  style?: CSSProperties;
};

export default function GlareHover({
  children,
  glareColor = 'rgb(255 255 255 / .45)',
  glareAngle = -45,
  glareSize = 250,
  transitionDuration = 800,
  playOnce = false,
  className = '',
  style,
}: Props) {
  const vars = {
    '--gh-angle': `${glareAngle}deg`,
    '--gh-duration': `${transitionDuration}ms`,
    '--gh-size': `${glareSize}%`,
    '--gh-rgba': glareColor,
  } as CSSProperties;

  return (
    <div className={`glare-hover ${playOnce ? 'glare-hover--play-once' : ''} ${className}`} style={{ ...vars, ...style }}>
      {children}
    </div>
  );
}
