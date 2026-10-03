// Foto o placeholder: mientras el cliente no mande imágenes se muestra un
// bloque con degradado de la paleta y la etiqueta de lo que irá ahí.
export function Foto({
  etiqueta,
  src,
  alt = '',
  alt2 = false,
  className = '',
  priority = false,
}: {
  etiqueta: string;
  src?: string | null;
  alt?: string;
  alt2?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`ph ${alt2 ? 'ph--alt' : ''} ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
      ) : (
        <span className="ph-label" role="img" aria-label={`Espacio para foto: ${etiqueta}`}>{etiqueta}</span>
      )}
    </div>
  );
}
