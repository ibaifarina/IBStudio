import { plans, site } from "@/lib/content";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ error: "invalid" }, { status: 400 });

  // Campo trampa: solo lo rellenan los bots
  if (clean(body.empresa_fax, 100)) return Response.json({ ok: true });

  const name = clean(body.name, 120).replace(/[\r\n]+/g, " ");
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.consent !== true)
    return Response.json({ error: "invalid" }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!key || !to) {
    console.error("Falta RESEND_API_KEY o CONTACT_TO_EMAIL: el mensaje no se ha enviado");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const plan = plans.find((p) => p.id === body.plan);
  const text = [
    `Nombre: ${name}`,
    `Email: ${email}`,
    `Teléfono: ${clean(body.phone, 60) || "-"}`,
    `Web actual: ${clean(body.website, 300) || "-"}`,
    `Plan: ${plan ? `${plan.name} (${plan.price} €)` : "No lo sabe"}`,
    "",
    message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "IB Studio <onboarding@resend.dev>",
        to,
        reply_to: email,
        subject: `Nuevo proyecto: ${name}`,
        text,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
  } catch (e) {
    console.error(e);
    return Response.json({ error: "send" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
