import { whatsappLink } from '@/lib/public';
import { WhatsApp } from './icons';

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={whatsappLink('Hola, quiero información sobre los paquetes de Granja Carmelita.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <WhatsApp />
    </a>
  );
}
