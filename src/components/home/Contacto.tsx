import { CONTACTO_EMAIL } from '@/content/sitio';
import { INSTAGRAM, whatsappLink } from '@/lib/public';
import { Instagram, Mail, WhatsApp } from '../icons';

export function Contacto() {
  const canales = [
    { href: whatsappLink('Hola, quiero información sobre Granja Carmelita.'), Icono: WhatsApp, titulo: 'WhatsApp', texto: 'La forma más rápida de apartar tu fecha.', externo: true },
    { href: `https://www.instagram.com/${INSTAGRAM}/`, Icono: Instagram, titulo: 'Instagram', texto: `@${INSTAGRAM}`, externo: true },
    { href: `mailto:${CONTACTO_EMAIL}`, Icono: Mail, titulo: 'Correo', texto: CONTACTO_EMAIL, externo: false },
  ];
  return (
    <section id="contacto" className="section" aria-labelledby="contacto-titulo">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <h2 id="contacto-titulo">Contacto</h2>
          <p className="lead">¿Tienes una idea para tu evento? Cuéntanos y armamos tu día.</p>
        </header>
        <div className="contact">
          {canales.map(({ href, Icono, titulo, texto, externo }, i) => (
            <a key={titulo} href={href} data-reveal style={{ '--i': i } as React.CSSProperties} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <div className="contact-card">
                <Icono />
                <h3>{titulo}</h3>
                <span>{texto}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
