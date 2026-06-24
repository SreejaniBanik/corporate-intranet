import "./Profile.css";

function Profile() {
  const stats = [
    {
      id: 1,
      title: "Years at Company",
      count: "5",
    },
    {
      id: 2,
      title: "Projects Completed",
      count: "24",
    },
  ];

  const employee = {
    image: "/employees/priya.jpg",
    fullName: "Priya Sharma",
    employeeId: "EMP-1024",
    designation: "Senior Software Engineer",
    department: "Technology",
    email: "priya.sharma@company.com",
    extension: "2418",
    officeLocation: "Kolkata Headquarters",
    joiningDate: "12 March 2021",
    manager: "Rohit Verma",
    yearsAtCompany: "5 Years",
    completedProjects: "24",
    status: "Active",
    summary:
      "Experienced software engineer with expertise in building scalable enterprise applications, mentoring development teams, and delivering high-quality software solutions. Passionate about clean architecture, collaboration, innovation, and continuous learning while contributing to business growth.",
  };

  return (
    <main className="profile">

      {/* Welcome Banner */}

      <section className="profile__welcome">

        <div className="profile__welcome-content">

          <span className="profile__tag">
            Employee Profile
          </span>

          <h1 className="profile__title">
            My Profile
          </h1>

          <p className="profile__description">
            View your professional profile, employment details, contact
            information, organizational role, and career information in one
            centralized location.
          </p>

        </div>

        <div className="profile__summary">

          {stats.map(({ id, title, count }) => (

            <article
              key={id}
              className="profile__summary-card"
            >

              <h2 className="profile__summary-value">
                {count}
              </h2>

              <p className="profile__summary-label">
                {title}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* Employee Profile */}

      <section className="profile__content">

        <h2 className="profile__section-title">
          Employee Profile
        </h2>

        <article className="profile__card">

          {/* Header */}

          <header className="profile__header">

            <img
              src={employee.image}
              alt={employee.fullName}
              className="profile__avatar"
            />

            <div className="profile__header-content">

              <h3 className="profile__name">
                {employee.fullName}
              </h3>

              <p className="profile__designation">
                {employee.designation}
              </p>

              <p className="profile__employee-id">
                {employee.employeeId}
              </p>

              <div className="profile__badges">

                <span className="profile__department">
                  {employee.department}
                </span>

                <span
                  className={`profile__status profile__status--${employee.status
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {employee.status}
                </span>

              </div>

            </div>

          </header>

          {/* Information */}

          <section className="profile__information">

            <div className="profile__info-row">
              <strong>Employee ID</strong>
              <span>{employee.employeeId}</span>
            </div>

            <div className="profile__info-row">
              <strong>Manager</strong>
              <span>{employee.manager}</span>
            </div>

            <div className="profile__info-row">
              <strong>Department</strong>
              <span>{employee.department}</span>
            </div>

            <div className="profile__info-row">
              <strong>Joining Date</strong>
              <span>{employee.joiningDate}</span>
            </div>

            <div className="profile__info-row">
              <strong>Office Location</strong>
              <span>{employee.officeLocation}</span>
            </div>

            <div className="profile__info-row">
              <strong>Work Email</strong>
              <span>{employee.email}</span>
            </div>

            <div className="profile__info-row">
              <strong>Extension</strong>
              <span>{employee.extension}</span>
            </div>

            <div className="profile__info-row">
              <strong>Employment Status</strong>
              <span>{employee.status}</span>
            </div>

          </section>

          {/* Professional Summary */}

          <section className="profile__summary-section">

            <h3 className="profile__summary-title">
              Professional Summary
            </h3>

            <p className="profile__summary-text">
              {employee.summary}
            </p>

          </section>

          {/* Footer */}

          <footer className="profile__footer">

            <div className="profile__info-box">

              <span className="profile__info-label">
                Years at Company
              </span>

              <span className="profile__info-value">
                {employee.yearsAtCompany}
              </span>

            </div>

            <div className="profile__info-box">

              <span className="profile__info-label">
                Projects Completed
              </span>

              <span className="profile__info-value">
                {employee.completedProjects}
              </span>

            </div>

          </footer>

        </article>

      </section>

    </main>
  );
}

export default Profile;