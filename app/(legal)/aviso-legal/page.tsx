import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Aviso legal", description: "Aviso legal de IB Studio: datos del titular y condiciones de uso del sitio web." };

export default function Page() {
  return (
    <Legal title="Aviso legal" updated="11 de octubre de 2026">
      <h2>Datos del titular</h2>
      <p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:</p>
      <ul>
        <li>Titular: Ibai Farina del Olmo (IB Studio)</li>
        <li>Domicilio: Barcelona, España</li>
        {site.email && <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>}
        <li>Teléfono: <a href={site.tel}>{site.phone}</a></li>
        <li>Sitio web: www.ibstudio.es</li>
      </ul>
      <h2>Objeto</h2>
      <p>Este sitio web presenta los servicios de diseño, desarrollo y mantenimiento de páginas web de IB Studio y permite contactar para solicitar información o un presupuesto.</p>
      <h2>Condiciones de uso</h2>
      <p>El acceso a este sitio web es gratuito y atribuye la condición de usuario, que acepta este aviso legal. El usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas o contrarias a la buena fe.</p>
      <h2>Propiedad intelectual e industrial</h2>
      <p>Los textos, diseños, imágenes, logotipos y código de este sitio web pertenecen a IB Studio o se usan con la autorización de sus titulares. Queda prohibida su reproducción, distribución o transformación sin autorización expresa.</p>
      <p>Algunos de los proyectos mostrados son conceptos de diseño creados con fines demostrativos y no corresponden a negocios reales, salvo que se indique lo contrario.</p>
      <h2>Responsabilidad</h2>
      <p>IB Studio procura que la información de este sitio sea correcta y esté actualizada, pero no garantiza la ausencia de errores ni se hace responsable de los daños que pudieran derivarse de su uso. Tampoco se responsabiliza de interrupciones del servicio ajenas a su control.</p>
      <h2>Enlaces externos</h2>
      <p>Este sitio puede contener enlaces a sitios de terceros, como WhatsApp o Instagram. IB Studio no controla esos sitios y no se hace responsable de sus contenidos ni de sus políticas.</p>
      <h2>Legislación aplicable</h2>
      <p>Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan conforme a la normativa vigente.</p>
    </Legal>
  );
}
