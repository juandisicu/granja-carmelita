import type { Metadata } from 'next';
import { ArcoForm } from '@/components/ArcoForm';
import { AvisoIntegral } from '@/content/AvisoIntegral';

export const metadata: Metadata = {
  title: 'Aviso de privacidad',
  description: 'Aviso de Privacidad Integral de Granja Carmelita y formulario para ejercer sus derechos ARCO.',
};

export default function PrivacidadPage() {
  return (
    <section className="section">
      <div className="wrap">
        <article className="prose">
          <p className="eyebrow">Legal</p>
          <h2>Aviso de privacidad integral</h2>
          <AvisoIntegral />
        </article>

        <div id="arco" className="panel" style={{ marginTop: 48, maxWidth: 720 }}>
          <h3>Ejercer mis derechos ARCO</h3>
          <p className="lead" style={{ fontSize: 15, margin: '8px 0 18px' }}>
            Solicitud gratuita de acceso, rectificación, cancelación u oposición, o para revocar su consentimiento.
          </p>
          <ArcoForm />
        </div>
      </div>
    </section>
  );
}
