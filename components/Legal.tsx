import Link from "next/link";
import s from "./Legal.module.css";

export function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className={s.legal}>
      <Link href="/" className={s.back}>← Volver al inicio</Link>
      <h1>{title}</h1>
      <p className={s.date}>Última actualización: {updated}</p>
      {children}
    </article>
  );
}
