import "./CommunityForum.css";

function CommunityForum() {

  const stats = [
    {
      id: 1,
      title: "Active Discussions",
      count: "48",
    },
    {
      id: 2,
      title: "Community Members",
      count: "1,286",
    },
  ];

  const discussions = [
    {
      id: 1,
      discussionTitle: "Best Practices for Improving Cross-Team Collaboration",
      category: "Collaboration",
      author: "Priya Sharma",
      postedOn: "12 July 2026",
      replies: 24,
      views: 186,
      lastActivity: "2 hours ago",
      preview:
        "Let's discuss practical strategies that have helped improve communication and collaboration across multiple departments.",
    },
    {
      id: 2,
      discussionTitle: "Ideas for Employee Engagement Week",
      category: "Events",
      author: "Rahul Mehta",
      postedOn: "10 July 2026",
      replies: 17,
      views: 142,
      lastActivity: "5 hours ago",
      preview:
        "Share your suggestions for workshops, competitions, fun activities, and team-building sessions for the upcoming engagement week.",
    },
    {
      id: 3,
      discussionTitle: "Recommended Learning Resources for React Developers",
      category: "Technology",
      author: "Ananya Das",
      postedOn: "08 July 2026",
      replies: 31,
      views: 267,
      lastActivity: "Yesterday",
      preview:
        "Looking for quality books, tutorials, online courses, and project ideas to help frontend developers improve their React skills.",
    },
    {
      id: 4,
      discussionTitle: "Suggestions to Improve Hybrid Work Culture",
      category: "Workplace",
      author: "Arjun Kapoor",
      postedOn: "06 July 2026",
      replies: 21,
      views: 198,
      lastActivity: "2 days ago",
      preview:
        "What initiatives can strengthen communication, collaboration, productivity, and employee well-being in our hybrid workplace?",
    },
  ];

  return (
    <main className="community-forum">

      {/* Welcome Banner */}

      <section className="community-forum__welcome">

        <div className="community-forum__welcome-content">

          <span className="community-forum__tag">
            Employee Discussions
          </span>

          <h1 className="community-forum__title">
            Community Forum
          </h1>

          <p className="community-forum__description">
            Connect with colleagues, exchange ideas, ask questions, share
            knowledge, and participate in meaningful discussions across the
            organization.
          </p>

        </div>

        <div className="community-forum__summary">

          {stats.map(({ id, title, count }) => (

            <article
              key={id}
              className="community-forum__summary-card"
            >

              <h2 className="community-forum__summary-value">
                {count}
              </h2>

              <p className="community-forum__summary-label">
                {title}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* Recent Discussions */}

      <section className="community-forum__content">

        <h2 className="community-forum__section-title">
          Recent Discussions
        </h2>

        <div className="community-forum__list">

          {discussions.map(
            ({
              id,
              discussionTitle,
              category,
              author,
              postedOn,
              replies,
              views,
              lastActivity,
              preview,
            }) => (

              <article
                key={id}
                className="community-forum__card"
              >

                <header className="community-forum__card-header">

                  <div className="community-forum__badges">

                    <span className="community-forum__category">
                      {category}
                    </span>

                  </div>

                  <span className="community-forum__date">
                    📅 {postedOn}
                  </span>

                </header>

                <h3 className="community-forum__discussion-title">
                  {discussionTitle}
                </h3>

                <div className="community-forum__author-section">

                  <span className="community-forum__author-label">
                    Posted By
                  </span>

                  <span className="community-forum__author">
                    {author}
                  </span>

                </div>

                <p className="community-forum__preview">
                  {preview}
                </p>

                <footer className="community-forum__footer">

                  <div className="community-forum__stats">

                    <div className="community-forum__stat-box">

                      <span className="community-forum__stat-value">
                        {replies}
                      </span>

                      <span className="community-forum__stat-label">
                        Replies
                      </span>

                    </div>

                    <div className="community-forum__stat-box">

                      <span className="community-forum__stat-value">
                        {views}
                      </span>

                      <span className="community-forum__stat-label">
                        Views
                      </span>

                    </div>

                  </div>

                  <span className="community-forum__activity">
                    Last Active: {lastActivity}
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

export default CommunityForum;