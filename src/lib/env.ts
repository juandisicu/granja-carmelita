// Solo importar desde código de servidor. Ver GIT.md §1.1.
import 'server-only';

function required(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Falta la variable de entorno ${name}`);
  return v;
}

// Getters: la variable se valida al usarse, así el sitio público puede
// arrancar en local sin base de datos (usa el contenido de ejemplo).
export const env = {
  get DATABASE_URL() { return required('DATABASE_URL'); },
  get AUTH_SECRET() { return required('AUTH_SECRET'); },
  get SMTP_HOST() { return required('SMTP_HOST'); },
  get SMTP_PORT() { return Number(process.env.SMTP_PORT ?? 465); },
  get SMTP_USER() { return required('SMTP_USER'); },
  get SMTP_PASS() { return required('SMTP_PASS'); },
  get CONTACT_EMAIL() { return required('CONTACT_EMAIL'); },
  get PRIVACY_EMAIL() { return required('PRIVACY_EMAIL'); },
};

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);
export const hasMail = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
