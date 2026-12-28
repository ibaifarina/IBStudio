"use client";
import { MONTHLY, plans } from "@/lib/content";
import { Check, Reveal } from "./ui";
import s from "./Pricing.module.css";

export const PLAN_EVENT = "ib:plan";

export function Pricing() {
  return (
    <section id="precios" className={s.section}>
      <div className={s.head}>
        <h2>Precios claros</h2>
        <p className="lede">Un pago inicial por la web y {MONTHLY} € al mes de mantenimiento.</p>
      </div>
      <div className={s.cards}>
        {plans.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1} className={s.cell}>
            <article className={s.card} data-featured={p.featured}>
              <header>
                <h3>{p.name}</h3>
                {p.featured && <span className={s.tag}>Más elegido</span>}
              </header>
              <p className={s.desc}>{p.description}</p>
              <p className={s.price}>{p.price} €</p>
              <p className={s.note}>Pago inicial<b>+ {MONTHLY} €/mes de mantenimiento</b></p>
              <a
                href="#contacto"
                aria-label={`Empezar con el plan ${p.name}`}
                className={`btn ${p.featured ? "white" : "dark"}`}
                onClick={() => dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: p.id }))}
              >
                Empezar
              </a>
              <ul>
                {p.features.map((f) => <li key={f}><Check />{f}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
      <p className={s.foot}>Dominio y hosting gratis el primer año en todos los planes.</p>
    </section>
  );
}
