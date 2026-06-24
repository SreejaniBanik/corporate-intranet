import "./LeadershipHub.css";

const LeadershipHub = () => {
  const leaders = [
    {
      id: 1,
      name: "Anita Sharma",
      position: "Chief Executive Officer",
      department: "Executive Office",
      email: "anita.sharma@company.com",
    },
    {
      id: 2,
      name: "Rajiv Mehta",
      position: "Chief Technology Officer",
      department: "Technology",
      email: "rajiv.mehta@company.com",
    },
    {
      id: 3,
      name: "Neha Verma",
      position: "Head of Human Resources",
      department: "Human Resources",
      email: "neha.verma@company.com",
    },
    {
      id: 4,
      name: "Arjun Kapoor",
      position: "Chief Marketing Officer",
      department: "Marketing",
      email: "arjun.kapoor@company.com",
    },
  ];

  const getInitials = (fullName) =>
    fullName
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();

  return (
    <main className="leadership-hub">

      {/* Header */}
      <section className="leadership-hub__header">
        <div className="leadership-hub__header-content">

          <span className="leadership-hub__tag">
            Leadership Portal
          </span>

          <h1 className="leadership-hub__heading">
            Leadership Hub
          </h1>

          <p className="leadership-hub__intro">
            Meet the leaders driving our organization forward. Learn about the
            executive team, their responsibilities, strategic vision, and the
            departments they lead across the organization.
          </p>

        </div>

        <div className="leadership-hub__header-stats">

          <article className="leadership-hub__stat-card">
            <h2 className="leadership-hub__stat-number">
              {leaders.length}
            </h2>

            <p className="leadership-hub__stat-label">
              Leadership Members
            </p>
          </article>

          <article className="leadership-hub__stat-card">
            <h2 className="leadership-hub__stat-number">
              4
            </h2>

            <p className="leadership-hub__stat-label">
              Departments
            </p>
          </article>

        </div>
      </section>

      {/* Leadership Team */}
      <section className="leadership-hub__content">

        <h2 className="leadership-hub__content-title">
          Leadership Team
        </h2>

        <div className="leadership-hub__grid">

          {leaders.map(
            ({ id, name, position, department, email }) => (
              <article
                key={id}
                className="leadership-hub__member-card"
              >
                <div className="leadership-hub__member-header">

                  <div className="leadership-hub__avatar">
                    {getInitials(name)}
                  </div>

                  <div className="leadership-hub__member-details">

                    <h3 className="leadership-hub__member-name">
                      {name}
                    </h3>

                    <span className="leadership-hub__member-badge">
                      {position}
                    </span>

                  </div>

                </div>

                <div className="leadership-hub__member-info">

                  <p className="leadership-hub__member-department">
                    <strong>Department</strong>
                    <span>{department}</span>
                  </p>

                  <p className="leadership-hub__member-email">
                    <strong>Email</strong>
                    <span>{email}</span>
                  </p>

                </div>

              </article>
            )
          )}

        </div>

      </section>

    </main>
  );
};

export default LeadershipHub;