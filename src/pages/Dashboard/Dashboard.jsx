import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaEnvelope,
  FaCog,
  FaMoon,
  FaSearch
} from "react-icons/fa";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

const [search, setSearch] = useState("");
const headerStats = [
  {
    id: 1,
    title: "Employees Online",
    value: "186",
    icon: "🟢",
  },
  {
    id: 2,
    title: "Pending Tasks",
    value: "14",
    icon: "📋",
  },
  {
    id: 3,
    title: "Meetings Today",
    value: "6",
    icon: "📅",
  },
  {
    id: 4,
    title: "Open Tickets",
    value: "11",
    icon: "🎫",
  },
];
  const [today, setToday] = useState(new Date());

useEffect(() => {
  const timer = setInterval(() => {
    setToday(new Date());
  }, 1000);

  return () => clearInterval(timer);
}, []);

  let greeting = "";

  const hour = today.getHours();

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  const formattedDate = today.toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const formattedTime = today.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );
  const notifications = [
  {
    id: 1,
    title: "New Company Announcement",
    message: "Hybrid work policy has been updated.",
    time: "5 mins ago",
  },
  {
    id: 2,
    title: "Meeting Reminder",
    message: "Leadership meeting starts at 2:00 PM.",
    time: "20 mins ago",
  },
  {
    id: 3,
    title: "Security Alert",
    message: "Please complete security awareness training.",
    time: "1 hour ago",
  },
];
const messages = [
  {
    id: 1,
    sender: "Rahul Mehta",
    message: "Can you review the Q2 report?",
    time: "2 mins ago",
  },
  {
    id: 2,
    sender: "Human Resources",
    message: "Your leave request has been approved.",
    time: "25 mins ago",
  },
  {
    id: 3,
    sender: "IT Support",
    message: "System maintenance tonight at 11 PM.",
    time: "20 mins ago",
  },
  ];
  const stats = [
    {
      id: 1,
      value: "248",
      label: "Employees",
      icon: "👥",
      growth: "+12%",
    },
    {
      id: 2,
      value: "18",
      label: "Projects",
      icon: "📁",
      growth: "+5%",
    },
    {
      id: 3,
      value: "6",
      label: "Events",
      icon: "📅",
      growth: "+3%",
    },
    {
      id: 4,
      value: "12",
      label: "Announcements",
      icon: "📢",
      growth: "+8%",
    },
  ];

  const updates = [
    {
      id: 1,
      team: "Human Resources",
      details:
        "The employee wellness initiative has been expanded with additional learning and development programs.",
    },
    {
      id: 2,
      team: "Information Technology",
      details:
        "Infrastructure upgrades are progressing smoothly to improve system reliability and overall performance.",
    },
    {
      id: 3,
      team: "Marketing",
      details:
        "The latest marketing campaign has received strong engagement across multiple digital channels.",
    },
  ];

  const recognitions = [
    {
      id: 1,
      employee: "Priya Sharma",
      achievement: "Employee of the Month",
    },
    {
      id: 2,
      employee: "Rahul Mehta",
      achievement: "Innovation Award",
    },
    {
      id: 3,
      employee: "Ananya Das",
      achievement: "Team Collaboration Award",
    },
  ];
    const events = [
    {
      id: 1,
      title: "Annual Town Hall",
      schedule: "15 July 2026",
    },
    {
      id: 2,
      title: "Leadership Workshop",
      schedule: "20 July 2026",
    },
    {
      id: 3,
      title: "Team Building Activity",
      schedule: "28 July 2026",
    },
  ];

  const quickLinks = [
    {
      id: 1,
      icon: "👥",
      title: "Employee Directory",
    },
    {
      id: 2,
      icon: "📚",
      title: "Knowledge Hub",
    },
    {
      id: 3,
      icon: "📄",
      title: "Company Policies",
    },
    {
      id: 4,
      icon: "🛠️",
      title: "IT Support",
    },
  ];

  const activities = [
    {
      id: 1,
      message: "Priya Sharma uploaded the Q2 Sales Report.",
    },
    {
      id: 2,
      message:
        "Rahul Mehta completed the Security Awareness Training.",
    },
    {
      id: 3,
      message:
        "Marketing team published the July Campaign Update.",
    },
    {
      id: 4,
      message:
        "Leadership Workshop registration closed.",
    },
  ];

  return (
    <main
  className={`dashboard ${
    darkMode ? "dashboard--dark" : ""
  }`}
>
      <section className="dashboard__topbar">

  <div className="dashboard__search">

    <FaSearch className="dashboard__search-icon" />

    <input
  type="text"
  placeholder="Search employees, announcements, projects..."
  className="dashboard__search-input"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {

      if (search.toLowerCase().includes("employee")) {
        navigate("/employee-directory");
      }

      else if (search.toLowerCase().includes("announcement")) {
        navigate("/company-announcements");
      }

      else if (search.toLowerCase().includes("project")) {
        navigate("/project-showcase");
      }

      else if (search.toLowerCase().includes("knowledge")) {
        navigate("/knowledge-hub");
      }

      else if (search.toLowerCase().includes("profile")) {
        navigate("/profile");
      }

      else if (search.toLowerCase().includes("setting")) {
        navigate("/settings");
      }

      else {
        alert("No matching page found.");
      }

    }
  }}
/>

  </div>

  <div className="dashboard__topbar-actions">

    <div className="dashboard__notification-wrapper">

  <button
    type="button"
    className="dashboard__icon-btn"
    onClick={() =>
      setShowNotifications(!showNotifications)
    }
  >
    <FaBell />

    <span className="dashboard__notification-badge">
      {notifications.length}
    </span>
  </button>

  {showNotifications && (

    <div className="dashboard__notifications">

      <h4 className="dashboard__notifications-title">
        Notifications
      </h4>

      {notifications.map((item) => (

        <div
          key={item.id}
          className="dashboard__notification-item"
        >
          <h5>{item.title}</h5>

          <p>{item.message}</p>

          <span>{item.time}</span>
        </div>

      ))}

    </div>

  )}

</div>
{showNotifications && (

  <div className="dashboard__notifications">

    <h4 className="dashboard__notifications-title">
      Notifications
    </h4>

    {notifications.map((item) => (

      <div
        key={item.id}
        className="dashboard__notification-item"
      >
        <h5>{item.title}</h5>

        <p>{item.message}</p>

        <span>{item.time}</span>

      </div>

    ))}

  </div>

)}

   <div className="dashboard__message-wrapper">

  <button
    type="button"
    className="dashboard__icon-btn"
    onClick={() =>
      setShowMessages(!showMessages)
    }
  >
    <FaEnvelope />
  </button>

  {showMessages && (

    <div className="dashboard__messages">

      <h4 className="dashboard__messages-title">
        Messages
      </h4>

      {messages.map((item) => (

        <div
          key={item.id}
          className="dashboard__message-item"
        >

          <h5>
            {item.sender}
          </h5>

          <p>
            {item.message}
          </p>

          <span>
            {item.time}
          </span>

        </div>

      ))}

    </div>

  )}

</div>

    <button
  type="button"
  className="dashboard__icon-btn"
  onClick={() => setDarkMode(!darkMode)}
>
  <FaMoon />
</button>

    <button
  type="button"
  className="dashboard__icon-btn"
  onClick={() => navigate("/settings")}
>
  <FaCog />
</button>

    <div className="dashboard__profile-mini">

      <img
        src="/employees/priya.jpg"
        alt="Employee"
        className="dashboard__profile-image"
      />

      <div>

        <h4 className="dashboard__profile-name">
          Priya Sharma
        </h4>

        <p className="dashboard__profile-role">
          Senior Software Engineer
        </p>

      </div>

    </div>

  </div>

</section>
<section className="dashboard__header-stats">

  {headerStats.map((item) => (

    <article
      key={item.id}
      className="dashboard__header-card"
    >

      <div className="dashboard__header-icon">
        {item.icon}
      </div>

      <div>

        <h3 className="dashboard__header-value">
          {item.value}
        </h3>

        <p className="dashboard__header-label">
          {item.title}
        </p>

      </div>

    </article>

  ))}

</section>

      {/* Hero Section */}

      <section className="dashboard__hero">

        <div className="dashboard__hero-left">

          <span className="dashboard__badge">
            Corporate Workspace
          </span>

          <h1 className="dashboard__greeting">
  {greeting}! 👋
</h1>

          <p className="dashboard__welcome-message">
            Stay connected with company updates,
            business initiatives, employee achievements,
            and upcoming events from one centralized
            workspace.
          </p>

        </div>

        <div className="dashboard__hero-right">

          <div className="dashboard__hero-card">

            <span className="dashboard__hero-label">
              Today
            </span>

            <h3>{formattedDate}</h3>

            <p>{formattedTime}</p>

          </div>

          <div className="dashboard__hero-card">

            <span className="dashboard__hero-label">
              Productivity
            </span>

            <h3>94%</h3>

            <p>Excellent Performance</p>

          </div>

        </div>

      </section>

      <section className="dashboard__content">

        {/* Overview */}

        <section className="dashboard__section dashboard__section--full">

          <div className="dashboard__section-header">

            <h2 className="dashboard__section-title">
              Overview at a Glance
            </h2>

            <p className="dashboard__section-subtitle">
              Real-time company statistics
            </p>

          </div>

          <div className="dashboard__stats-grid">

            {stats.map((item) => (

              <article
                key={item.id}
                className="dashboard__stat-card"
              >

                <div className="dashboard__stat-icon">
                  {item.icon}
                </div>

                <h3 className="dashboard__stat-value">
                  {item.value}
                </h3>

                <p className="dashboard__stat-label">
                  {item.label}
                </p>

                <span className="dashboard__stat-growth">
                  ↑ {item.growth} this week
                </span>

              </article>

            ))}

          </div>

        </section>
                {/* Row 1 */}

        <section className="dashboard__section">

          <h2 className="dashboard__section-title">
            Company Announcements
          </h2>

          <div className="dashboard__announcements">

            <article className="dashboard__announcement-card">

              <h3 className="dashboard__announcement-title">
                Hybrid Work Policy
              </h3>

              <p className="dashboard__announcement-description">
                Effective from next Monday with flexible office attendance.
              </p>

            </article>

            <article className="dashboard__announcement-card">

              <h3 className="dashboard__announcement-title">
                Annual Tech Summit
              </h3>

              <p className="dashboard__announcement-description">
                Registrations are now open for all employees.
              </p>

            </article>

            <article className="dashboard__announcement-card">

              <h3 className="dashboard__announcement-title">
                Security Awareness Training
              </h3>

              <p className="dashboard__announcement-description">
                Complete the mandatory training before month end.
              </p>

            </article>

          </div>

        </section>

        <section className="dashboard__section">

          <h2 className="dashboard__section-title">
            Upcoming Events
          </h2>

          <div className="dashboard__events-list">

            {events.map((event) => (

              <article
                key={event.id}
                className="dashboard__event-card"
              >

                <h3 className="dashboard__event-name">
                  {event.title}
                </h3>

                <p className="dashboard__event-date">
                  {event.schedule}
                </p>

              </article>

            ))}

          </div>

        </section>

        {/* Row 2 */}

        <section className="dashboard__section">

          <h2 className="dashboard__section-title">
            Business Updates
          </h2>

          <div className="dashboard__business-updates">

            {updates.map((item) => (

              <article
                key={item.id}
                className="dashboard__business-card"
              >

                <h3 className="dashboard__business-department">
                  {item.team}
                </h3>

                <p className="dashboard__business-summary">
                  {item.details}
                </p>

              </article>

            ))}

          </div>

        </section>

        <section className="dashboard__section">

          <h2 className="dashboard__section-title">
            Employee Recognition
          </h2>

          <div className="dashboard__recognition-list">

            {recognitions.map((employee) => (

              <article
                key={employee.id}
                className="dashboard__recognition-card"
              >

                <h3 className="dashboard__recognition-name">
                  {employee.employee}
                </h3>

                <p className="dashboard__recognition-title">
                  {employee.achievement}
                </p>

              </article>

            ))}

          </div>

        </section>
                {/* Row 3 */}

        <section className="dashboard__section">

          <h2 className="dashboard__section-title">
            Quick Actions
          </h2>

          <div className="dashboard__actions-grid">

            {quickLinks.map((item) => (

              <article
                key={item.id}
                className="dashboard__quick-card"
              >

                <div className="dashboard__quick-icon">
                  {item.icon}
                </div>

                <p className="dashboard__quick-title">
                  {item.title}
                </p>

              </article>

            ))}

          </div>

        </section>

        <section className="dashboard__section">

          <h2 className="dashboard__section-title">
            Recent Activity
          </h2>

          <div className="dashboard__activity-feed">

            {activities.map((activity) => (

              <article
                key={activity.id}
                className="dashboard__activity-item"
              >

                <div className="dashboard__activity-dot"></div>

                <p className="dashboard__activity-text">
                  {activity.message}
                </p>

              </article>

            ))}

          </div>

        </section>

      </section>

    </main>
  );
}

export default Dashboard;