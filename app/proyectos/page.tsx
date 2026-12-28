import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { AllProjects } from "@/components/Projects";

export const metadata: Metadata = { title: "Proyectos", description: "Webs diseñadas por IB Studio: proyectos para clientes y conceptos de diseño para negocios locales." };

export default function Page() {
  return (
    <>
      <AllProjects />
      <Contact />
    </>
  );
}
