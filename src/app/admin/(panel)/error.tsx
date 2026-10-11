'use client';

// Si una acción del panel falla (dato inválido, registro que ya no existe,
// base de datos caída), se ve esto en vez de la pantalla genérica de Next.
export default function ErrorPanel({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="adm-error">
      <h1>No se pudo completar</h1>
      <p>
        Puede que el registro ya se haya borrado o cambiado en otra pestaña. Recarga la página para ver los datos
        actuales e inténtalo de nuevo. Si vuelve a pasar, avisa a quien mantiene el sitio.
      </p>
      <p className="adm-error-acciones">
        <button type="button" className="btn btn--primary btn--sm" onClick={() => reset()}>
          Intentar de nuevo
        </button>
        <a href="/admin" className="btn btn--sm">
          Volver al panel
        </a>
      </p>
    </div>
  );
}
