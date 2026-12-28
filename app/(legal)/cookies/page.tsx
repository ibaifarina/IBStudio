import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Política de cookies", description: "IB Studio no usa cookies de publicidad ni de seguimiento. Qué tecnologías utiliza la web y por qué." };

export default function Page() {
  return (
    <Legal title="Política de cookies" updated="28 de diciembre de 2026">
      <h2>Resumen</h2>
      <p>Esta web no utiliza cookies de publicidad ni de seguimiento, y no comparte tu navegación con redes publicitarias. Por eso no verás un aviso de cookies.</p>
      <h2>Qué es una cookie</h2>
      <p>Una cookie es un pequeño archivo que un sitio web guarda en tu navegador. Algunas son necesarias para que la web funcione y otras sirven para analizar tu comportamiento o mostrarte publicidad.</p>
      <h2>Tecnologías que usa esta web</h2>
      <p>Estadísticas de visitas (Vercel Web Analytics): mide de forma anónima y agregada qué páginas se visitan. No usa cookies y no permite identificarte.</p>
      <h2>Enlaces a otros sitios</h2>
      <p>Si sigues un enlace a WhatsApp, Instagram u otros sitios externos, esos servicios pueden usar sus propias cookies según sus políticas, que te recomendamos consultar.</p>
      <h2>Cómo gestionar las cookies</h2>
      <p>Puedes ver, bloquear o eliminar las cookies desde la configuración de tu navegador. Si en el futuro esta web incorpora cookies que requieran tu consentimiento, se te pedirá antes de usarlas y se actualizará esta política.</p>
      <p>Si tienes cualquier duda, escribe a {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <a href={site.whatsapp}>WhatsApp</a>}.</p>
    </Legal>
  );
}
