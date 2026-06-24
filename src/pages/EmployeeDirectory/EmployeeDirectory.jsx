import "./EmployeeDirectory.css";

function EmployeeDirectory() {

  const stats = [
    {
      id: 1,
      title: "Total Employees",
      count: "1,286",
    },
    {
      id: 2,
      title: "Departments",
      count: "18",
    },
  ];

  const employees = [
    {
      id: 1,
      name: "Priya Sharma",
      designation: "Senior Software Engineer",
      department: "Technology",
      employeeId: "EMP-1024",
      email: "priya.sharma@company.com",
      extension: "2418",
      location: "Kolkata HQ",
      joiningDate: "12 March 2021",
      image: "/employees/priya.jpg",
      status: "Active",
    },
    {
      id: 2,
      name: "Rahul Mehta",
      designation: "Cyber Security Analyst",
      department: "Information Security",
      employeeId: "EMP-1138",
      email: "rahul.mehta@company.com",
      extension: "3162",
      location: "Bengaluru Office",
      joiningDate: "08 August 2020",
      image: "/employees/rahul.jpg",
      status: "Remote",
    },
    {
      id: 3,
      name: "Ananya Das",
      designation: "HR Business Partner",
      department: "Human Resources",
      employeeId: "EMP-1096",
      email: "ananya.das@company.com",
      extension: "2285",
      location: "Mumbai Office",
      joiningDate: "21 January 2022",
      image: "/employees/ananya.jpg",
      status: "On Leave",
    },
    {
      id: 4,
      name: "Arjun Kapoor",
      designation: "Marketing Manager",
      department: "Marketing",
      employeeId: "EMP-1184",
      email: "arjun.kapoor@company.com",
      extension: "2751",
      location: "Delhi Office",
      joiningDate: "16 September 2019",
      image: "/employees/arjun.jpg",
      status: "Active",
    },
  ];

  return (
    <main className="employee-directory">

      {/* Welcome Banner */}

      <section className="employee-directory__welcome">

        <div className="employee-directory__welcome-content">

          <span className="employee-directory__tag">
            People Directory
          </span>

          <h1 className="employee-directory__title">
            Employee Directory
          </h1>

          <p className="employee-directory__description">
            Browse employee profiles, departments, office locations and contact
            information across the organization.
          </p>

        </div>

        <div className="employee-directory__summary">

          {stats.map(({ id, title, count }) => (

            <article
              key={id}
              className="employee-directory__summary-card"
            >

              <h2 className="employee-directory__summary-value">
                {count}
              </h2>

              <p className="employee-directory__summary-label">
                {title}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* Employee Directory */}

      <section className="employee-directory__content">

        <h2 className="employee-directory__section-title">
          Employee Directory
        </h2>

        <div className="employee-directory__list">

          {employees.map(
            ({
              id,
              name,
              designation,
              department,
              employeeId,
              email,
              extension,
              location,
              joiningDate,
              image,
              status,
            }) => (

              <article
                key={id}
                className="employee-directory__card"
              >

                <header className="employee-directory__card-header">

                  <div className="employee-directory__profile">

                    <img
                      src={image}
                      alt={name}
                      className="employee-directory__avatar"
                    />

                    <div className="employee-directory__profile-info">

                      <h3 className="employee-directory__name">
                        {name}
                      </h3>

                      <p className="employee-directory__designation">
                        {designation}
                      </p>

                    </div>

                  </div>

                  <div className="employee-directory__badges">

                    <span className="employee-directory__department">
                      {department}
                    </span>

                    <span
                      className={`employee-directory__status ${
                        status === "Active"
                          ? "employee-directory__status--active"
                          : status === "Remote"
                          ? "employee-directory__status--remote"
                          : "employee-directory__status--leave"
                      }`}
                    >
                      {status}
                    </span>

                  </div>

                </header>

                <div className="employee-directory__details">

                  <p className="employee-directory__detail">
                    <strong>Employee ID</strong>
                    <span>{employeeId}</span>
                  </p>

                  <p className="employee-directory__detail">
                    <strong>Email</strong>
                    <span>{email}</span>
                  </p>

                  <p className="employee-directory__detail">
                    <strong>Extension</strong>
                    <span>{extension}</span>
                  </p>

                  <p className="employee-directory__detail">
                    <strong>Office</strong>
                    <span>{location}</span>
                  </p>

                  <p className="employee-directory__detail">
                    <strong>Joined</strong>
                    <span>{joiningDate}</span>
                  </p>

                </div>

                <footer className="employee-directory__footer">

                  <div className="employee-directory__info-box">

                    <span className="employee-directory__info-label">
                      Department
                    </span>

                    <span className="employee-directory__info-value">
                      {department}
                    </span>

                  </div>

                  <div className="employee-directory__info-box">

                    <span className="employee-directory__info-label">
                      Office
                    </span>

                    <span className="employee-directory__info-value">
                      {location}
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

export default EmployeeDirectory;