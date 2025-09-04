import { useState } from "react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-md z-50 border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-primary" data-testid="text-brand">
            Neel Ganediwal
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-projects"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('experience')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-experience"
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-skills"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('education')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-education"
            >
              Education
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-contact"
            >
              Contact
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-muted-foreground"
              data-testid="button-menu-toggle"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-muted-foreground hover:text-primary transition-colors py-2"
              data-testid="link-about-mobile"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="block w-full text-left text-muted-foreground hover:text-primary transition-colors py-2"
              data-testid="link-projects-mobile"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('experience')}
              className="block w-full text-left text-muted-foreground hover:text-primary transition-colors py-2"
              data-testid="link-experience-mobile"
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="block w-full text-left text-muted-foreground hover:text-primary transition-colors py-2"
              data-testid="link-skills-mobile"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('education')}
              className="block w-full text-left text-muted-foreground hover:text-primary transition-colors py-2"
              data-testid="link-education-mobile"
            >
              Education
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-muted-foreground hover:text-primary transition-colors py-2"
              data-testid="link-contact-mobile"
            >
              Contact
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
