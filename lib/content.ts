export const site = {
  name: "IB Studio",
  url: "https://www.ibstudio.es",
  /** Se define en .env.local; si falta, el enlace de email no se muestra. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: "+34 711 55 52 67",
  tel: "tel:+34711555267",
  whatsapp: "https://wa.me/34711555267",
  instagram: "https://www.instagram.com/ib.webs/",
  title: "IB Studio | Diseño web para negocios locales en Barcelona",
  description:
    "Diseño y desarrollo de páginas web rápidas, modernas y optimizadas para móvil. Más llamadas, reservas y clientes para tu negocio, con mantenimiento por 29 € al mes.",
};

export const nav = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#proceso", label: "Proceso" },
  { href: "/#precios", label: "Precios" },
  { href: "/#faq", label: "FAQ" },
];

export type PlanId = "esencial" | "profesional" | "enterprise";

/** Cuota de mantenimiento, en euros al mes. Si cambia, revisa también la descripción y la FAQ de este archivo. */
export const MONTHLY = 29;

export const plans: {
  id: PlanId;
  name: string;
  price: number;
  featured?: boolean;
  description: string;
  features: string[];
}[] = [
  {
    id: "esencial",
    name: "Esencial",
    price: 300,
    description: "Una página para empezar a recibir clientes.",
    features: [
      "Una página",
      "Diseño moderno y adaptado al móvil",
      "WhatsApp integrado",
      "Botón de reservas",
      "Formulario de contacto",
      "Google Maps",
    ],
  },
  {
    id: "profesional",
    name: "Profesional",
    price: 550,
    featured: true,
    description: "Web completa para captar más clientes.",
    features: [
      "Todo lo del plan Esencial",
      "Hasta 5 páginas",
      "Páginas personalizadas",
      "Formularios avanzados",
      "Optimización de Google My Business",
      "Más rondas de cambios",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 800,
    description: "Funcionalidades e integraciones a medida.",
    features: [
      "Todo lo del plan Profesional",
      "Hasta 8 páginas",
      "Funcionalidades a medida",
      "Integraciones con herramientas externas",
      "Diseño premium",
      "Automatizaciones con IA",
    ],
  },
];

export const steps = [
  { title: "Llamada", day: "Día 1", body: "Conocemos tu negocio y lo que necesitas." },
  { title: "Propuesta", day: "Día 3", body: "Diseño a medida que revisamos juntos." },
  { title: "Desarrollo", day: "Días 4–13", body: "Rápida, móvil y lista para Google." },
  { title: "Online", day: "Día 14", body: "Publicada, con dominio y hosting incluidos." },
];

export const faqs = [
  {
    q: "¿Hay que pagar una cuota mensual?",
    a: "Sí. Además del pago inicial por la web, hay una cuota de mantenimiento de 29 € al mes para que siga funcionando, segura y al día, con los cambios que necesites.",
  },
  {
    q: "¿Podré editar los textos o imágenes yo mismo?",
    a: "Sí. Me mandas el cambio por WhatsApp y lo actualizo en menos de 24 h, o lo editas tú desde un panel muy sencillo.",
  },
  {
    q: "¿Cuánto tiempo tarda en estar lista mi web?",
    a: "Una web sencilla, 1–2 semanas. Proyectos grandes como un e-commerce, 3–4 semanas.",
  },
  {
    q: "¿Incluyes el dominio y el hosting?",
    a: "Sí, gratis el primer año en todos los planes. Te lo dejo todo configurado.",
  },
  {
    q: "Ya tengo Instagram, ¿para qué necesito una web?",
    a: "Instagram es para quien ya te sigue. Una web te trae clientes nuevos que te buscan en Google; Instagram ahí no aparece.",
  },
];
