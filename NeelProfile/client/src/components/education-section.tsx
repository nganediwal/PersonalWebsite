export default function EducationSection() {
  const education = [
    {
      id: "masters",
      degree: "Master of Science - Computer Science",
      school: "Georgia Institute of Technology",
      period: "August 2023 - May 2024",
      badge: { text: "M.S. Degree", icon: "fas fa-graduation-cap" }
    },
    {
      id: "bachelors", 
      degree: "Bachelor's Degree - Computer Science",
      school: "Georgia Institute of Technology",
      period: "August 2020 - May 2023",
      badge: { text: "GPA: 4.0/4.0", icon: "fas fa-star" }
    },
    {
      id: "highschool",
      degree: "High School Diploma",
      school: "North Broward Preparatory School", 
      period: "2016 - 2020",
      badge: null
    }
  ];

  const awards = [
    { name: "Xerox Award for Innovation & Information Technology", icon: "fas fa-trophy" },
    { name: "National AP Scholar", icon: "fas fa-medal" }
  ];

  return (
    <section id="education" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-education-heading">
          Education
        </h2>
        
        <div className="space-y-8">
          {education.map((edu) => (
            <div key={edu.id} className="bg-card rounded-xl p-8 border border-border" data-testid={`card-education-${edu.id}`}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2" data-testid={`text-degree-${edu.id}`}>
                    {edu.degree}
                  </h3>
                  <p className="text-xl font-semibold text-muted-foreground mb-2" data-testid={`text-school-${edu.id}`}>
                    {edu.school}
                  </p>
                  <p className="text-muted-foreground" data-testid={`text-period-${edu.id}`}>
                    {edu.period}
                  </p>
                </div>
                {edu.badge && (
                  <div className="mt-4 md:mt-0">
                    <div className={`${edu.id === 'bachelors' ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'} px-4 py-2 rounded-lg font-medium`} data-testid={`badge-${edu.id}`}>
                      <i className={`${edu.badge.icon} mr-2`}></i>
                      {edu.badge.text}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Honors & Awards */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold mb-6 text-center" data-testid="text-awards-heading">
            Honors & Awards
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {awards.map((award, index) => (
              <div 
                key={index}
                className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-medium"
                data-testid={`badge-award-${index}`}
              >
                <i className={`${award.icon} mr-2`}></i>
                {award.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
