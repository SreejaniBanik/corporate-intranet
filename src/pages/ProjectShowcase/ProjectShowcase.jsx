import "./ProjectShowcase.css";

function ProjectShowcase() {

  const stats = [
    {
      id: 1,
      title: "Active Projects",
      count: "18",
    },
    {
      id: 2,
      title: "Completed Projects",
      count: "42",
    },
  ];

  const projects = [
    {
      id: 1,
      projectName: "Corporate Intranet Portal",
      department: "Technology",
      manager: "Rajiv Mehta",
      status: "In Progress",
      progress: 75,
      technologies: ["React", "Node.js", "MySQL"],
      startedOn: "10 Jan 2026",
      summary:
        "Building a centralized corporate intranet platform to improve communication, employee engagement, and collaboration across departments.",
    },
    {
      id: 2,
      projectName: "Employee Wellness Platform",
      department: "Human Resources",
      manager: "Neha Verma",
      status: "Completed",
      progress: 100,
      technologies: ["React", "Express", "MongoDB"],
      startedOn: "18 Feb 2026",
      summary:
        "A digital platform for employee wellness programs, learning sessions, and internal engagement initiatives.",
    },
    {
      id: 3,
      projectName: "Customer Analytics Dashboard",
      department: "Business Intelligence",
      manager: "Amit Roy",
      status: "In Progress",
      progress: 62,
      technologies: ["React", "Chart.js", "REST API"],
      startedOn: "04 Mar 2026",
      summary:
        "Interactive dashboard providing real-time customer insights, KPIs, and executive reporting.",
    },
    {
      id: 4,
      projectName: "Marketing Campaign Manager",
      department: "Marketing",
      manager: "Priya Sharma",
      status: "Planning",
      progress: 28,
      technologies: ["React", "Firebase", "Cloud Functions"],
      startedOn: "25 Jun 2026",
      summary:
        "Centralized platform to manage campaigns, creative assets, approvals, and campaign performance.",
    },
  ];

  return (
    <main className="project-showcase">
            {/* Welcome Banner */}
      <section className="project-showcase__welcome">

        <div className="project-showcase__welcome-content">

          <span className="project-showcase__tag">
            Innovation Hub
          </span>

          <h1 className="project-showcase__title">
            Project Showcase
          </h1>

          <p className="project-showcase__description">
            Discover the organization's ongoing initiatives, completed
            achievements, and innovative solutions being developed across
            different departments. Monitor project progress, technologies,
            and key milestones in one place.
          </p>

        </div>

        <div className="project-showcase__summary">

          {stats.map(({ id, title, count }) => (
            <article
              key={id}
              className="project-showcase__summary-card"
            >

              <h2 className="project-showcase__summary-value">
                {count}
              </h2>

              <p className="project-showcase__summary-label">
                {title}
              </p>

            </article>
          ))}

        </div>

      </section>
            {/* Featured Projects */}
      <section className="project-showcase__content">

        <h2 className="project-showcase__section-title">
          Featured Projects
        </h2>

        <div className="project-showcase__list">

          {projects.map(
            ({
              id,
              projectName,
              department,
              manager,
              status,
              progress,
              technologies,
              startedOn,
              summary,
            }) => (

              <article
                key={id}
                className="project-showcase__card"
              >

                <header className="project-showcase__card-header">

                  <div className="project-showcase__card-top">

                    <span className="project-showcase__department">
                      {department}
                    </span>

                    <span
                      className={`project-showcase__status ${
                        status === "Completed"
                          ? "project-showcase__status--completed"
                          : status === "In Progress"
                          ? "project-showcase__status--progress"
                          : "project-showcase__status--planning"
                      }`}
                    >
                      {status}
                    </span>

                  </div>

                  <span className="project-showcase__date">
                    📅 {startedOn}
                  </span>

                </header>

                <h3 className="project-showcase__project-name">
                  {projectName}
                </h3>

                <p className="project-showcase__manager">
                  <strong>Project Manager:</strong> {manager}
                </p>

                <p className="project-showcase__description-text">
                  {summary}
                </p>

                <div className="project-showcase__progress">

                  <div className="project-showcase__progress-header">

                    <span>Completion</span>

                    <span>{progress}%</span>

                  </div>

                  <div className="project-showcase__progress-track">

                    <div
                      className="project-showcase__progress-fill"
                      style={{ width: `${progress}%` }}
                    ></div>

                  </div>

                </div>

                <div className="project-showcase__footer">

                  <h4 className="project-showcase__technologies-title">
                    Technologies
                  </h4>

                  <div className="project-showcase__technologies">

                    {technologies.map((technology) => (
                      <span
                        key={technology}
                        className="project-showcase__technology"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

                </div>

              </article>

            )
          )}

        </div>

      </section>
          </main>
  );
}

export default ProjectShowcase;