import Link from "next/link";
export default function NotFound() {
  return (
    <article style={{ minHeight: "60svh", display: "grid", placeContent: "center", justifyItems: "center", textAlign: "center", gap: 18, padding: "160px 20px 60px" }}>
      <h1 style={{ fontSize: "clamp(2.6rem, 7vw, 5.5rem)" }}>Esta página no existe</h1>
      <p className="lede">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
      <Link className="btn dark" href="/">Volver al inicio</Link>
    </article>
  );
}
