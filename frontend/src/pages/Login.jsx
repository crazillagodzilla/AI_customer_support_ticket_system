import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Alert from "../components/Alert";
import { formatError } from "../utils/formatError";
import "../styles/form.css";
import "../styles/feedback.css";
import "../styles/login.css";
import "../styles/auth.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await api.post("/login/", {
        username,
        password,
      });

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);
      localStorage.setItem("role", response.data.user.role);
      localStorage.setItem("username", response.data.user.username);

      navigate("/dashboard");
    } catch (err) {
      setError(formatError(err, "Invalid username or password."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <aside className="login-brand">
        <div className="login-brand-content">
          <div className="login-logo">
            <div className="login-logo-icon">S</div>
            <span className="login-logo-text">SupportDesk</span>
          </div>
          <h2>Customer support, simplified.</h2>
          <p>
            Manage tickets, track priorities, and resolve issues faster — all in one place.
          </p>
          <div className="login-features">
            <div className="login-feature">
              <span className="login-feature-dot" />
              Real-time ticket tracking
            </div>
            <div className="login-feature">
              <span className="login-feature-dot" />
              Role-based dashboards
            </div>
            <div className="login-feature">
              <span className="login-feature-dot" />
              Team workload management
            </div>
          </div>
        </div>
      </aside>

      <div className="login-form-panel">
        <div className="login-form-card">
          <div className="login-mobile-logo">
            <div className="login-mobile-logo-icon">S</div>
            <span className="login-mobile-logo-text">SupportDesk</span>
          </div>

          <div className="form-container">
            <h1>Welcome back</h1>
            <p className="form-subtitle">Sign in to your account to continue</p>

            <Alert type="error" message={error} />

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <button
                type="submit"
                className={`form-button${submitting ? " is-loading" : ""}`}
                disabled={submitting}
              >
                Sign in
              </button>
            </form>

            <p className="auth-footer">
              Don&apos;t have an account?{" "}
              <Link to="/register" className="auth-footer-link">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
