import Hero from "@/components/hero/Hero";
import Identity from "@/components/sections/Identity";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import SkillsOverview from "@/components/home/SkillsOverview";
import JourneyPreview from "@/components/home/JourneyPreview";
import LearningJourney from "@/components/home/LearningJourney";
import AIWorkflow from "@/components/sections/AIWorkflow";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Identity />
      <FeaturedProjects />
      <SkillsOverview />
      <JourneyPreview />
      <LearningJourney />
      <AIWorkflow />
      <ContactCTA />
    </>
  );
}
