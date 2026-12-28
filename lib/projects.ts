type Project = { id: string; name: string; meta: string; img: string; kind?: string; href?: string; mockup?: { bg: string; url: string; phone: string } };

/** El primero es el destacado: en la portada sale con `mockup` (fondo, navegador y móvil). La portada enseña tres; /proyectos, todos. */
export const projects: Project[] = [
  { id: "bioacting", name: "BioActing®", meta: "Nuria Martínez Abad, coach actoral. 2025", img: "/img/bioacting-escritorio.jpg", href: "https://nuriamartinezabad.com/",
    mockup: { bg: "#b9dee0", url: "nuriamartinezabad.com", phone: "/img/bioacting-movil.jpg" } },
  { id: "lumiere", name: "Lumière", kind: "Concepto", meta: "Salón de belleza. 2026", img: "/img/web-lumiere.jpg" },
  { id: "aurelian", name: "Aurelian", kind: "Concepto", meta: "Hoteles boutique. 2026", img: "/img/web-aurelian.jpg" },
  { id: "marblau", name: "Mar Blau", kind: "Concepto", meta: "Restaurante. 2026", img: "/img/web-marblau.jpg" },
];
