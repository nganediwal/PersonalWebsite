import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import ExperienceSection from "@/components/experience-section";
import SkillsSection from "@/components/skills-section";
import EducationSection from "@/components/education-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-lg font-medium mb-2">Neel Ganediwal</p>
          <p className="text-background/80 mb-4">Software Engineer & Data Scientist</p>
          <div className="flex justify-center space-x-6">
            <a 
              href="https://www.linkedin.com/in/neelganediwal" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-background/80 hover:text-background transition-colors"
              data-testid="link-linkedin-footer"
            >
              <i className="fab fa-linkedin text-2xl"></i>
            </a>
            <a 
              href="mailto:neelkanthganediwal@gmail.com" 
              className="text-background/80 hover:text-background transition-colors"
              data-testid="link-email-footer"
            >
              <i className="fas fa-envelope text-2xl"></i>
            </a>
          </div>
          <div className="mt-6 pt-6 border-t border-background/20">
            <p className="text-background/60 text-sm">© 2024 Neel Ganediwal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
