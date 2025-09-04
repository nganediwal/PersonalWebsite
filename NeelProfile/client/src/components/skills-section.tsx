export default function SkillsSection() {
  const topSkills = [
    { name: "Microsoft Power BI", icon: "fas fa-chart-bar" },
    { name: "Snowflake", icon: "fas fa-snowflake" },
    { name: "Reltio Cloud MDM", icon: "fas fa-database" }
  ];

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "Python", "SQL", "JavaScript"]
    },
    {
      title: "Frameworks & Tools", 
      skills: ["React", "Spring Boot", "Apache Spark", "Apache Airflow", "Flask"]
    },
    {
      title: "Cloud & Databases",
      skills: ["AWS", "MongoDB", "Oracle", "GraphQL", "Docker"]
    }
  ];

  const certifications = [
    "Learning SQL Programming",
    "Foundry & AIP Builder Foundations", 
    "Automation Pro I Certificate",
    "Technical Consultant Foundation",
    "Automation Pro II Certificate"
  ];

  return (
    <section id="skills" className="py-16 bg-card">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-skills-heading">
          Skills & Technologies
        </h2>
        
        {/* Top Skills */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-6 text-center" data-testid="text-top-skills-heading">
            Top Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {topSkills.map((skill, index) => (
              <div 
                key={index}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg text-lg font-medium"
                data-testid={`badge-top-skill-${index}`}
              >
                <i className={`${skill.icon} mr-2`}></i>
                {skill.name}
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="text-center" data-testid={`section-skills-category-${categoryIndex}`}>
              <h4 className="text-xl font-semibold mb-4 text-primary" data-testid={`text-category-title-${categoryIndex}`}>
                {category.title}
              </h4>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="bg-secondary px-4 py-2 rounded-lg"
                    data-testid={`badge-skill-${categoryIndex}-${skillIndex}`}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold mb-6 text-center" data-testid="text-certifications-heading">
            Certifications
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert, index) => (
              <span 
                key={index}
                className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-medium"
                data-testid={`badge-certification-${index}`}
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
