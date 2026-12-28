"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { plans, site } from "@/lib/content";
import { PLAN_EVENT } from "./Pricing";
import s from "./Contact.module.css";

const options = [...plans.map((p) => ({ id: p.id as string, label: `${p.name} · ${p.price} €` })), { id: "", label: "No lo sé" }];

export function Contact() {
  const panel = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const done = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [plan, setPlan] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    const on = (e: Event) => setPlan((e as CustomEvent<string>).detail);
    addEventListener(PLAN_EVENT, on);
    return () => removeEventListener(PLAN_EVENT, on);
  }, []);

  useEffect(() => {
    if (state === "done") done.current?.scrollIntoView({ block: "center" });
  }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setHeight(e.currentTarget.offsetHeight); // el aviso final ocupa lo mismo y la página no salta
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, plan, consent: data.consent === "on" }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  const links = [
    { label: "WhatsApp", value: "Escríbeme ahora", href: site.whatsapp },
    { label: "Teléfono", value: site.phone, href: site.tel },
    ...(site.email ? [{ label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
    { label: "Instagram", value: "@ib.webs", href: site.instagram },
  ];

  return (
    <section id="contacto" className={s.section}>
      <div ref={panel} className={s.panel}>
        <motion.div className={s.sky} style={{ y: reduced ? 0 : y }}><Image src="/img/cielo.jpg" alt="" fill sizes="(max-width: 1050px) 250vw, 110vw" quality={80} /></motion.div>
        <div className={s.side}>
          <h2>Hablemos de tu web</h2>
          <p className={s.sub}>Cuéntame tu idea. Sin compromiso.</p>
          <div className={s.direct}>
            <p>¿Prefieres hablar directamente? Respondo en menos de 24 h.</p>
            <ul>
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener" })}>
                    <span>{l.label}</span>{l.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={s.card}>
          {state === "done" ? (
            <div className={s.done} style={{ minHeight: height }} role="status">
              <div ref={done}>
                <h3>Mensaje enviado</h3>
                <p>Gracias. Te escribo muy pronto con una propuesta.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className={s.two}>
                <label>Nombre<input name="name" required autoComplete="name" maxLength={120} /></label>
                <label>Email<input name="email" type="email" required autoComplete="email" maxLength={200} /></label>
                <label><span>Teléfono <small>opcional</small></span><input name="phone" type="tel" autoComplete="tel" maxLength={60} /></label>
                <label><span>Web actual <small>opcional</small></span><input name="website" inputMode="url" maxLength={300} /></label>
              </div>
              <fieldset>
                <legend>¿Qué plan te interesa?</legend>
                <div className={s.chips}>
                  {options.map((o) => (
                    <label key={o.label}>
                      <input type="radio" name="plan" value={o.id} checked={plan === o.id} onChange={() => setPlan(o.id)} />
                      <span>{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label>Cuéntame tu proyecto<textarea name="message" required rows={4} maxLength={5000} /></label>
              <input className={s.trap} name="empresa_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <label className={s.consent}>
                <input type="checkbox" name="consent" required />
                <span>He leído y acepto la <Link href="/privacidad">política de privacidad</Link>.</span>
              </label>
              <button className="btn dark" disabled={state === "sending"}>
                {state === "sending" ? "Enviando…" : "Enviar mensaje"}
              </button>
              <p className={s.error} role="alert">
                {state === "error" && (
                  <>No se ha podido enviar el mensaje. Vuelve a intentarlo o <a href={site.whatsapp}>escríbeme por WhatsApp</a>.</>
                )}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
