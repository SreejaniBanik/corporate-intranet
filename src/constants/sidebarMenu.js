import {
  FaAward,
  FaBook,
  FaBullhorn,
  FaCalendarAlt,
  FaChartLine,
  FaCog,
  FaComments,
  FaImages,
  FaProjectDiagram,
  FaTachometerAlt,
  FaTrophy,
  FaUser,
  FaUserTie,
  FaUsers,
} from "react-icons/fa";

const menuItems = [
  { id: "dashboard", title: "Dashboard", path: "/", icon: FaTachometerAlt },
  { id: "leadership", title: "Leadership Hub", path: "/leadership-hub", icon: FaUserTie },
  { id: "announcements", title: "Company Announcements", path: "/company-announcements", icon: FaBullhorn },
  { id: "business", title: "Business Updates", path: "/business-updates", icon: FaChartLine },
  { id: "projects", title: "Project Showcase", path: "/project-showcase", icon: FaProjectDiagram },
  { id: "recognition", title: "Employee Recognition", path: "/employee-recognition", icon: FaAward },
  { id: "events", title: "Events", path: "/events", icon: FaCalendarAlt },
  { id: "forum", title: "Community Forum", path: "/community-forum", icon: FaComments },
  { id: "knowledge", title: "Knowledge Hub", path: "/knowledge-hub", icon: FaBook },
  { id: "gallery", title: "Media Gallery", path: "/media-gallery", icon: FaImages },
  { id: "directory", title: "Employee Directory", path: "/employee-directory", icon: FaUsers },
  { id: "leaderboard", title: "Leaderboard", path: "/leaderboard", icon: FaTrophy },
  { id: "profile", title: "Profile", path: "/profile", icon: FaUser },
  { id: "settings", title: "Settings", path: "/settings", icon: FaCog },
];

export default menuItems;