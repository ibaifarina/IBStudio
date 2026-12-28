"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { nav, site } from "@/lib/content";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.links}>
        <nav aria-label="Pie de página">
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <nav aria-label="Redes y contacto">
          <a href={site.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={site.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
        </nav>
      </div>
      <motion.div className={s.word} aria-hidden initial="off" whileInView="on" viewport={{ once: true, amount: 0.3 }}>
        <motion.div variants={{ off: { y: "102%" }, on: { y: "0%", transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } } }}>ib.studio</motion.div>
      </motion.div>
      <div className={s.legal}>
        <span>© 2026 IB Studio, Barcelona</span>
        <nav aria-label="Legal">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/cookies">Cookies</Link>
        </nav>
      </div>
    </footer>
  );
}
