import { AvisoIntegral } from '@/content/AvisoIntegral';
import { CookieBanner } from '@/components/CookieBanner';
import { DatosNegocio } from '@/components/DatosNegocio';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { PrivacyModal } from '@/components/PrivacyModal';
import { Reveal } from '@/components/Reveal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DatosNegocio />
      <a href="#contenido" className="skip">Saltar al contenido</a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <CookieBanner />
      <Reveal />
      <PrivacyModal>
        <AvisoIntegral />
      </PrivacyModal>
    </>
  );
}
