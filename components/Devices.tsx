import s from "./Devices.module.css";

/** Móvil realista. Todo está medido en em, y 1em depende de su ancho: escala entero. */
export const Phone = ({ children, className = "", light }: { children: React.ReactNode; className?: string; light?: boolean }) => (
  <div className={`${s.box} ${className}`}>
    <div className={s.phone}>
      <i data-btn="action" /><i data-btn="up" /><i data-btn="down" /><i data-btn="power" />
      <div className={s.screen} data-light={light}>
        {children}
        <div className={s.status} aria-hidden>
          <b>9:41</b>
          <span>
            <svg viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="0.8" /><rect x="5" y="5.5" width="3" height="6.5" rx="0.8" /><rect x="10" y="3" width="3" height="9" rx="0.8" /><rect x="15" width="3" height="12" rx="0.8" /></svg>
            <svg viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M1.2 4.1a10.5 10.5 0 0 1 14.6 0M3.9 7a6.6 6.6 0 0 1 9.2 0" /><circle cx="8.5" cy="10.2" r="0.9" fill="currentColor" stroke="none" /></svg>
            <svg viewBox="0 0 27 13" fill="none"><rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="currentColor" opacity="0.4" /><rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" /><path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" opacity="0.5" /></svg>
          </span>
        </div>
        <i className={s.island} />
        <i className={s.home} />
      </div>
    </div>
  </div>
);
