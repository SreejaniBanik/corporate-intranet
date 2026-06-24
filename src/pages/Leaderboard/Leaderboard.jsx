import "./Leaderboard.css";

function Leaderboard() {

  const stats = [
    {
      id: 1,
      title: "Top Performers",
      count: "25",
    },
    {
      id: 2,
      title: "Departments Ranked",
      count: "18",
    },
  ];

  const leaderboardData = [
    {
      id: 1,
      rank: 1,
      name: "Priya Sharma",
      designation: "Senior Software Engineer",
      department: "Technology",
      image: "/employees/priya.jpg",
      performanceScore: 98,
      completedProjects: 18,
      recognitionPoints: 1540,
      achievement: "Gold Performer",
    },
    {
      id: 2,
      rank: 2,
      name: "Rahul Mehta",
      designation: "Cyber Security Analyst",
      department: "Information Security",
      image: "/employees/rahul.jpg",
      performanceScore: 96,
      completedProjects: 16,
      recognitionPoints: 1465,
      achievement: "Innovation Champion",
    },
    {
      id: 3,
      rank: 3,
      name: "Ananya Das",
      designation: "HR Business Partner",
      department: "Human Resources",
      image: "/employees/ananya.jpg",
      performanceScore: 94,
      completedProjects: 14,
      recognitionPoints: 1388,
      achievement: "Star Employee",
    },
    {
      id: 4,
      rank: 4,
      name: "Arjun Kapoor",
      designation: "Marketing Manager",
      department: "Marketing",
      image: "/employees/arjun.jpg",
      performanceScore: 92,
      completedProjects: 13,
      recognitionPoints: 1296,
      achievement: "Team Leader",
    },
  ];

  const getRankClass = (rank) => {
    switch (rank) {
      case 1:
        return "leaderboard__card--gold";
      case 2:
        return "leaderboard__card--silver";
      case 3:
        return "leaderboard__card--bronze";
      default:
        return "";
    }
  };

  return (
    <main className="leaderboard">

      {/* Welcome Banner */}

      <section className="leaderboard__welcome">

        <div className="leaderboard__welcome-content">

          <span className="leaderboard__tag">
            Performance Rankings
          </span>

          <h1 className="leaderboard__title">
            Leaderboard
          </h1>

          <p className="leaderboard__description">
            Celebrate top-performing employees across the organization based on
            performance, project delivery, collaboration, innovation and
            recognition achievements.
          </p>

        </div>

        <div className="leaderboard__summary">

          {stats.map(({ id, title, count }) => (

            <article
              key={id}
              className="leaderboard__summary-card"
            >

              <h2 className="leaderboard__summary-value">
                {count}
              </h2>

              <p className="leaderboard__summary-label">
                {title}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* Performance Leaderboard */}

      <section className="leaderboard__content">

        <h2 className="leaderboard__section-title">
          Performance Leaderboard
        </h2>

        <div className="leaderboard__list">

          {leaderboardData.map(
            ({
              id,
              rank,
              name,
              designation,
              department,
              image,
              performanceScore,
              completedProjects,
              recognitionPoints,
              achievement,
            }) => (

              <article
                key={id}
                className={`leaderboard__card ${getRankClass(rank)}`}
              >

                <div className="leaderboard__rank">
                  #{rank}
                </div>

                <header className="leaderboard__card-header">

                  <div className="leaderboard__profile">

                    <img
                      src={image}
                      alt={name}
                      className="leaderboard__avatar"
                    />

                    <div className="leaderboard__profile-info">

                      <h3 className="leaderboard__name">
                        {name}
                      </h3>

                      <p className="leaderboard__designation">
                        {designation}
                      </p>

                    </div>

                  </div>

                  <div className="leaderboard__badges">

                    <span className="leaderboard__department">
                      {department}
                    </span>

                    <span className="leaderboard__achievement">
                      {achievement}
                    </span>

                  </div>

                </header>

                <section className="leaderboard__metrics">

                  <div className="leaderboard__score">

                    <span className="leaderboard__score-label">
                      Performance Score
                    </span>

                    <span className="leaderboard__score-value">
                      {performanceScore}
                    </span>

                  </div>

                  <div className="leaderboard__stats">

                    <p className="leaderboard__stat">
                      <strong>Completed Projects</strong>
                      <span>{completedProjects}</span>
                    </p>

                    <p className="leaderboard__stat">
                      <strong>Recognition Points</strong>
                      <span>{recognitionPoints}</span>
                    </p>

                  </div>

                </section>

                <footer className="leaderboard__footer">

                  <div className="leaderboard__info-box">

                    <span className="leaderboard__info-label">
                      Performance Score
                    </span>

                    <span className="leaderboard__info-value">
                      {performanceScore}
                    </span>

                  </div>

                  <div className="leaderboard__info-box">

                    <span className="leaderboard__info-label">
                      Projects Completed
                    </span>

                    <span className="leaderboard__info-value">
                      {completedProjects}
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

export default Leaderboard;