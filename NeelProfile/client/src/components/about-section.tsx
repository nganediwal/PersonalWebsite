export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-card">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-about-heading">
          About Me
        </h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6" data-testid="text-about-description-1">
            I'm a software engineer with a strong foundation in full-stack development, data engineering, and real estate tech, where I've built end-to-end solutions to automate operations, improve data accessibility, and enable smarter decisions. Proficiency in Java, SQL, and Python, and practical knowledge of frameworks like React and Spring Boot.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8" data-testid="text-about-description-2">
            I began in the real estate industry, streamlining operations across 150+ units by integrating software tools like AppFolio to reduce manual overhead. Since then, I've contributed to large-scale data and software systems at companies like J.P. Morgan and Lennar, working with technologies like Airflow, Snowflake, Apache Spark/Kafka, AWS, and PowerBI.
          </p>
          
          {/* Languages */}
          <div className="border-t border-border pt-8">
            <h3 className="text-xl font-semibold mb-4" data-testid="text-languages-heading">Languages</h3>
            <div className="flex flex-wrap gap-3">
              <span className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg" data-testid="badge-language-english">
                English (Native)
              </span>
              <span className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg" data-testid="badge-language-hindi">
                Hindi (Native)
              </span>
              <span className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg" data-testid="badge-language-spanish">
                Spanish (Limited Working)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
