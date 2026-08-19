import { Link, NavLink, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    isActive ? "navbar-link active" : "navbar-link";

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" className="navbar-logo">
          <span className="navbar-logo-icon">S</span>
          <span className="navbar-logo-text">SupportDesk</span>
        </Link>

        <input
          type="checkbox"
          id="navbar-toggle"
          className="navbar-toggle"
        />
        <label htmlFor="navbar-toggle" className="navbar-toggle-label" aria-label="Toggle navigation">
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
        </label>

        <div className="navbar-menu">
          <div className="navbar-links">
            <NavLink to="/dashboard" className={navLinkClass} end>
              Dashboard
            </NavLink>

            {role === "ADMIN" && (
              <>
                <NavLink to="/open-queue" className={navLinkClass}>
                  Open Queue
                </NavLink>

                <NavLink to="/workload" className={navLinkClass}>
                  Workload
                </NavLink>
              </>
            )}
          </div>

          <div className="navbar-user">
            <div className="navbar-user-info">
              <span className="navbar-avatar">
                {username ? username.charAt(0).toUpperCase() : "?"}
              </span>
              <div className="navbar-user-details">
                <span className="navbar-username">{username}</span>
                <span className="navbar-role">{role}</span>
              </div>
            </div>

            <button type="button" className="navbar-logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
