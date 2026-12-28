import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { Phone } from "./Devices";
import s from "./Projects.module.css";

function Card({ p, featured }: { p: (typeof projects)[number]; featured: boolean }) {
  const body = (
    <>
      {featured && p.mockup ? (
        <div className={s.stage} style={{ background: p.mockup.bg }}>
          <div className={s.browser}>
            <div className={s.bar}><i /><i /><i /><span>{p.mockup.url}</span></div>
            <Image src={p.img} alt={`Web de ${p.name} en ordenador y en móvil`} width={1440} height={900} sizes="(max-width: 899px) 80vw, (max-width: 1440px) 70vw, 984px" quality={80} />
          </div>
          <Phone className={s.phone}><Image src={p.mockup.phone} alt="" fill sizes="(max-width: 899px) 32vw, 280px" /></Phone>
        </div>
      ) : (
        <div className={s.shot}>
          <Image src={p.img} alt={`Portada de la web de ${p.name}`} fill sizes="(max-width: 899px) 94vw, 46vw" quality={80} />
        </div>
      )}
      <div className={s.cap}>
        <h3>{p.name}</h3>
        {p.href ? <span className="btn sm dark">Ver web</span> : <span className={s.tag}>{p.kind}</span>}
        <p>{p.meta}</p>
      </div>
    </>
  );
  return (
    <li className={featured ? s.featured : undefined}>
      {p.href ? <a href={p.href} target="_blank" rel="noopener">{body}</a> : body}
    </li>
  );
}

const intro = "Un proyecto para cliente y conceptos de diseño para distintos sectores.";
const Grid = ({ items, feature }: { items: typeof projects; feature?: boolean }) => (
  <ul className={s.grid}>{items.map((p, i) => <Card key={p.id} p={p} featured={!!feature && i === 0} />)}</ul>
);

/** Portada: el destacado y dos más. */
export const Projects = () => (
  <section id="proyectos" className={s.section}>
    <div className={s.head}>
      <h2>Proyectos recientes</h2>
      <p className="lede">{intro}</p>
    </div>
    <Grid items={projects.slice(0, 3)} feature />
    <div className={s.more}><Link href="/proyectos" className="btn dark">Ver más proyectos</Link></div>
  </section>
);

/** Página /proyectos: todos. */
export const AllProjects = () => (
  <section className={`${s.section} ${s.page}`}>
    <div className={s.head}>
      <h1>Todos los proyectos</h1>
      <p className="lede">{intro}</p>
    </div>
    <Grid items={projects} />
  </section>
);
