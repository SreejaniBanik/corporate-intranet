import { NavLink } from "react-router-dom";
import menuItems from "../../constants/sidebarMenu";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Corporate Intranet</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {menuItems.map(({ path, title, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <Icon />
                <span>{title}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;