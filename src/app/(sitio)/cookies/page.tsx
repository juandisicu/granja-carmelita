import type { Metadata } from 'next';
import { PreferenciasCookies } from '@/components/PreferenciasCookies';

export const metadata: Metadata = {
  title: 'Política de cookies',
  description: 'Qué cookies y almacenamiento usa el sitio de Granja Carmelita y cómo cambiar tus preferencias.',
  alternates: { canonical: '/cookies' },
};

// Mantener al día: si se agrega Analytics, Meta Pixel u otro servicio,
// sumarlo aquí y cargarlo solo con la preferencia “Aceptar todas”.
const PROPIAS = [
  { nombre: 'cookies', tipo: 'Almacenamiento local', para: 'Recordar si aceptaste todas las cookies o solo las necesarias.', dura: 'Hasta que borres los datos del navegador' },
  { nombre: 'tema', tipo: 'Almacenamiento local', para: 'Recordar si prefieres el modo claro u oscuro.', dura: 'Hasta que borres los datos del navegador' },
  { nombre: 'gc_admin', tipo: 'Cookie (httpOnly)', para: 'Mantener abierta la sesión del panel de administración. Solo la reciben los administradores.', dura: '8 horas' },
];

const TERCEROS = [
  {
    servicio: 'Google Maps',
    para: 'Mostrar el mapa de cómo llegar a la granja. Solo se carga si aceptas todas las cookies o pulsas “Ver mapa”.',
    politica: 'https://policies.google.com/technologies/cookies?hl=es',
  },
  {
    servicio: 'WhatsApp (Meta)',
    para: 'Al pulsar un botón de WhatsApp sales a wa.me; el sitio no carga nada de WhatsApp antes de eso.',
    politica: 'https://www.whatsapp.com/legal/privacy-policy?lang=es',
  },
  {
    servicio: 'Instagram (Meta)',
    para: 'Los enlaces a Instagram abren su sitio; no se insertan publicaciones ni rastreadores en esta página.',
    politica: 'https://privacycenter.instagram.com/policies/cookies/',
  },
];

export default function CookiesPage() {
  return (
    <section className="section">
      <div className="wrap">
        <article className="prose">
          <p className="eyebrow">Legal</p>
          <h1>Política de cookies</h1>
          <p>
            Este sitio usa lo mínimo: almacenamiento propio para que funcione y, solo con tu permiso, el mapa de Google. No usamos
            cookies de publicidad ni de analítica.
          </p>

          <h2>Necesarias (propias)</h2>
          <div className="tabla-wrap-cookies">
            <table className="tabla-cookies">
              <thead><tr><th>Nombre</th><th>Tipo</th><th>Para qué</th><th>Duración</th></tr></thead>
              <tbody>
                {PROPIAS.map((c) => (
                  <tr key={c.nombre}><td><code>{c.nombre}</code></td><td>{c.tipo}</td><td>{c.para}</td><td>{c.dura}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>De terceros (opcionales)</h2>
          <div className="tabla-wrap-cookies">
            <table className="tabla-cookies">
              <thead><tr><th>Servicio</th><th>Para qué</th><th>Su política</th></tr></thead>
              <tbody>
                {TERCEROS.map((t) => (
                  <tr key={t.servicio}>
                    <td>{t.servicio}</td>
                    <td>{t.para}</td>
                    <td><a href={t.politica} target="_blank" rel="noopener noreferrer">Política de {t.servicio.split(' ')[0]}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Cambiar tus preferencias</h2>
          <p>
            Puedes cambiar tu elección cuando quieras: <PreferenciasCookies className="btn btn--ghost btn--sm" />
          </p>
          <p>
            También puedes borrar las cookies desde la configuración de tu navegador. Para saber cómo tratamos tus datos personales,
            consulta el <a href="/privacidad">Aviso de privacidad</a>.
          </p>
        </article>
      </div>
    </section>
  );
}
