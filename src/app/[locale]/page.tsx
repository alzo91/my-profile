import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { AiEngineering } from "@/components/sections/AiEngineering";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Numbers } from "@/components/sections/Numbers";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { getDictionary } from "@/translations";
import { isLocale } from "@/utils/i18n";

/** Single page, sections in the order of R-01 AC1. */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const props = { locale, dict: getDictionary(locale) };

  return (
    <>
      <Hero {...props} />
      <About {...props} />
      <Numbers {...props} />
      <Projects {...props} />
      <Experience {...props} />
      <Skills {...props} />
      <AiEngineering {...props} />
      <Certifications {...props} />
      <Contact {...props} />
    </>
  );
}
