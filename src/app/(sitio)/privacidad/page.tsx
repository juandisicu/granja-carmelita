import type { Metadata } from 'next';
import { ArcoForm } from '@/components/ArcoForm';
import { AvisoIntegral } from '@/content/AvisoIntegral';

export const metadata: Metadata = {
  title: 'Aviso de privacidad',
  description: 'Aviso de Privacidad Integral de Granja Carmelita y formulario para ejercer sus derechos ARCO.',
  alternates: { canonical: '/privacidad' },
};

export default function PrivacidadPage() {
  return (
    <section className="section">
      <div className="wrap">
        <article className="prose">
          <p className="eyebrow">Legal</p>
          <h1>Aviso de privacidad integral</h1>
          <AvisoIntegral />
        </article>

        <div id="arco" className="panel arco-panel">
          <h2>Ejercer mis derechos ARCO</h2>
          <p className="lead arco-lead">
            Solicitud gratuita de acceso, rectificación, cancelación u oposición, o para revocar su consentimiento.
          </p>
          <ArcoForm />
        </div>
      </div>
    </section>
  );
}
