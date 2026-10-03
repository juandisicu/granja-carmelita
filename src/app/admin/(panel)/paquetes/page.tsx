import Link from 'next/link';
import { db } from '@/lib/db';

export default async function PaquetesAdmin({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const { ok } = await searchParams;
  const servicios = await db().servicio.findMany({ orderBy: [{ orden: 'asc' }, { id: 'asc' }] });

  return (
    <>
      <div className="toolbar">
        <h1 style={{ margin: 0 }}>Paquetes</h1>
        <Link className="btn btn--primary btn--sm" href="/admin/paquetes/nuevo">Nuevo paquete</Link>
      </div>
      {ok && <p className="form-msg form-msg--ok" style={{ marginBottom: 14 }}>Paquete guardado.</p>}
      <div className="tabla-wrap">
        <table className="tabla">
          <thead>
            <tr><th>Orden</th><th>Nombre</th><th>Precio</th><th>Tipo</th><th>Cupo</th><th>Estado</th><th /></tr>
          </thead>
          <tbody>
            {servicios.map((s) => (
              <tr key={s.id}>
                <td>{s.orden}</td>
                <td><strong>{s.nombre}</strong>{s.esExtra && <span className="badge" style={{ marginLeft: 6 }}>Extra</span>}</td>
                <td>{Number(s.precioBase) > 0 ? `$${Number(s.precioBase).toLocaleString('es-MX')}` : <span className="muted">sin precio</span>}</td>
                <td>{s.tipo === 'exclusivo' ? 'Exclusivo' : 'Por cupo'}</td>
                <td>{s.capacidadMin ? `${s.capacidadMin}–` : ''}{s.capacidadMax}</td>
                <td>{s.activo ? 'Visible' : <span className="muted">Oculto</span>}</td>
                <td><Link href={`/admin/paquetes/${s.id}`}>Editar</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ marginTop: 12 }}>
        Exclusivo = una reserva por fecha (y cierra la granja ese día). Por cupo = varias reservas hasta llenar el cupo.
      </p>
    </>
  );
}
