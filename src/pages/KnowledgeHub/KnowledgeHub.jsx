import "./KnowledgeHub.css";

function KnowledgeHub() {

  const stats = [
    {
      id: 1,
      title: "Knowledge Articles",
      count: "245",
    },
    {
      id: 2,
      title: "Learning Resources",
      count: "96",
    },
  ];

  const resources = [
    {
      id: 1,
      resourceTitle: "React Best Practices for Enterprise Applications",
      category: "Frontend Development",
      author: "Rahul Mehta",
      publishedOn: "12 July 2026",
      readingTime: "12 min read",
      difficulty: "Intermediate",
      description:
        "Explore recommended React architecture patterns, reusable component design, performance optimization techniques, and coding standards for large-scale enterprise applications.",
    },
    {
      id: 2,
      resourceTitle: "Cyber Security Awareness Handbook",
      category: "Information Security",
      author: "Priya Sharma",
      publishedOn: "08 July 2026",
      readingTime: "8 min read",
      difficulty: "Beginner",
      description:
        "Learn essential cybersecurity practices, password management, phishing prevention, and secure browsing guidelines for the modern workplace.",
    },
    {
      id: 3,
      resourceTitle: "Project Management Framework",
      category: "Project Management",
      author: "Ananya Das",
      publishedOn: "05 July 2026",
      readingTime: "15 min read",
      difficulty: "Advanced",
      description:
        "A comprehensive guide covering project planning, stakeholder management, agile methodologies, risk assessment, and project delivery best practices.",
    },
    {
      id: 4,
      resourceTitle: "Effective Communication in Hybrid Teams",
      category: "Workplace",
      author: "Arjun Kapoor",
      publishedOn: "01 July 2026",
      readingTime: "10 min read",
      difficulty: "Beginner",
      description:
        "Discover proven communication strategies, collaboration techniques, and productivity tips for teams working across hybrid and remote environments.",
    },
  ];

  return (
    <main className="knowledge-hub">

      {/* Welcome Banner */}

      <section className="knowledge-hub__welcome">

        <div className="knowledge-hub__welcome-content">

          <span className="knowledge-hub__tag">
            Learning Resources
          </span>

          <h1 className="knowledge-hub__title">
            Knowledge Hub
          </h1>

          <p className="knowledge-hub__description">
            Access company knowledge, technical documentation, learning
            materials, employee handbooks, policies, and curated resources to
            support continuous learning and professional development.
          </p>

        </div>

        <div className="knowledge-hub__summary">

          {stats.map(({ id, title, count }) => (

            <article
              key={id}
              className="knowledge-hub__summary-card"
            >

              <h2 className="knowledge-hub__summary-value">
                {count}
              </h2>

              <p className="knowledge-hub__summary-label">
                {title}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* Featured Resources */}

      <section className="knowledge-hub__content">

        <h2 className="knowledge-hub__section-title">
          Featured Resources
        </h2>

        <div className="knowledge-hub__list">

          {resources.map(
            ({
              id,
              resourceTitle,
              category,
              author,
              publishedOn,
              readingTime,
              difficulty,
              description,
            }) => (

              <article
                key={id}
                className="knowledge-hub__card"
              >

                <header className="knowledge-hub__card-header">

                  <div className="knowledge-hub__badges">

                    <span className="knowledge-hub__category">
                      {category}
                    </span>

                    <span
                      className={`knowledge-hub__difficulty ${
                        difficulty === "Beginner"
                          ? "knowledge-hub__difficulty--beginner"
                          : difficulty === "Intermediate"
                          ? "knowledge-hub__difficulty--intermediate"
                          : "knowledge-hub__difficulty--advanced"
                      }`}
                    >
                      {difficulty}
                    </span>

                  </div>

                  <span className="knowledge-hub__date">
                    📅 {publishedOn}
                  </span>

                </header>

                <h3 className="knowledge-hub__resource-title">
                  {resourceTitle}
                </h3>

                <div className="knowledge-hub__author-section">

                  <span className="knowledge-hub__author-label">
                    Author
                  </span>

                  <span className="knowledge-hub__author">
                    {author}
                  </span>

                </div>

                <p className="knowledge-hub__description-text">
                  {description}
                </p>

                <footer className="knowledge-hub__footer">

                  <div className="knowledge-hub__info-box">

                    <span className="knowledge-hub__info-label">
                      Reading Time
                    </span>

                    <span className="knowledge-hub__info-value">
                      {readingTime}
                    </span>

                  </div>

                  <div className="knowledge-hub__info-box">

                    <span className="knowledge-hub__info-label">
                      Difficulty
                    </span>

                    <span className="knowledge-hub__info-value">
                      {difficulty}
                    </span>

                  </div>

                </footer>

              </article>

            )
          )}

        </div>

      </section>

    </main>
  );
}

export default KnowledgeHub;