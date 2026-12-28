"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import s from "./Manifesto.module.css";

const parts: (string | { src: string; alt: string })[] = [
  ..."Tú llevas".split(" "),
  { src: "/img/salon.jpg", alt: "Una peluquera peinando a una clienta" },
  ..."tu negocio. Yo me encargo de que quien te busca cerca te encuentre, le guste".split(" "),
  { src: "/img/rice.jpg", alt: "Un camarero sirviendo un arroz" },
  ..."lo que ve y te escriba.".split(" "),
];

type PartProps = { i: number; p: MotionValue<number> };

function Word({ text, i, p }: PartProps & { text: string }) {
  const opacity = useTransform(p, [i / parts.length, (i + 1.6) / parts.length], [0.2, 1]);
  return <motion.span data-part style={{ opacity }}>{text} </motion.span>;
}

/** La foto se abre con el scroll; el muelle evita que aparezca de golpe aunque se baje rápido. */
function Picture({ src, alt, i, p }: PartProps & { src: string; alt: string }) {
  const start = i / parts.length;
  const open = useSpring(useTransform(p, [start, start + 0.2], [0, 1]), { stiffness: 55, damping: 17 });
  const width = useTransform(open, [0, 1], ["0em", "1.75em"]);
  const marginRight = useTransform(open, [0, 1], ["-0.24em", "0em"]);
  const opacity = useTransform(open, [0, 0.6], [0, 1]);
  const scale = useTransform(open, [0, 1], [1.3, 1]);
  return (
    <>
      <motion.span data-part className={s.pic} style={{ width, marginRight, opacity }}>
        <motion.span className={s.photo} style={{ scale }}><Image src={src} alt={alt} fill sizes="220px" loading="eager" /></motion.span>
      </motion.span>{" "}
    </>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [breaks, setBreaks] = useState<number[] | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  // Fija los saltos de línea que habrá con las fotos abiertas: al abrirse solo empujan su línea y ninguna palabra salta a otra.
  useEffect(() => {
    const el = ref.current!;
    let width = 0;
    const measure = () => {
      el.setAttribute("data-measure", "true");
      const mid = [...el.querySelectorAll("[data-part]")].map((n) => { const r = n.getBoundingClientRect(); return r.top + r.height / 2; });
      const half = parseFloat(getComputedStyle(el).fontSize) / 2;
      el.removeAttribute("data-measure");
      setBreaks(mid.flatMap((y, i) => (i && y - mid[i - 1] > half ? [i] : [])));
    };
    const ro = new ResizeObserver(() => {
      if (el.clientWidth !== width) { width = el.clientWidth; measure(); }
    });
    ro.observe(el);
    let live = true;
    document.fonts.ready.then(() => live && measure());
    return () => { live = false; ro.disconnect(); };
  }, []);

  return (
    <section className={s.wrap}>
      <p ref={ref} className={s.text} data-measure={breaks ? undefined : "true"}>
        {parts.map((part, i) => (
          <Fragment key={i}>
            {breaks?.includes(i) && <br />}
            {typeof part === "string" ? <Word text={part} i={i} p={scrollYProgress} /> : <Picture {...part} i={i} p={scrollYProgress} />}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
