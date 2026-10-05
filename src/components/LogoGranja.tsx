// Logo de Granja Carmelita (la ardilla del sello original, recortada en
// círculo). Decorativo: el enlace que lo envuelve ya dice “Granja Carmelita”.
export function LogoGranja({ className = 'brand-mark' }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo/ardilla.webp" alt="" width={46} height={46} className={`logo-granja ${className}`} decoding="async" />;
}
