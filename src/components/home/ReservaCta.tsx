import Link from 'next/link';

// Franja corta en el inicio: el calendario completo vive en /reservas.
export function ReservaCta() {
  return (
    <section id="disponibilidad" className="section section--nature" aria-labelledby="reserva-cta-titulo">
      <div className="wrap reserva-cta" data-reveal>
        <div>
          <span className="script" style={{ color: 'var(--accent)' }}>tu fecha</span>
          <h2 id="reserva-cta-titulo">¿Ya tienes fecha en mente?</h2>
          <p className="lead">Consulta qué días están libres y apártalo en minutos por WhatsApp.</p>
        </div>
        <Link href="/reservas" className="btn btn--primary">Ver fechas disponibles</Link>
      </div>
    </section>
  );
}
