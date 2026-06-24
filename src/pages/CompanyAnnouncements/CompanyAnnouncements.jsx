
import "./CompanyAnnouncements.css";

function CompanyAnnouncements() {
  const stats = [
    {
      id: 1,
      title: "Announcements",
      count: "24",
    },
    {
      id: 2,
      title: "Recent Updates",
      count: "6",
    },
  ];

  const announcementData = [
    {
      id: 1,
      heading: "Annual Town Hall Meeting",
      type: "Company Update",
      publishedOn: "15 July 2026",
      content:
        "Join the Annual Town Hall session to learn about company performance, upcoming goals, and strategic initiatives from the leadership team.",
    },
    {
      id: 2,
      heading: "Revised Work From Office Policy",
      type: "Human Resources",
      publishedOn: "10 July 2026",
      content:
        "The Human Resources department has introduced updated work-from-office guidelines that will be effective from next month.",
    },
    {
      id: 3,
      heading: "Cyber Security Awareness Week",
      type: "Information Technology",
      publishedOn: "08 July 2026",
      content:
        "All employees are encouraged to participate in cybersecurity awareness sessions and complete the mandatory learning module.",
    },
    {
      id: 4,
      heading: "Quarterly Business Review",
      type: "Business",
      publishedOn: "05 July 2026",
      content:
        "The latest quarterly business review has been published with department achievements, key insights, and future priorities.",
    },
  ];

  return (
    <main className="company-announcements">

      {/* Welcome Banner */}
      <section className="company-announcements__welcome">

        <div className="company-announcements__welcome-content">

          <h1 className="company-announcements__title">
            Company Announcements
          </h1>

          <p className="company-announcements__description">
            Stay informed with important company announcements, policy updates,
            leadership communications, and organization-wide news across all
            departments.
          </p>

        </div>

        <div className="company-announcements__summary">

          {stats.map(({ id, title, count }) => (
            <article
              key={id}
              className="company-announcements__summary-card"
            >
              <h2 className="company-announcements__summary-value">
                {count}
              </h2>

              <p className="company-announcements__summary-label">
                {title}
              </p>
            </article>
          ))}

        </div>

      </section>

      {/* Latest Announcements */}
      <section className="company-announcements__content">

        <h2 className="company-announcements__section-title">
          Latest Announcements
        </h2>

        <div className="company-announcements__list">

          {announcementData.map(
            ({ id, heading, type, publishedOn, content }) => (
              <article
                key={id}
                className="company-announcements__card"
              >

                <header className="company-announcements__card-header">

                  <div>

                    <span className="company-announcements__card-category">
                      {type}
                    </span>

                    <h3 className="company-announcements__card-title">
                      {heading}
                    </h3>

                  </div>

                  <time className="company-announcements__card-date">
                    {publishedOn}
                  </time>

                </header>

                <p className="company-announcements__card-description">
                  {content}
                </p>

               

              </article>
            )
          )}

        </div>

      </section>

    </main>
  );
}

export default CompanyAnnouncements;