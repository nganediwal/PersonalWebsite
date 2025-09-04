export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-background to-secondary">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center">
          <div className="mb-6">
            <div className="w-32 h-32 bg-muted rounded-full mx-auto mb-6 flex items-center justify-center" data-testid="img-avatar">
              <i className="fas fa-user text-4xl text-muted-foreground"></i>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4" data-testid="text-name">
            <span className="gradient-text">Neel Ganediwal</span>
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground mb-6" data-testid="text-title">
            CS @ Georgia Tech
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed" data-testid="text-description">
            M.S. in Computer Science from Georgia Tech. Passionate about building software that blends technical precision with real-world impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToContact}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium"
              data-testid="button-contact"
            >
              Get In Touch
            </button>
            <a 
              href="https://www.linkedin.com/in/neelganediwal" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg hover:bg-secondary/80 transition-colors font-medium"
              data-testid="link-linkedin"
            >
              <i className="fab fa-linkedin mr-2"></i>View LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
