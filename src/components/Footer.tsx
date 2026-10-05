import { PreferenciasCookies } from './PreferenciasCookies';
import { CONTACTO_EMAIL } from '@/content/sitio';
import { INSTAGRAM, whatsappLink } from '@/lib/public';
import { AvisoLink } from './AvisoLink';
import { Emblem } from './icons';

export function Footer() {
  const anio = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a href="/" className="brand">
              <Emblem className="brand-mark" />
              <span className="brand-name">Granja Carmelita</span>
            </a>
            <p style={{ marginTop: 12, maxWidth: '38ch' }}>Un día en el campo entre nogales. El Charco, Chihuahua.</p>
          </div>
          <div>
            <h3>Visítanos</h3>
            <ul>
              <li><a href="/#servicios">Paquetes</a></li>
              <li><a href="/reservas">Reservar</a></li>
              <li><a href="/#como-llegar">Cómo llegar</a></li>
              <li><a href="/#preguntas">Preguntas frecuentes</a></li>
            </ul>
          </div>
          <div>
            <h3>Contacto</h3>
            <ul>
              <li><a href={whatsappLink('Hola, quiero información sobre Granja Carmelita.')} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={`https://www.instagram.com/${INSTAGRAM}/`} target="_blank" rel="noopener noreferrer">Instagram @{INSTAGRAM}</a></li>
              <li><a href={`mailto:${CONTACTO_EMAIL}`}>{CONTACTO_EMAIL}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <span>© {anio} Granja Carmelita</span>
          <AvisoLink>Aviso de privacidad</AvisoLink>
          <a href="/cookies">Política de cookies</a>
          <PreferenciasCookies />
        </div>
      </div>
    </footer>
  );
}
