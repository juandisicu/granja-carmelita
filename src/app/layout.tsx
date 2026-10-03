import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { SITE_URL } from '@/lib/public';
import './globals.css';

// Tipografía B · Elegante: Fraunces (títulos) + Inter (texto).
const fraunces = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-fraunces', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>
        {/* Activa las animaciones de entrada solo si hay JS (sin parpadeo). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <ThemeProvider attribute="data-theme" storageKey="tema" defaultTheme="system" enableSystem enableColorScheme>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
