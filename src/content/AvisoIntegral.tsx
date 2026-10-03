// Aviso de Privacidad Integral (LFPDPPP 2025). Fuente: AVISO_PRIVACIDAD_BORRADOR.md.
// Ajustado a la decisión de no cobrar en línea (BASE_DATOS_Y_HOSTING.md §7).
// PENDIENTE: revisión de un abogado y llenar los [corchetes] antes de publicar.
import { AVISO_VERSION } from '@/lib/public';

const CORREO = '[CORREO DE PRIVACIDAD]';
const URL_SITIO = '[URL]';

export function AvisoIntegral() {
  return (
    <>
      <p className="meta">Versión {AVISO_VERSION} · Última actualización: [FECHA]</p>

      <h3>Responsable</h3>
      <p>
        [NOMBRE O RAZÓN SOCIAL DEL TITULAR] (“Granja Carmelita”), con domicilio en [DOMICILIO COMPLETO], es responsable del
        tratamiento de sus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los
        Particulares.
      </p>

      <h3>Datos que recabamos</h3>
      <ul>
        <li>Identificación y contacto: nombre, teléfono, correo electrónico y ciudad de origen.</li>
        <li>Datos de la solicitud o reserva: fechas, número de personas, paquete y comentarios.</li>
        <li>Datos de facturación, solo si usted la solicita (RFC y razón social). No recibimos pagos en este sitio ni almacenamos datos de tarjetas.</li>
        <li>
          <strong>Datos sensibles (opcionales):</strong> alergias, restricciones alimentarias o condiciones de salud relevantes para su
          visita. Solo los tratamos con su consentimiento expreso.
        </li>
        <li>Datos de navegación: cookies y tecnologías similares (vea el apartado de cookies).</li>
      </ul>

      <h3>Finalidades necesarias</h3>
      <ol>
        <li>Atender sus solicitudes de fecha y apartar, confirmar y dar seguimiento a su reserva.</li>
        <li>Prestar los servicios contratados (paquetes, eventos y experiencias).</li>
        <li>Facturar, cuando lo solicite.</li>
        <li>Atender dudas, quejas y solicitudes por formulario, WhatsApp, correo o redes sociales.</li>
        <li>Cumplir obligaciones legales.</li>
      </ol>

      <h3>Finalidades secundarias (requieren su consentimiento)</h3>
      <ol>
        <li>Enviar promociones, novedades y eventos.</li>
        <li>Solicitar reseñas y testimonios, y publicarlos con su nombre o fotografía solo si lo autoriza.</li>
        <li>Elaborar estadísticas para mejorar el servicio.</li>
      </ol>
      <p>
        Si no desea que sus datos se usen para finalidades secundarias, puede indicarlo en la casilla opcional del formulario o
        escribiendo a {CORREO}. Su negativa no afecta su solicitud ni su reserva.
      </p>

      <h3>Transferencias</h3>
      <p>
        No vendemos sus datos. Solo los compartimos, sin requerir su consentimiento, cuando la ley lo permite o es necesario para
        prestar el servicio: con proveedores de hosting, correo y mensajería que actúan como encargados, y con autoridades que lo
        requieran legalmente. Cualquier otra transferencia se hará solo con su consentimiento.
      </p>

      <h3>Derechos ARCO y revocación del consentimiento</h3>
      <p>
        Usted puede Acceder, Rectificar, Cancelar u Oponerse al tratamiento de sus datos, así como revocar su consentimiento,
        enviando una solicitud gratuita a {CORREO} o con el formulario de la página{' '}
        <a href="/privacidad#arco">{URL_SITIO}/privacidad</a>, con:
      </p>
      <ul>
        <li>su nombre y un medio para responderle;</li>
        <li>una identificación (o la acreditación de su representante);</li>
        <li>una descripción clara de los datos y del derecho que desea ejercer.</li>
      </ul>
      <p>Responderemos dentro de los plazos que establece la ley.</p>

      <h3>Limitar el uso o la divulgación</h3>
      <p>Puede solicitar su inscripción en nuestra lista de exclusión de publicidad escribiendo a {CORREO}.</p>

      <h3>Cookies</h3>
      <p>
        Nuestro sitio usa cookies técnicas, necesarias para funcionar (por ejemplo, para recordar el tema claro u oscuro). Con su
        aceptación, también se carga el mapa de Google Maps, que coloca cookies de terceros. [Si se agregan Google Analytics o Meta
        Pixel, mencionarlos aquí.] Puede cambiar su elección borrando los datos del sitio en su navegador.
      </p>

      <h3>Visitantes de Estados Unidos</h3>
      <p>
        Recabamos los datos descritos arriba solo para atender su solicitud y su visita, y los compartimos únicamente con los
        proveedores indicados en “Transferencias”. Este sitio no responde de manera distinta a las señales “Do Not Track” del
        navegador, pero no usamos herramientas de rastreo publicitario sin su consentimiento. Los cambios a este aviso se publican
        en esta página con su fecha de actualización.
      </p>

      <h3>Cambios al aviso</h3>
      <p>Cualquier modificación se publicará en {URL_SITIO}/privacidad, indicando la fecha de la última actualización.</p>

      <h3>Autoridad</h3>
      <p>
        Si considera que su derecho a la protección de datos ha sido vulnerado, puede acudir a la Secretaría Anticorrupción y Buen
        Gobierno.
      </p>
    </>
  );
}
