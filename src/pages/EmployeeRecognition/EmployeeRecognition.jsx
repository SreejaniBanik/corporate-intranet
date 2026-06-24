import "./EmployeeRecognition.css";

function EmployeeRecognition() {
  const stats = [
    {
      id: 1,
      title: "Employees Recognized",
      count: "128",
    },
    {
      id: 2,
      title: "Awards Presented",
      count: "34",
    },
  ];

  const recognitions = [
    {
      id: 1,
      employeeName: "Priya Sharma",
      designation: "Senior Software Engineer",
      department: "Technology",
      award: "Employee of the Month",
      recognizedOn: "12 July 2026",
      achievement:
        "Recognized for leading the successful delivery of the Corporate Intranet Portal while mentoring junior developers.",
      rating: 5,
    },
    {
      id: 2,
      employeeName: "Rahul Mehta",
      designation: "Cyber Security Analyst",
      department: "Information Security",
      award: "Innovation Award",
      recognizedOn: "08 July 2026",
      achievement:
        "Developed automated security monitoring workflows that significantly improved incident detection efficiency.",
      rating: 5,
    },
    {
      id: 3,
      employeeName: "Ananya Das",
      designation: "HR Business Partner",
      department: "Human Resources",
      award: "Team Collaboration Award",
      recognizedOn: "05 July 2026",
      achievement:
        "Successfully coordinated multiple cross-functional employee engagement initiatives across departments.",
      rating: 4,
    },
    {
      id: 4,
      employeeName: "Arjun Kapoor",
      designation: "Marketing Manager",
      department: "Marketing",
      award: "Leadership Excellence",
      recognizedOn: "02 July 2026",
      achievement:
        "Led the launch of the company's highest-performing digital campaign while mentoring the marketing team.",
      rating: 5,
    },
  ];

  const getInitials = (fullName) =>
    fullName
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  return (
    <main className="employee-recognition">
      {/* Welcome Banner */}
      <section className="employee-recognition__welcome">
        <div className="employee-recognition__welcome-content">
          <span className="employee-recognition__tag">
            Hall of Appreciation
          </span>

          <h1 className="employee-recognition__title">
            Employee Recognition
          </h1>

          <p className="employee-recognition__description">
            Celebrate employees who consistently demonstrate excellence,
            leadership, innovation, and teamwork while making meaningful
            contributions to the organization's growth and success.
          </p>
        </div>

        <div className="employee-recognition__summary">
          {stats.map(({ id, title, count }) => (
            <article
              key={id}
              className="employee-recognition__summary-card"
            >
              <h2 className="employee-recognition__summary-value">
                {count}
              </h2>

              <p className="employee-recognition__summary-label">
                {title}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Recognition Highlights */}
      <section className="employee-recognition__content">
        <h2 className="employee-recognition__section-title">
          Recognition Highlights
        </h2>

        <div className="employee-recognition__list">
          {recognitions.map(
            ({
              id,
              employeeName,
              designation,
              department,
              award,
              recognizedOn,
              achievement,
              rating,
            }) => (
              <article
                key={id}
                className="employee-recognition__card"
              >
                <header className="employee-recognition__card-header">
                  <div className="employee-recognition__profile">
                    <div className="employee-recognition__avatar">
                      {getInitials(employeeName)}
                    </div>

                    <div className="employee-recognition__profile-details">
                      <h3 className="employee-recognition__name">
                        {employeeName}
                      </h3>

                      <p className="employee-recognition__designation">
                        {designation}
                      </p>
                    </div>
                  </div>

                  <span className="employee-recognition__date">
                    📅 {recognizedOn}
                  </span>
                </header>

                <div className="employee-recognition__badges">
                  <span className="employee-recognition__department">
                    {department}
                  </span>

                  <span className="employee-recognition__award">
                    {award}
                  </span>
                </div>

                <p className="employee-recognition__achievement">
                  {achievement}
                </p>

                <footer className="employee-recognition__footer">
                  <span className="employee-recognition__rating-title">
                    Performance Rating
                  </span>

                  <div className="employee-recognition__rating">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <span
                        key={value}
                        className={`employee-recognition__star ${
                          value <= rating
                            ? "employee-recognition__star--filled"
                            : ""
                        }`}
                      >
                        ★
                      </span>
                    ))}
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

export default EmployeeRecognition;