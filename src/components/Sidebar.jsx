import "./Sidebar.css";

function Sidebar({ currentPath }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-badge">Z</div>
        <div>
          <h2>ZOYA'S</h2>
          <p>SMART STUDENT</p>
        </div>
      </div>

      <nav>
        <a href="/" className={currentPath === "/" ? "active" : ""}>Dashboard</a>
        <a href="/tasks" className={currentPath === "/tasks" ? "active" : ""}>My Tasks</a>
        <a href="/settings" className={currentPath === "/settings" ? "active" : ""}>Settings</a>
        <a href="/calendar" className={currentPath === "/calendar" ? "active" : ""}>Calendar</a>
      </nav>

      <div className="sidebar-footer">
        Plan smarter. Study better.
      </div>
    </aside>
  );
}

export default Sidebar;
