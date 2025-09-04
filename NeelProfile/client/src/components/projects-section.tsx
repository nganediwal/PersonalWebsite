export default function ProjectsSection() {
  const projects = [
    {
      id: "nba-predictor",
      title: "NBA Game Predictor",
      description: "Machine learning model to predict NBA basketball game outcomes using team statistics and historical data. Achieved target accuracy of 65% using features like field goal percentage, ELO ratings, and win-loss trends.",
      technologies: ["Python", "Machine Learning", "Data Analysis", "Kaggle"],
      github: "https://github.com/nganediwal/NBA-Game-Predictor",
      highlights: [
        "65-75% prediction accuracy range",
        "ELO rating system implementation", 
        "Historical NBA data analysis",
        "Web scraping and data collection"
      ],
      icon: "fas fa-basketball-ball",
      featured: true
    },
    {
      id: "restaurant-system",
      title: "Restaurant Reservation System",
      description: "Comprehensive Java-based restaurant management system designed for Georgia Tech's OOP class. Features table reservations, menu ordering, billing, customer loyalty programs, and review systems.",
      technologies: ["Java", "OOP Design", "Software Architecture"],
      github: "https://github.com/nganediwal/RestaurantReservationSystem", 
      highlights: [
        "Multi-functional reservation platform",
        "Dynamic billing and payment processing",
        "Customer loyalty program implementation",
        "SOLID & GRASP design principles"
      ],
      icon: "fas fa-utensils",
      featured: true
    },
    {
      id: "gba-simulator",
      title: "GameBoy Advance Simulator",
      description: "Recreation of GameBoy Advance game mechanics in C. Features start/play/win/lose states, arrow key navigation, randomized target zones, and score tracking with a 50-move limit challenge.",
      technologies: ["C", "Game Development", "Hardware Simulation"],
      github: "https://github.com/nganediwal/GameBoy-Advance-Simulator",
      highlights: [
        "Multi-state game logic implementation",
        "Real-time input handling",
        "Score and movement tracking",
        "Hardware-level programming"
      ],
      icon: "fas fa-gamepad",
      featured: true
    },
    {
      id: "einstein-solver",
      title: "Einstein Puzzle Solver", 
      description: "Python implementation of the DPLL algorithm to solve Einstein's logic puzzle. Uses constraint satisfaction and random heuristics to find solutions to complex logical problems.",
      technologies: ["Python", "Algorithm Design", "Logic Programming"],
      github: "https://github.com/nganediwal/EinsteinPuzzleSolver",
      highlights: [
        "DPLL algorithm implementation",
        "CNF format constraint handling", 
        "Random heuristic optimization",
        "Logic puzzle constraint solving"
      ],
      icon: "fas fa-brain",
      featured: false
    },
    {
      id: "cs-systems",
      title: "Computer Systems & Networks",
      description: "Comprehensive coursework covering computer systems architecture, networks, and low-level programming concepts. Includes practical implementations and system-level programming projects.",
      technologies: ["Python", "Systems Programming", "Networking"],
      github: "https://github.com/nganediwal/CS-2200",
      highlights: [
        "System architecture design",
        "Network protocol implementation",
        "Low-level programming concepts",
        "Computer systems fundamentals"
      ],
      icon: "fas fa-microchip",
      featured: false
    },
    {
      id: "data-structures",
      title: "Data Structures & Algorithms",
      description: "Implementation of fundamental data structures and algorithms including trees, graphs, sorting algorithms, and complexity analysis. Coursework from Georgia Tech's CS program.",
      technologies: ["Java", "Data Structures", "Algorithms"],
      github: "https://github.com/nganediwal/CS-1332",
      highlights: [
        "Advanced data structure implementations",
        "Algorithm optimization techniques",
        "Complexity analysis and big-O notation",
        "Problem-solving methodologies"
      ],
      icon: "fas fa-project-diagram",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-projects-heading">
          Featured Projects
        </h2>
        
        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project) => (
            <div 
              key={project.id} 
              className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              data-testid={`card-project-${project.id}`}
            >
              <div className="flex items-center mb-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg mr-4">
                  <i className={`${project.icon} text-xl`}></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary" data-testid={`text-project-title-${project.id}`}>
                    {project.title}
                  </h3>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-4 leading-relaxed" data-testid={`text-project-description-${project.id}`}>
                {project.description}
              </p>
              
              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span 
                    key={index}
                    className="bg-secondary text-secondary-foreground px-3 py-1 rounded-md text-sm font-medium"
                    data-testid={`badge-tech-${project.id}-${index}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              {/* Highlights */}
              <ul className="space-y-2 mb-6">
                {project.highlights.map((highlight, index) => (
                  <li 
                    key={index} 
                    className="flex items-start text-sm text-muted-foreground"
                    data-testid={`text-highlight-${project.id}-${index}`}
                  >
                    <i className="fas fa-check text-accent mr-2 mt-1 text-xs"></i>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              
              {/* GitHub Link */}
              <div className="flex items-center justify-between">
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors font-medium text-sm flex items-center"
                  data-testid={`link-github-${project.id}`}
                >
                  <i className="fab fa-github mr-2"></i>
                  View Code
                </a>
              </div>
            </div>
          ))}
        </div>
        
        {/* Other Projects */}
        <div className="border-t border-border pt-12">
          <h3 className="text-2xl font-semibold text-center mb-8" data-testid="text-other-projects-heading">
            Academic Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {otherProjects.map((project) => (
              <div 
                key={project.id}
                className="bg-card rounded-lg p-6 border border-border hover:border-primary/30 transition-all duration-300"
                data-testid={`card-academic-${project.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <div className="bg-secondary/50 text-muted-foreground p-2 rounded-lg mr-3">
                      <i className={`${project.icon} text-lg`}></i>
                    </div>
                    <h4 className="text-lg font-semibold text-primary" data-testid={`text-academic-title-${project.id}`}>
                      {project.title}
                    </h4>
                  </div>
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-academic-github-${project.id}`}
                  >
                    <i className="fab fa-github text-lg"></i>
                  </a>
                </div>
                
                <p className="text-muted-foreground text-sm mb-3 leading-relaxed" data-testid={`text-academic-description-${project.id}`}>
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span 
                      key={index}
                      className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs font-medium"
                      data-testid={`badge-academic-tech-${project.id}-${index}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}