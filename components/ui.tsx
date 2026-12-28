"use client";
import { useRef } from "react";
import { motion, useInView } from "motion/react";

export const Check = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m3 9.5 4 4 8-9" />
  </svg>
);

/** Marca data-play mientras está en pantalla, para que sus animaciones CSS solo corran entonces. */
export function Play({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const playing = useInView(ref, { amount: 0.2 });
  return <div ref={ref} className={className} data-play={playing}>{children}</div>;
}

/** Entrada suave al aparecer en pantalla. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
