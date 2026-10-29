import type { Metadata, Viewport } from 'next';
import { Work_Sans, Young_Serif } from 'next/font/google';
import { headers } from 'next/headers';
import { ThemeProvider } from 'next-themes';
import { SITE_URL } from '@/lib/public';
import './globals.css';

// Young Serif (títulos: aire de letrero antiguo, como los sellos de los logos)
// + Work Sans (texto: ancha y clara). Young Serif solo tiene un peso y no tiene
// itálica; globals.css desactiva las negritas e itálicas sintéticas.
const titulos = Young_Serif({ subsets: ['latin'], weight: '400', variable: '--font-titulos', display: 'swap' });
const texto = Work_Sans({ subsets: ['latin'], variable: '--font-texto', display: 'swap' });

const descripcion = 'Granja en El Charco, Chihuahua. Paquetes para reuniones y eventos entre nogales: consulta fechas disponibles y aparta por WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Granja Carmelita · El Charco, Chihuahua', template: '%s · Granja Carmelita' },
  description: descripcion,
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    siteName: 'Granja Carmelita',
    title: 'Granja Carmelita · Un día en el campo, a tu manera',
    description: descripcion,
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBF7F2' },
    { media: '(prefers-color-scheme: dark)', color: '#1A1216' },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Nonce de la CSP de esta visita (lo genera proxy.ts).
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <html lang="es-MX" className={`${titulos.variable} ${texto.variable}`} suppressHydrationWarning>
      <body>
        {/* Activa las animaciones de entrada solo si hay JS (sin parpadeo). */}
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <ThemeProvider attribute="data-theme" storageKey="tema" defaultTheme="system" enableSystem enableColorScheme nonce={nonce}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
