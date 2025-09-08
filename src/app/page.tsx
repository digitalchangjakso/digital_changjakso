import Hero from "@/components/Hero";
import AboutSection from "../components/AboutSection";
import CoursesSection from "../components/CoursesSection";
import ProjectsSection from "../components/ProjectsSection";
import FestivalSection from "../components/FestivalSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <AboutSection />
      <CoursesSection />
      <ProjectsSection />
      <FestivalSection />
    </div>
  );
}
