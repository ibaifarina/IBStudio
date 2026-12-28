"use client";
import { useState } from "react";
import { faqs } from "@/lib/content";
import s from "./Faq.module.css";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className={s.section}>
      <h2>Preguntas frecuentes</h2>
      <div>
        {faqs.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className={s.item} data-on={on}>
              <h3>
                <button aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? null : i)}>
                  {f.q}
                  <i aria-hidden />
                </button>
              </h3>
              <div id={`faq-${i}`} className={s.body} inert={!on}><div><p>{f.a}</p></div></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
