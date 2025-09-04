export default function ExperienceSection() {
  const experiences = [
    {
      id: "lennar",
      title: "Data Engineer",
      company: "Lennar",
      period: "July 2024 - Present",
      location: "Miami, Florida",
      achievements: [
        "Ingested over 17 million Salesforce records into Reltio MDM, enhancing data integrity and accessibility",
        "Streamlined cross-platform integration to improve data governance and accessibility across teams",
        "Implemented AWS API Gateway and Lambda for efficient real-time event handling and backend automation",
        "Developed Power BI dashboards supported by Snowflake, featuring daily automated updates via Apache Airflow"
      ]
    },
    {
      id: "gatech-ta",
      title: "Head Teaching Assistant, Program Assistant",
      company: "Georgia Institute of Technology",
      period: "May 2024 - August 2024",
      location: "Berlin, Germany",
      achievements: [
        "Independently led CS 4400 (Database Systems) and CS 2340 (Objects and Design) courses",
        "Designed a comprehensive Java project, creating a Restaurant Reservation System emphasizing SOLID and GRASP principles",
        "Conducted weekly office hours, enhancing student engagement and support",
        "Organized cultural activities to enrich the student experience"
      ]
    },
    {
      id: "jpmorgan-2023",
      title: "Software Engineer",
      company: "JPMorgan Chase & Co.",
      period: "June 2023 - August 2023",
      location: "Tampa, Florida",
      achievements: [
        "Developed batch processing pipeline using Java/Spring Batch, efficiently ingesting 187M records from MongoDB to Oracle",
        "Created scalable GraphQL APIs for regulatory reporting, enhancing data access time by 55% across 100+ jurisdictions",
        "Incorporated AWS Glue and Lambda for nightly data aggregation",
        "Designed fault-tolerant job orchestration for 4,000+ daily data loads"
      ]
    },
    {
      id: "gatech-vip",
      title: "VIP Data Driven Education - Data Scientist",
      company: "Georgia Institute of Technology",
      period: "August 2021 - December 2022",
      location: "Atlanta, Georgia",
      achievements: [
        "Conducted comprehensive clickstream data analysis on Edx and Piazza platforms using Apache Spark, resulting in 20% increase in student engagement",
        "Developed predictive models enhancing at-risk student detection accuracy by 30%",
        "Created Flask-based web portal cutting response time to at-risk students by 50%"
      ]
    },
    {
      id: "jpmorgan-2022",
      title: "Software Engineer",
      company: "JPMorgan Chase & Co.",
      period: "June 2022 - August 2022",
      location: "Tampa, Florida",
      achievements: [
        "Developed responsive React application to track availability of 18 microservices, reducing downtime response time by 35%",
        "Created 54 RESTful backend endpoints using Java Spring Boot achieving nearly 100% uptime",
        "Collaborated with team of 25+ members using Agile methodologies"
      ]
    },
    {
      id: "zenith",
      title: "Automation Engineer",
      company: "Zenith Rentals LLC",
      period: "June 2018 - June 2021",
      location: "Coral Springs, Florida",
      achievements: [
        "Automated transaction management for over 140 apartments using AppFolio",
        "Developed chatbot with Python/Dialogflow to streamline leasing inquiries",
        "Achieved 20% increase in monthly rental income through ShowMojo implementation",
        "Boosted tenant occupancy by 30% within six months through digital marketing"
      ]
    }
  ];

  return (
    <section id="experience" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-experience-heading">
          Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="bg-card rounded-xl p-8 border border-border" data-testid={`card-experience-${exp.id}`}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary" data-testid={`text-title-${exp.id}`}>
                    {exp.title}
                  </h3>
                  <p className="text-xl font-semibold text-muted-foreground" data-testid={`text-company-${exp.id}`}>
                    {exp.company}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground" data-testid={`text-period-${exp.id}`}>
                    {exp.period}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-location-${exp.id}`}>
                    {exp.location}
                  </p>
                </div>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                {exp.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start" data-testid={`text-achievement-${exp.id}-${index}`}>
                    <i className="fas fa-check-circle text-accent mr-3 mt-1"></i>
                    <span dangerouslySetInnerHTML={{ 
                      __html: achievement.replace(/(\d+[%+]?|\d+[M|K]?\s*(records|endpoints|apartments|jurisdictions))/g, '<strong class="text-foreground">$1</strong>')
                    }} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
