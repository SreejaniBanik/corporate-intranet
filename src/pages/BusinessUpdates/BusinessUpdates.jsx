import "./BusinessUpdates.css";

function BusinessUpdates() {
  const stats = [
    {
      id: 1,
      title: "Active Projects",
      count: "18",
    },
    {
      id: 2,
      title: "Departments",
      count: "12",
    },
  ];

  const updates = [
    {
      id: 1,
      team: "Technology",
      heading: "Cloud Infrastructure Migration",
      updatedOn: "12 July 2026",
      progress: "In Progress",
      summary:
        "The cloud migration project has entered its final deployment phase to improve scalability, security, and overall application performance.",
    },
    {
      id: 2,
      team: "Marketing",
      heading: "Q3 Campaign Launch",
      updatedOn: "10 July 2026",
      progress: "Completed",
      summary:
        "The latest digital marketing campaign has been launched successfully with encouraging engagement across multiple online platforms.",
    },
    {
      id: 3,
      team: "Human Resources",
      heading: "Employee Wellness Program",
      updatedOn: "08 July 2026",
      progress: "Ongoing",
      summary:
        "Several new wellness initiatives and learning sessions have been introduced to encourage employee health and professional development.",
    },
    {
      id: 4,
      team: "Finance",
      heading: "Quarterly Budget Review",
      updatedOn: "05 July 2026",
      progress: "Completed",
      summary:
        "The finance department has finalized the quarterly budget review and shared revised financial forecasts for the upcoming quarter.",
    },
  ];

  return (
    <main className="business-updates">

      {/* Welcome Banner */}
      <section className="business-updates__welcome">

        <div className="business-updates__welcome-content">

          <span className="business-updates__tag">
            Business Insights
          </span>

          <h1 className="business-updates__title">
            Business Updates
          </h1>

          <p className="business-updates__description">
            Track the latest progress across departments, monitor ongoing
            projects, and stay updated with important business activities
            happening throughout the organization.
          </p>

        </div>

        <div className="business-updates__summary">

          {stats.map(({ id, title, count }) => (
            <article
              key={id}
              className="business-updates__summary-card"
            >
              <h2 className="business-updates__summary-value">
                {count}
              </h2>

              <p className="business-updates__summary-label">
                {title}
              </p>
            </article>
          ))}

        </div>

      </section>
            {/* Latest Business Updates */}
      <section className="business-updates__content">

        <h2 className="business-updates__section-title">
          Latest Business Updates
        </h2>

        <div className="business-updates__list">

          {updates.map(
            ({
              id,
              team,
              heading,
              updatedOn,
              progress,
              summary,
            }) => (
              <article
                key={id}
                className="business-updates__card"
              >

                <header className="business-updates__card-header">

                  <div className="business-updates__card-top">

                    <span className="business-updates__department">
                      {team}
                    </span>

                    <span
                      className={`business-updates__status ${
                        progress === "Completed"
                          ? "business-updates__status--completed"
                          : progress === "In Progress"
                          ? "business-updates__status--progress"
                          : "business-updates__status--ongoing"
                      }`}
                    >
                      {progress}
                    </span>

                  </div>

                  <time className="business-updates__date">
                    📅 {updatedOn}
                  </time>

                </header>

                <h3 className="business-updates__card-title">
                  {heading}
                </h3>

                <p className="business-updates__card-description">
                  {summary}
                </p>

              </article>
            )
          )}

        </div>

      </section>
          </main>
  );
}

export default BusinessUpdates;