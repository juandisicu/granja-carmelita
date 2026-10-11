import 'server-only';
import nodemailer from 'nodemailer';
import { env, hasMail } from './env';

// Sin SMTP configurado el correo se imprime en consola. En producción solo el
// asunto: el cuerpo trae nombre, teléfono y mensaje del cliente.
export async function enviarCorreo({ to, subject, text, replyTo }: { to: string; subject: string; text: string; replyTo?: string }) {
  if (!hasMail()) {
    if (process.env.NODE_ENV === 'production') console.warn(`[correo NO enviado: falta SMTP] Asunto: ${subject}`);
    else console.info(`[correo simulado] Para: ${to}\nAsunto: ${subject}\n\n${text}`);
    return;
  }
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
  await transport.sendMail({ from: `Granja Carmelita <${env.SMTP_USER}>`, to, subject, text, replyTo });
}

export const destinoContacto = () => process.env.CONTACT_EMAIL || process.env.SMTP_USER || '';
export const destinoPrivacidad = () => process.env.PRIVACY_EMAIL || destinoContacto();
