import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, DM_Sans, Sacramento } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { AvisoIntegral } from '@/content/AvisoIntegral';
import { CookieBanner } from '@/components/CookieBanner';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { PrivacyModal } from '@/components/PrivacyModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { SITE_URL } from '@/lib/public';
import './globals.css';

const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas', display: 'swap' });
const dm = DM_Sans({ subsets: ['latin'], variable: '--font-dm', display: 'swap' });
const sacramento = Sacramento({ weight: '400', subsets: ['latin'], variable: '--font-sacramento', display: 'swap' });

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
    <html lang="es-MX" className={`${bebas.variable} ${dm.variable} ${sacramento.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="data-theme" storageKey="tema" defaultTheme="system" enableSystem enableColorScheme>
          <a href="#contenido" className="skip">Saltar al contenido</a>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <CookieBanner />
          <PrivacyModal>
            <AvisoIntegral />
          </PrivacyModal>
        </ThemeProvider>
      </body>
    </html>
  );
}
