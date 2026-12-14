import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Skills from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Jay Prajapati's technology constellation across seven honest categories: programming, frontend, backend & databases, tools, data analytics foundations, and cloud exploration.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <>
      <PageHero
        number="03"
        label="Skills"
        title="Technology constellation."
        lead="Seven honest categories, from daily-driver web tools to basic analytics foundations and what's next on the roadmap. Click any node for context."
      />
      <Skills />
    </>
  );
}
