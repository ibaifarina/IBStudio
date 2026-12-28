import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Política de privacidad", description: "Cómo trata IB Studio los datos personales que recibe a través de su web, y cómo ejercer tus derechos." };

export default function Page() {
  const mail = site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <a href={site.whatsapp}>WhatsApp</a>;
  return (
    <Legal title="Política de privacidad" updated="28 de diciembre de 2026">
      <h2>Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: Ibai Farina del Olmo (IB Studio)</li>
        <li>Domicilio: Barcelona, España</li>
        <li>Contacto: {mail}</li>
      </ul>
      <h2>Qué datos tratamos</h2>
      <ul>
        <li>Formulario de contacto: nombre, email y, si los indicas, teléfono, web actual, plan que te interesa y el mensaje que escribas.</li>
        <li>Contacto directo: los datos que compartas si escribes por email, WhatsApp o llamas por teléfono.</li>
        <li>Datos técnicos: información anónima y agregada sobre las visitas a la web.</li>
      </ul>
      <h2>Para qué los usamos y con qué base legal</h2>
      <ul>
        <li>Responder a tu solicitud y preparar un presupuesto, con tu consentimiento al enviar el formulario y para aplicar medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD).</li>
        <li>Prestar el servicio contratado, si llegamos a trabajar juntos (art. 6.1.b del RGPD).</li>
        <li>Proteger el formulario frente a spam y conocer el uso de la web de forma agregada, por interés legítimo (art. 6.1.f del RGPD).</li>
      </ul>
      <p>No se toman decisiones automatizadas ni se elaboran perfiles con tus datos.</p>
      <h2>Cuánto tiempo los conservamos</h2>
      <p>Mientras sea necesario para atender tu solicitud. Si no llegamos a trabajar juntos, se eliminan como máximo 12 meses después del último contacto. Si contratas un servicio, se conservan durante la relación comercial y los plazos que exija la ley.</p>
      <h2>Con quién se comparten</h2>
      <p>No se ceden datos a terceros salvo obligación legal. Para funcionar, la web utiliza estos proveedores, que tratan datos por cuenta del responsable:</p>
      <ul>
        <li>Vercel: alojamiento de la web y estadísticas anónimas de visitas.</li>
        <li>Resend: envío de los mensajes del formulario por email.</li>
        <li>Google: gestión del correo electrónico.</li>
      </ul>
      <p>Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, con las garantías previstas por el RGPD, como el Marco de Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo de la Comisión Europea.</p>
      <h2>Tus derechos</h2>
      <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, y retirar tu consentimiento en cualquier momento, escribiendo a {mail}.</p>
      <p>Si consideras que no se han tratado tus datos correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es">www.aepd.es</a>).</p>
    </Legal>
  );
}
