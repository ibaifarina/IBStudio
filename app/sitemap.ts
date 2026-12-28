import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/proyectos`, changeFrequency: "monthly", priority: 0.7 },
    ...["aviso-legal", "privacidad", "cookies"].map((p) => ({ url: `${site.url}/${p}`, changeFrequency: "yearly" as const, priority: 0.2 })),
  ];
}
