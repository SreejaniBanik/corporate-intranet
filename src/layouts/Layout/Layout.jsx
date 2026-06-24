import Sidebar from "../../components/sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import "./Layout.css";

const Layout = () => {
  return (
    <div className="app-layout">
      <aside className="sidebar-section">
        <Sidebar />
      </aside>

      <section className="content-section">
        <header className="top-navbar">
          {/* Navbar will be added later */}
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </section>
    </div>
  );
};

export default Layout;