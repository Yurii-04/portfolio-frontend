import HeroSection from "~/components/home/sections/HeroSection";
import AboutSection from "~/components/home/sections/AboutSection";
import ExperienceSection from "~/components/home/sections/ExperienceSection";
import ProjectsSection from "~/components/home/sections/ProjectsSection";
import ContactSection from "~/components/home/sections/ContactSection";
import SkillsSection from "~/components/home/sections/SkillsSection";

const Page = () => {
  return (
    <div className='space-y-10'>
      <HeroSection/>
      <AboutSection/>
      <ExperienceSection/>
      <ProjectsSection/>
      <SkillsSection/>
      <ContactSection/>
    </div>
  );
};

export default Page;