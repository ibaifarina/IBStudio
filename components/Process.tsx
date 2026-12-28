"use client";
import { motion } from "motion/react";
import { steps } from "@/lib/content";
import s from "./Process.module.css";

const rise = { off: { y: "101%" }, on: { y: "0%", transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] as const } } };

/** Cuatro peldaños que suben hasta el día en que la web está online. */
export function Process() {
  return (
    <section className={s.section}>
      <div id="proceso" className={s.panel}>
        <div className={s.stage}>
          <div className={s.head}>
            <h2>Online en dos semanas</h2>
            <p className="lede">Cuatro pasos, sin sorpresas.</p>
          </div>
          <motion.ol className={s.stairs} initial="off" whileInView="on" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.12 }}>
            {steps.map((st) => (
              <li key={st.title}>
                <motion.div className={s.step} variants={rise}>
                  <p className={s.day}>{st.day}</p>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.body}</p>
                  </div>
                </motion.div>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
