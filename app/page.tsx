import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Projects />
      <Services />
      <Process />
      <Pricing />
      <Faq />
      <Contact />
    </>
  );
}
