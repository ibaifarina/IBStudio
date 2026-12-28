"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import s from "./Ring.module.css";

const SHOTS = [
  "marblau", "lumiere", "aurelian", "bioacting", "marblau-2",
  "lumiere-2", "aurelian-2", "marblau", "lumiere", "aurelian",
];
const STEP = 360 / SHOTS.length;
const ARC = 32.6; // grados que ocupa cada pantalla
const STRIPS = 9; // tiras planas por pantalla: juntas forman la curva
const CRUISE = -0.0042; // grados por ms

/** Galería cilíndrica vista desde dentro: cada pantalla se curva de verdad. */
export function Ring() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const angle = useMotionValue(62);
  const vel = useRef(-0.085);
  const drag = useRef<{ x: number; t: number } | null>(null);
  const transform = useTransform(angle, (a) => `rotateY(${a}deg)`);

  useEffect(() => {
    if (reduced) angle.set(STEP);
  }, [reduced, angle]);

  useAnimationFrame((_, delta) => {
    if (!visible || drag.current || reduced) return;
    const d = Math.min(delta, 50);
    vel.current += (CRUISE - vel.current) * (1 - Math.exp(-d / 620));
    angle.set((angle.get() + vel.current * d) % 360);
  });

  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dt = Math.max(e.timeStamp - drag.current.t, 1);
    const da = (dx / ref.current!.clientWidth) * 95;
    angle.set(angle.get() - da);
    vel.current = Math.max(-0.16, Math.min(0.16, -da / dt));
    drag.current = { x: e.clientX, t: e.timeStamp };
  };
  const end = () => { drag.current = null; };

  return (
    <div
      ref={ref}
      className={s.view}
      aria-hidden
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, t: e.timeStamp };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <motion.div className={s.ring} style={{ transform }}>
        {SHOTS.flatMap((shot, p) =>
          Array.from({ length: STRIPS }, (_, i) => (
            <span
              key={`${p}-${i}`}
              style={{
                "--a": `${(-p * STEP - (i - (STRIPS - 1) / 2) * (ARC / STRIPS)).toFixed(3)}deg`,
                backgroundImage: `url(/img/ring/${shot}.jpg)`,
                backgroundSize: `${STRIPS * 100}% 100%`,
                backgroundPosition: `${(i / (STRIPS - 1)) * 100}% 0`,
              } as CSSProperties}
              data-edge={i === 0 ? "l" : i === STRIPS - 1 ? "r" : undefined}
            />
          )),
        )}
      </motion.div>
    </div>
  );
}
