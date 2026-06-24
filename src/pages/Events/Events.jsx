import "./Events.css";

function Events() {
  const stats = [
    {
      id: 1,
      title: "Upcoming Events",
      count: "12",
    },
    {
      id: 2,
      title: "This Month",
      count: "7",
    },
  ];

  const events = [
    {
      id: 1,
      eventName: "Annual Town Hall Meeting",
      category: "Corporate",
      eventDate: "15 July 2026",
      eventTime: "10:00 AM",
      venue: "Main Auditorium",
      organizer: "Corporate Communications",
      status: "Open",
      description:
        "Join the executive leadership team for quarterly business updates, company achievements, and future strategic initiatives.",
    },
    {
      id: 2,
      eventName: "Leadership Development Workshop",
      category: "Training",
      eventDate: "20 July 2026",
      eventTime: "02:00 PM",
      venue: "Conference Hall A",
      organizer: "Learning & Development",
      status: "Closing Soon",
      description:
        "An interactive workshop designed to strengthen leadership capabilities, communication skills, and decision-making strategies.",
    },
    {
      id: 3,
      eventName: "Team Building Retreat",
      category: "Engagement",
      eventDate: "28 July 2026",
      eventTime: "09:30 AM",
      venue: "Eco Adventure Resort",
      organizer: "Human Resources",
      status: "Open",
      description:
        "Participate in collaborative activities and networking sessions that promote teamwork, creativity, and employee engagement.",
    },
    {
      id: 4,
      eventName: "Cyber Security Awareness Session",
      category: "Technology",
      eventDate: "30 July 2026",
      eventTime: "11:00 AM",
      venue: "Innovation Center",
      organizer: "Information Security",
      status: "Closed",
      description:
        "A mandatory awareness program covering cyber threats, secure workplace practices, and organizational security policies.",
    },
  ];

  return (
    <main className="events">
      {/* Welcome Banner */}
      <section className="events__welcome">
        <div className="events__welcome-content">
          <span className="events__tag">
            Upcoming Activities
          </span>

          <h1 className="events__title">
            Events
          </h1>

          <p className="events__description">
            Discover upcoming workshops, corporate meetings, training sessions,
            celebrations, and employee engagement activities taking place
            across the organization.
          </p>
        </div>

        <div className="events__summary">
          {stats.map(({ id, title, count }) => (
            <article
              key={id}
              className="events__summary-card"
            >
              <h2 className="events__summary-value">
                {count}
              </h2>

              <p className="events__summary-label">
                {title}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="events__content">
        <h2 className="events__section-title">
          Upcoming Events
        </h2>

        <div className="events__list">

          {events.map(
            ({
              id,
              eventName,
              category,
              eventDate,
              eventTime,
              venue,
              organizer,
              status,
              description,
            }) => (
              <article
                key={id}
                className="events__card"
              >
                <header className="events__card-header">

                  <div className="events__badges">

                    <span className="events__category">
                      {category}
                    </span>

                    <span
                      className={`events__status ${
                        status === "Open"
                          ? "events__status--open"
                          : status === "Closing Soon"
                          ? "events__status--closing"
                          : "events__status--closed"
                      }`}
                    >
                      {status}
                    </span>

                  </div>

                  <span className="events__date">
                    📅 {eventDate}
                  </span>

                </header>

                <h3 className="events__name">
                  {eventName}
                </h3>

                <div className="events__meta">

                  <p className="events__meta-item">
                    <strong>Time</strong>
                    <span>{eventTime}</span>
                  </p>

                  <p className="events__meta-item">
                    <strong>Venue</strong>
                    <span>{venue}</span>
                  </p>

                  <p className="events__meta-item">
                    <strong>Organizer</strong>
                    <span>{organizer}</span>
                  </p>

                </div>

                <p className="events__description-text">
                  {description}
                </p>

                <footer className="events__footer">

                  <span className="events__footer-label">
                    Registration Status
                  </span>

                  <span
                    className={`events__footer-status ${
                      status === "Open"
                        ? "events__footer-status--open"
                        : status === "Closing Soon"
                        ? "events__footer-status--closing"
                        : "events__footer-status--closed"
                    }`}
                  >
                    {status}
                  </span>

                </footer>

              </article>
            )
          )}

        </div>
      </section>
    </main>
  );
}

export default Events;