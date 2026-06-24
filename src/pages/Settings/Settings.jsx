import { useState } from "react";
import "./Settings.css";

function Settings() {

  const stats = [
    {
      id: 1,
      title: "Account Status",
      count: "Active",
    },
    {
      id: 2,
      title: "Security Level",
      count: "High",
    },
  ];

  const [settings, setSettings] = useState({
    profileVisibility: true,
    emailNotifications: true,
    pushNotifications: false,
    weeklySummary: true,
    twoFactor: true,
    darkMode: false,

    displayName: "Priya Sharma",
    theme: "Blue",
    fontSize: "Medium",

    language: "English",
    timezone: "Asia/Kolkata",
    dateFormat: "DD/MM/YYYY",

    connectedDevices: "2 Devices",
    subscription: "Premium",
  });

  const settingsSections = [
    {
      id: 1,
      title: "Profile Settings",
      description:
        "Manage your personal profile information and account preferences.",
      items: [
        {
          label: "Profile Visibility",
          type: "toggle",
          name: "profileVisibility",
        },
        {
          label: "Display Name",
          type: "dropdown",
          name: "displayName",
          options: [
            "Priya Sharma",
            "P. Sharma",
            "Priya S.",
          ],
        },
        {
          label: "Profile Picture",
          type: "button",
          action: "Update",
        },
      ],
    },

    {
      id: 2,
      title: "Notification Preferences",
      description:
        "Control how you receive updates and notifications.",
      items: [
        {
          label: "Email Notifications",
          type: "toggle",
          name: "emailNotifications",
        },
        {
          label: "Push Notifications",
          type: "toggle",
          name: "pushNotifications",
        },
        {
          label: "Weekly Summary",
          type: "toggle",
          name: "weeklySummary",
        },
      ],
    },

    {
      id: 3,
      title: "Privacy & Security",
      description:
        "Protect your account using security preferences.",
      items: [
        {
          label: "Two-Factor Authentication",
          type: "toggle",
          name: "twoFactor",
        },
        {
          label: "Password",
          type: "button",
          action: "Change",
        },
        {
          label: "Connected Devices",
          type: "dropdown",
          name: "connectedDevices",
          options: [
            "1 Device",
            "2 Devices",
            "3 Devices",
          ],
        },
      ],
    },

    {
      id: 4,
      title: "Appearance",
      description:
        "Customize your workspace appearance.",
      items: [
        {
          label: "Dark Mode",
          type: "toggle",
          name: "darkMode",
        },
        {
          label: "Theme",
          type: "dropdown",
          name: "theme",
          options: [
            "Blue",
            "Light",
            "Dark",
          ],
        },
        {
          label: "Font Size",
          type: "dropdown",
          name: "fontSize",
          options: [
            "Small",
            "Medium",
            "Large",
          ],
        },
      ],
    },

    {
      id: 5,
      title: "Language & Region",
      description:
        "Configure language and regional settings.",
      items: [
        {
          label: "Language",
          type: "dropdown",
          name: "language",
          options: [
            "English",
            "Hindi",
            "Bengali",
          ],
        },
        {
          label: "Time Zone",
          type: "dropdown",
          name: "timezone",
          options: [
            "Asia/Kolkata",
            "UTC",
            "GMT",
          ],
        },
        {
          label: "Date Format",
          type: "dropdown",
          name: "dateFormat",
          options: [
            "DD/MM/YYYY",
            "MM/DD/YYYY",
            "YYYY-MM-DD",
          ],
        },
      ],
    },

    {
      id: 6,
      title: "Account Information",
      description:
        "Review your account information and security status.",
      items: [
        {
          label: "Account Status",
          type: "button",
          action: "Active",
        },
        {
          label: "Subscription",
          type: "dropdown",
          name: "subscription",
          options: [
            "Free",
            "Premium",
            "Enterprise",
          ],
        },
        {
          label: "Security Check",
          type: "button",
          action: "Verified",
        },
      ],
    },
  ];
  const renderControl = ({
  type,
  action,
  name,
  options,
}) => {

  switch (type) {

    case "toggle":
  return (
    <button
      type="button"
      className={`settings__toggle ${
        settings[name] ? "settings__toggle--active" : ""
      }`}
      onClick={() =>
        setSettings((prev) => ({
          ...prev,
          [name]: !prev[name],
        }))
      }
    >
      {settings[name] ? "ON" : "OFF"}
    </button>
  );

    case "dropdown":
      return (

        <select
          className="settings__select"
          value={settings[name]}
          onChange={(e) =>
            setSettings((prev) => ({
              ...prev,
              [name]: e.target.value,
            }))
          }
        >

          {options.map((option) => (

            <option
              key={option}
              value={option}
            >
              {option}
            </option>

          ))}

        </select>

      );

    case "button":
      return (

        <button
          type="button"
          className="settings__button"
          onClick={() => {

            switch (action) {

              case "Update":
                alert("Update Profile Picture clicked.");
                break;

              case "Change":
                alert("Change Password clicked.");
                break;

              case "Verified":
                alert("Security verification successful.");
                break;

              case "Active":
                alert("Your account is Active.");
                break;

              default:
                alert(action);

            }

          }}
        >
          {action}
        </button>

      );

    default:
      return null;

  }

};
  return (
    <main className="settings">

      {/* Welcome Banner */}

      <section className="settings__welcome">

        <div className="settings__welcome-content">

          <span className="settings__tag">
            System Preferences
          </span>

          <h1 className="settings__title">
            Settings
          </h1>

          <p className="settings__description">
            Manage your account preferences, security, notifications,
            appearance, and application settings from one centralized
            location.
          </p>

        </div>

        <div className="settings__summary">

          {stats.map((stat) => (

            <article
              key={stat.id}
              className="settings__summary-card"
            >

              <h2 className="settings__summary-value">
                {stat.count}
              </h2>

              <p className="settings__summary-label">
                {stat.title}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* Settings Content */}

      <section className="settings__content">

        <h2 className="settings__section-title">
          Account Settings
        </h2>

        <div className="settings__grid">

          {settingsSections.map((section) => (

            <article
              key={section.id}
              className="settings__card"
            >

              <header className="settings__card-header">

                <h3 className="settings__card-title">
                  {section.title}
                </h3>

                <p className="settings__card-description">
                  {section.description}
                </p>

              </header>

              <div className="settings__list">

                {section.items.map((item) => (

                  <div
                    key={item.label}
                    className="settings__item"
                  >

                    <span className="settings__label">
                      {item.label}
                    </span>

                    <div className="settings__control">
                      {renderControl(item)}
                    </div>

                  </div>

                ))}

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>
  );
}

export default Settings;