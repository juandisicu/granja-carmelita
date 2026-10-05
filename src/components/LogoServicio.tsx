// Logos de línea de cada paquete (dibujados a mano en SVG para Granja Carmelita,
// inspirados en el tablero de Pinterest “El Charco”: sellos de trazo fino).
// Mismo animal que en los posts de Instagram: Nogal = oveja, Bellota = conejo,
// Camping = lechuza, Carmelita Fest = ardilla. El trazo usa currentColor, así
// que toma el color del texto y funciona en modo oscuro.

import { useId, type ReactNode } from 'react';

const DIBUJOS: Record<string, ReactNode> = {
  'nogal': (
    <>
      {/* hojas de nogal */}
      <path className="l" d="M150 58 C 140 70 132 76 120 80" />
      <path className="l" d="M146 62 c -2 -10 4 -16 12 -16 c 0 8 -4 14 -12 16 Z" />
      <path className="l" d="M138 70 c 6 -8 14 -10 20 -6 c -4 6 -12 8 -20 6 Z" />
      <path className="l" d="M134 72 c -6 -8 -6 -16 0 -20 c 4 6 4 14 0 20 Z" />
      <path className="l" d="M126 77 c 4 -8 12 -12 18 -10 c -2 6 -10 10 -18 10 Z" />
      <path className="l" d="M124 78 c -8 -4 -12 -12 -8 -18 c 6 4 8 12 8 18 Z" />
      {/* lana */}
      <path className="l" d="M98 118 a11 11 0 0 1 18 -10 a12 12 0 0 1 22 -2 a12 12 0 0 1 20 6 a11 11 0 0 1 12 16 a11 11 0 0 1 -4 20 a12 12 0 0 1 -18 10 a12 12 0 0 1 -20 0 a12 12 0 0 1 -20 -2 a11 11 0 0 1 -12 -14" />
      {/* cabeza */}
      <path className="l" d="M100 116 C 96 104 82 102 76 112 C 70 122 72 140 82 146 C 90 150 98 144 100 134" />
      <path className="l" d="M92 110 c 8 -2 14 2 16 8" />
      <path className="l" d="M80 112 c -8 -6 -14 -4 -16 2 c 6 4 12 2 16 -2 Z" />
      <circle className="f" cx="84" cy="124" r="2.2" />
      {/* patas */}
      <path className="l" d="M108 150 v 26 M120 154 v 24 M148 154 v 24 M160 150 v 26" />
      <path className="l" d="M64 180 H 182" strokeWidth="1.6" />
      <path className="l" d="M72 186 h 20 M150 186 h 24" strokeWidth="1.2" />
    </>
  ),
  'bellota': (
    <>
      {/* cuerpo */}
      <path className="l" d="M92 176 C 74 152 82 116 114 112 C 138 110 152 126 150 150 C 149 162 146 170 140 176" />
      <path className="l" d="M86 176 H 148" />
      {/* cabeza */}
      <path className="l" d="M128 112 C 126 96 134 84 148 84 C 162 84 170 96 166 108 C 162 118 150 120 140 118" />
      {/* orejas */}
      <path className="l" d="M140 86 C 132 66 132 48 138 44 C 146 42 150 62 148 84" />
      <path className="l" d="M150 84 C 152 62 160 48 166 50 C 172 54 166 72 158 88" />
      <circle className="f" cx="154" cy="98" r="2.4" />
      <path className="l" d="M165 104 l 3 2" />
      <path className="l" d="M162 108 l 14 -2 M162 110 l 14 4" strokeWidth="1.2" />
      {/* pata */}
      <path className="l" d="M136 140 C 140 152 140 166 132 176" />
      {/* cola */}
      <circle className="l" cx="80" cy="160" r="8" />
      {/* bellota */}
      <path className="l" d="M176 150 c -8 0 -10 8 -8 16 c 2 8 8 12 10 12 c 2 0 8 -4 10 -12 c 2 -8 0 -16 -8 -16 Z" />
      <path className="l" d="M166 152 c 2 -8 22 -8 24 0 c -6 4 -18 4 -24 0 Z" />
      <path className="l" d="M178 144 c 0 -4 2 -6 4 -6" />
      <path className="l" d="M64 180 H 192" strokeWidth="1.6" />
    </>
  ),
  'camping': (
    <>
      {/* luna y estrellas */}
      <path className="l" d="M76 62 a14 14 0 1 0 16 18 a11 11 0 1 1 -16 -18 Z" />
      <path className="l" d="M162 64 v 8 M158 68 h 8 M172 84 v 6 M169 87 h 6" strokeWidth="1.6" />
      {/* cuerpo */}
      <path className="l" d="M120 78 C 146 78 158 102 156 132 C 154 160 140 174 120 174 C 100 174 86 160 84 132 C 82 102 94 78 120 78 Z" />
      <path className="l" d="M98 86 L 92 70 L 108 80 M142 86 L 148 70 L 132 80" />
      <circle className="l" cx="106" cy="108" r="13" />
      <circle className="l" cx="134" cy="108" r="13" />
      <circle className="f" cx="106" cy="108" r="4.5" />
      <circle className="f" cx="134" cy="108" r="4.5" />
      <path className="l" d="M116 120 L 120 130 L 124 120 Z" />
      <path className="l" d="M106 142 q 4 5 8 0 M118 142 q 4 5 8 0 M130 142 q 4 5 8 0 M112 154 q 4 5 8 0 M124 154 q 4 5 8 0" strokeWidth="1.8" />
      <path className="l" d="M88 124 C 94 144 98 160 106 172 M152 124 C 146 144 142 160 134 172" />
      {/* rama */}
      <path className="l" d="M60 176 C 100 172 140 172 184 178" />
      <path className="l" d="M74 175 c -6 -8 -16 -8 -20 -4 c 6 6 14 6 20 4 Z M172 177 c 6 -8 16 -8 20 -2 c -6 6 -14 6 -20 2 Z" />
      <path className="l" d="M112 172 v 6 M116 172 v 6 M124 172 v 6 M128 172 v 6" strokeWidth="1.6" />
    </>
  ),
  'carmelita-fest': (
    <>
      {/* papel picado */}
      <path className="l" d="M66 70 Q 120 90 174 70" strokeWidth="1.6" />
      <path className="l" d="M80 75 v 12 l 6 -4 l 6 4 v -9 M110 81 v 12 l 6 -4 l 6 4 v -12 M140 79 v 12 l 6 -4 l 6 4 v -15" strokeWidth="1.6" />
      {/* cola */}
      <path className="l" d="M136 172 C 168 170 186 146 182 120 C 178 98 160 90 148 98 C 138 106 142 120 154 120 C 162 120 164 112 160 108" />
      <path className="l" d="M144 160 C 164 156 174 138 170 122" strokeWidth="1.5" />
      {/* cuerpo */}
      <path className="l" d="M102 176 C 94 160 96 140 108 132 C 120 124 136 130 140 146 C 144 160 140 170 134 176 Z" />
      {/* cabeza */}
      <path className="l" d="M110 134 C 116 124 116 110 106 104 C 98 100 88 104 84 110 C 80 116 80 120 86 122 C 92 124 98 126 104 132" />
      <path className="l" d="M100 104 L 104 90 L 110 106" />
      <circle className="f" cx="96" cy="112" r="2.3" />
      <circle className="f" cx="83" cy="117" r="2" />
      {/* bellota entre las patas */}
      <path className="l" d="M102 142 c -6 0 -8 6 -6 11 c 2 5 5 7 6 7 c 1 0 4 -2 6 -7 c 2 -5 0 -11 -6 -11 Z" />
      <path className="l" d="M95 144 c 2 -5 12 -5 14 0" />
      <path className="l" d="M110 138 C 116 142 116 150 110 154" strokeWidth="2" />
      <path className="l" d="M64 180 H 182" strokeWidth="1.6" />
    </>
  ),
};

export const tieneLogo = (slug: string) => slug in DIBUJOS;

export function LogoServicio({ slug, nombre, className = '' }: { slug: string; nombre: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  const dibujo = DIBUJOS[slug];
  if (!dibujo) return null;
  return (
    <svg viewBox="0 0 240 240" className={`logo-servicio ${className}`} role="img" aria-label={`Logo de ${nombre}`}>
      <defs>
        <path id={`${id}-arriba`} d="M30 120 A90 90 0 0 1 210 120" />
        <path id={`${id}-abajo`} d="M18 120 A102 102 0 0 0 222 120" />
      </defs>
      <circle className="l" cx="120" cy="120" r="112" />
      <circle className="l" cx="120" cy="120" r="80" strokeWidth="1.4" />
      <text><textPath href={`#${id}-arriba`} startOffset="50%" textAnchor="middle">GRANJA CARMELITA</textPath></text>
      <text><textPath href={`#${id}-abajo`} startOffset="50%" textAnchor="middle">{nombre.toUpperCase()}</textPath></text>
      <circle className="f" cx="16" cy="120" r="2.4" />
      <circle className="f" cx="224" cy="120" r="2.4" />
      <g transform="translate(120 128) scale(0.8) translate(-120 -128)">{dibujo}</g>
    </svg>
  );
}
