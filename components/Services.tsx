import type { CSSProperties } from "react";
import { DesignCanvas } from "./DesignCanvas";
import { Phone } from "./Devices";
import { Play, Reveal } from "./ui";
import s from "./Services.module.css";

const WEEK = [["L", 37], ["M", 51], ["X", 45], ["J", 69], ["V", 87], ["S", 100], ["D", 64]] as const;
const SOURCES = [["Google", "54 %"], ["Instagram", "28 %"], ["Directo", "18 %"]];

const Text = ({ title, children }: { title: string; children: string }) => (
  <div className={s.text}><h3>{title}</h3><p>{children}</p></div>
);

export function Services() {
  return (
    <section id="servicios" className={s.section}>
      <h2>Todo lo que tu web necesita</h2>
      <div className={s.grid}>
        <Reveal className={`${s.card} ${s.wide} ${s.blue}`}>
          <Text title="Diseño a medida">Pensada primero para el móvil. Cada web se diseña desde cero con la personalidad de tu negocio, tus colores y tus fotos.</Text>
          <div className={s.design}><DesignCanvas /></div>
        </Reveal>

        <Reveal className={s.card} delay={0.08}>
          <Text title="WhatsApp y reservas">Tus clientes contactan en un toque. Sin formularios eternos ni llamadas perdidas.</Text>
          <Phone className={s.whatsapp}>
            <Play className={s.chat}>
              <header>
                <svg viewBox="0 0 40 40" fill="none" aria-hidden><circle cx="20" cy="20" r="20" fill="#10131a" /><path d="m11.5 28.5 1.3-4.6a8.9 8.9 0 1 1 3.4 3.3Z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /><path d="M17 15.6c-1.7 1.8 4.3 8.6 7 7.2l.6-1.5-2.2-1.3-1 .9c-1.2-.5-2.2-1.5-2.7-2.7l.9-1-1.1-2.3Z" fill="#fff" /></svg>
                <p><b>Tu negocio</b>en línea</p>
              </header>
              <p className={`${s.msg} ${s.me} ${s.m1}`}>¡Hola! ¿Tenéis hora el sábado? <time>10:24</time></p>
              <div className={s.reply}>
                <span className={`${s.msg} ${s.dots}`} aria-hidden><i /><i /><i /></span>
                <p className={`${s.msg} ${s.m2}`}>¡Claro! Te reservo a las 11:00 <time>10:25</time></p>
              </div>
              <p className={`${s.msg} ${s.me} ${s.m3}`}>Perfecto, gracias 🙌 <time>10:25</time></p>
            </Play>
          </Phone>
        </Reveal>

        <Reveal className={s.card}>
          <Text title="Aparece en Google">Para que te encuentren cuando te buscan cerca. Ficha de Google optimizada y una web rápida que posiciona.</Text>
          <Play className={s.search}>
            <div className={s.field}>
              <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="9.5" cy="9.5" r="6.5" /><path d="m14.5 14.5 5 5" /></svg>
              <span>peluquería en Gràcia</span>
            </div>
            <div className={s.result}>
              <small>lumiere.es</small>
              <b>Lumière, peluquería en Gràcia</b>
              <p>Coloración, cortes y tratamientos. Reserva tu cita online en un minuto.</p>
              <p className={s.rating}>4,9 <i>★★★★★</i> · Abierto ahora</p>
            </div>
            <div className={s.result} aria-hidden>
              <small>otra-peluqueria.es</small>
              <b>Otra peluquería del barrio</b>
              <p>Peluquería y estética en Barcelona.</p>
            </div>
          </Play>
        </Reveal>

        <Reveal className={`${s.card} ${s.wide}`} delay={0.08}>
          <Text title="Sabes qué funciona">Visitas, llamadas y formularios en un panel sencillo. Sabrás de dónde vienen tus clientes y qué páginas los convencen.</Text>
          <Play className={s.stats}>
            <div>
              <p><b>+38 %</b>contactos esta semana<br />(datos de ejemplo)</p>
              <dl>{SOURCES.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
            <div className={s.bars} role="img" aria-label="Gráfico de ejemplo: contactos por día, con el máximo en sábado">
              {WEEK.map(([d, n], i) => <span key={d} data-top={n === 100} style={{ "--i": i } as CSSProperties}><i style={{ height: `${n}%` }} /><em>{d}</em></span>)}
            </div>
          </Play>
        </Reveal>
      </div>
    </section>
  );
}
