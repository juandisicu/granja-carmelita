import { INSTAGRAM, whatsappLink, CONTACTO_EMAIL } from '@/lib/public';
import { WhatsApp } from '../icons';

// WhatsApp es el canal principal (ahí se confirma fecha y anticipo), así que va
// en un bloque propio; los demás canales van como lista de texto.
export function Contacto() {
  const otros = [
    { etiqueta: 'Instagram', valor: `@${INSTAGRAM}`, href: `https://www.instagram.com/${INSTAGRAM}/`, externo: true },
    { etiqueta: 'Correo', valor: CONTACTO_EMAIL, href: `mailto:${CONTACTO_EMAIL}`, externo: false },
    { etiqueta: 'Dónde estamos', valor: 'El Charco, Chihuahua · ver cómo llegar', href: '#como-llegar', externo: false },
  ];
  return (
    <section id="contacto" className="section" aria-labelledby="contacto-titulo">
      <div className="wrap contacto">
        <div className="contacto-wa" data-reveal>
          <h2 id="contacto-titulo">Contacto</h2>
          <p>Pregunta por fechas, precios o qué incluye cada paquete. Por WhatsApp confirmamos tu fecha y el anticipo.</p>
          <a className="btn contacto-wa-btn" href={whatsappLink('Hola, quiero información sobre Granja Carmelita.')} target="_blank" rel="noopener noreferrer">
            <WhatsApp /> Escribir por WhatsApp
          </a>
        </div>
        <ul className="contacto-lista" data-reveal>
          {otros.map((c) => (
            <li key={c.etiqueta}>
              <span className="contacto-etiqueta">{c.etiqueta}</span>
              <a href={c.href} {...(c.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {c.valor}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
