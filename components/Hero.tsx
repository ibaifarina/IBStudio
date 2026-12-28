"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Ring } from "./Ring";
import s from "./Hero.module.css";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <section ref={ref} className={s.hero} id="inicio">
      <div className={s.frame}>
        <motion.div className={s.bg} style={{ scale: reduced ? 1 : scale }}>
          <Image src="/img/cielo.jpg" alt="" fill preload sizes="(max-width: 700px) 200vw, 110vw" quality={80} />
        </motion.div>
        <Ring />
        <motion.div className={s.copy} style={{ y: reduced ? 0 : y }}>
          <h1>
            <span><b>Webs que convierten</b></span>{" "}
            <span><b>visitas en clientes</b></span>
          </h1>
          <p>Diseño web y mantenimiento para negocios locales en Barcelona.</p>
          <div className={s.ctas}>
            <a className="btn white" href="#contacto">Cuéntame tu proyecto</a>
            <a className="btn glass" href="#proyectos">Ver proyectos</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
