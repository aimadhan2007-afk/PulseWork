
import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        

        <nav>
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active-link" : "nav-link")}>
            Home
          </NavLink>

          <NavLink to="/tasks" className={({ isActive }) => (isActive ? "active-link" : "nav-link")}>
            Tasks
          </NavLink>
        </nav>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
