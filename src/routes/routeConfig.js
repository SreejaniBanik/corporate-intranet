import Dashboard from "../pages/Dashboard/Dashboard";
import LeadershipHub from "../pages/LeadershipHub/LeadershipHub";
import CompanyAnnouncements from "../pages/CompanyAnnouncements/CompanyAnnouncements";
import BusinessUpdates from "../pages/BusinessUpdates/BusinessUpdates";
import ProjectShowcase from "../pages/ProjectShowcase/ProjectShowcase";
import EmployeeRecognition from "../pages/EmployeeRecognition/EmployeeRecognition";
import Events from "../pages/Events/Events";
import CommunityForum from "../pages/CommunityForum/CommunityForum";
import KnowledgeHub from "../pages/KnowledgeHub/KnowledgeHub";
import MediaGallery from "../pages/MediaGallery/MediaGallery";
import EmployeeDirectory from "../pages/EmployeeDirectory/EmployeeDirectory";
import Leaderboard from "../pages/Leaderboard/Leaderboard";
import Profile from "../pages/Profile/Profile";
import Settings from "../pages/Settings/Settings";

const routeConfig = [
  { path: "/", element: <Dashboard /> },
  { path: "/leadership-hub", element: <LeadershipHub /> },
  { path: "/company-announcements", element: <CompanyAnnouncements /> },
  { path: "/business-updates", element: <BusinessUpdates /> },
  { path: "/project-showcase", element: <ProjectShowcase /> },
  { path: "/employee-recognition", element: <EmployeeRecognition /> },
  { path: "/events", element: <Events /> },
  { path: "/community-forum", element: <CommunityForum /> },
  { path: "/knowledge-hub", element: <KnowledgeHub /> },
  { path: "/media-gallery", element: <MediaGallery /> },
  { path: "/employee-directory", element: <EmployeeDirectory /> },
  { path: "/leaderboard", element: <Leaderboard /> },
  { path: "/profile", element: <Profile /> },
  { path: "/settings", element: <Settings /> },
];

export { routeConfig };