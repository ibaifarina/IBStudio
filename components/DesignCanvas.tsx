"use client";
import { useCallback, useEffect, useRef } from "react";
import { useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import s from "./DesignCanvas.module.css";

type Box = { x: number; y: number; w: number; h: number; from: number; to: number; off: number };

// Tiempos en segundos: el cursor arrastra de `from` a `to` y suelta la selección en `off`.
const TITLE: Box = { x: 36, y: 112, w: 306, h: 136, from: 0.4, to: 0.95, off: 1.2 };
const PHOTO: Box = { x: 396, y: 36, w: 288, h: 368, from: 1.6, to: 2.15, off: 2.4 };
const BUTTON: Box = { x: 40, y: 280, w: 146, h: 52, from: 2.8, to: 3.15, off: 3.4 };
const BOXES = [TITLE, PHOTO, BUTTON];
const REST = { x: 262, y: 350 };
const FADE = 7.3, LOOP = 8, DONE = 5;

const ease = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const ramp = (t: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));

function cursorAt(t: number) {
  let p = { ...REST };
  const go = (x: number, y: number, a: number, b: number) => {
    const k = ramp(t, a, b);
    p = { x: p.x + (x - p.x) * k, y: p.y + (y - p.y) * k };
  };
  let free = 0;
  for (const b of BOXES) {
    go(b.x, b.y, free, b.from);
    go(b.x + b.w, b.y + b.h, b.from, b.to);
    free = b.off;
  }
  go(REST.x, REST.y, free, free + 0.6);
  return p;
}

/** Lienzo tipo Figma: un cursor va diseñando una web sencilla, en bucle. */
export function DesignCanvas() {
  const ref = useRef<SVGSVGElement>(null);
  const time = useRef(0);
  const visible = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();

  const draw = useCallback((t: number) => {
    const svg = ref.current;
    if (!svg) return;
    const set = (id: string, attrs: Record<string, string | number>) => {
      const el = svg.querySelector(`[data-id="${id}"]`);
      for (const k in attrs) el?.setAttribute(k, String(attrs[k]));
    };
    const size = (b: Box) => {
      const k = ramp(t, b.from, b.to);
      return { width: b.w * k, height: b.h * k };
    };

    const c = cursorAt(t);
    set("cursor", { transform: `translate(${c.x} ${c.y})` });
    set("tag", { transform: `translate(${-115 * ramp(c.x, 460, 600)} 0)` }); // a la izquierda cerca del borde
    set("line1", { opacity: ramp(t, 0.7, 0.95) });
    set("line2", { opacity: ramp(t, 0.85, 1.1) });
    set("photo", { ...size(PHOTO), rx: 24 * ramp(t, 2.15, 2.45) });
    const btn = size(BUTTON);
    set("button", { ...btn, rx: btn.height / 2 });
    set("label", { opacity: ramp(t, 3.05, 3.3) });
    set("page", { opacity: 1 - ramp(t, FADE, FADE + 0.5) });

    const active = BOXES.find((b) => t > b.from && t < b.off);
    set("selection", { opacity: active ? 1 : 0 });
    if (active) {
      const { width, height } = size(active);
      const { x, y } = active;
      set("outline", { x, y, width, height });
      [[x, y], [x + width, y], [x, y + height], [x + width, y + height]].forEach(([hx, hy], i) =>
        set(`h${i}`, { x: hx - 4.5, y: hy - 4.5 }),
      );
    }
  }, []);

  useEffect(() => {
    if (reduced) draw(DONE);
  }, [reduced, draw]);

  useAnimationFrame((_, delta) => {
    if (reduced || !visible) return;
    time.current = (time.current + Math.min(delta, 50) / 1000) % LOOP;
    draw(time.current);
  });

  return (
    <svg ref={ref} className={s.canvas} viewBox="0 0 720 440" role="img" aria-label="Un cursor diseña una web paso a paso: titular, foto y botón">
      <rect width="720" height="440" rx="16" fill="#fff" />
      <g data-id="page">
        <rect data-id="photo" x={PHOTO.x} y={PHOTO.y} width="0" height="0" className={s.photo} />
        <g className={s.title}>
          <text data-id="line1" x="40" y="168" opacity="0">Tu negocio,</text>
          <text data-id="line2" x="40" y="229" opacity="0">a tu manera</text>
        </g>
        <rect data-id="button" x={BUTTON.x} y={BUTTON.y} width="0" height="0" className={s.button} />
        <text data-id="label" x={BUTTON.x + BUTTON.w / 2} y="313" opacity="0" className={s.label}>Reservar</text>
      </g>
      <g data-id="selection" opacity="0" className={s.selection}>
        <rect data-id="outline" />
        {[0, 1, 2, 3].map((i) => <rect key={i} data-id={`h${i}`} width="9" height="9" />)}
      </g>
      <g data-id="cursor" transform={`translate(${REST.x} ${REST.y})`}>
        <g className={s.cursor}>
          <path d="M0 0 L7.5 23 L12 13.5 L21.5 9 Z" />
          <g data-id="tag"><rect x="17" y="21" width="86" height="29" rx="14.5" />
          <text x="60" y="40.5">IB Studio</text></g>
        </g>
      </g>
    </svg>
  );
}
