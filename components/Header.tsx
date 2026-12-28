"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import { nav, site } from "@/lib/content";
import { Logo } from "./Logo";
import s from "./Header.module.css";

export function Header() {
  const home = usePathname() === "/";
  const [small, setSmall] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  // Al empezar a bajar, la barra se encoge y se vuelve blanca.
  useMotionValueEvent(scrollY, "change", (y) => setSmall(y > 40));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={s.header}
      data-solid={small || !home}
      data-small={small}
      data-open={open}
    >
      <div className={s.bar}>
        <Link href="/" className={s.logo} aria-label="IB Studio, inicio" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className={s.nav} aria-label="Principal">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <Link href="/#contacto" className={`btn sm white ${s.cta}`}>
          Hablemos
        </Link>
        <button className={s.burger} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className={s.sr}>{open ? "Cerrar menú" : "Abrir menú"}</span>
          <b /><b />
        </button>
      </div>
      <div id="menu" className={s.menu} inert={!open}>
        <nav aria-label="Menú">
          {[...nav, { href: "/#contacto", label: "Hablemos" }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
        </nav>
        <p>
          <a href={site.whatsapp}>WhatsApp</a>
          <a href={site.tel}>{site.phone}</a>
        </p>
      </div>
    </header>
  );
}
