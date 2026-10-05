import { AvisoIntegral } from '@/content/AvisoIntegral';
import { CookieBanner } from '@/components/CookieBanner';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import Noise from '@/components/Noise';
import { PrivacyModal } from '@/components/PrivacyModal';
import { Reveal } from '@/components/Reveal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#contenido" className="skip">Saltar al contenido</a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <CookieBanner />
      <Reveal />
      {/* Grano de película sutil sobre todo el sitio (textura “premium”). */}
      <Noise />
      <PrivacyModal>
        <AvisoIntegral />
      </PrivacyModal>
    </>
  );
}
