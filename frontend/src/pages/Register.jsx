import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Alert from "../components/Alert";
import { formatError } from "../utils/formatError";
import "../styles/form.css";
import "../styles/feedback.css";
import "../styles/login.css";
import "../styles/auth.css";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setPasswordError("");

    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      await api.post("/register/", {
        username,
        email,
        password,
        role: "USER",
      });

      navigate("/");
    } catch (err) {
      setError(formatError(err, "Registration failed. Please try again."));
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
          <h2>Get started in minutes.</h2>
          <p>
            Create your account and start submitting support tickets right away.
          </p>
          <div className="login-features">
            <div className="login-feature">
              <span className="login-feature-dot" />
              Track tickets in real time
            </div>
            <div className="login-feature">
              <span className="login-feature-dot" />
              Secure account access
            </div>
            <div className="login-feature">
              <span className="login-feature-dot" />
              Fast support response
            </div>
          </div>
        </div>
      </aside>

      <div className="login-form-panel auth-form-panel--register">
        <div className="login-form-card auth-form-card--register">
          <div className="login-mobile-logo">
            <div className="login-mobile-logo-icon">S</div>
            <span className="login-mobile-logo-text">SupportDesk</span>
          </div>

          <div className="form-container">
            <h1>Create your account</h1>
            <p className="form-subtitle">Sign up to submit and track support tickets</p>

            <Alert type="error" message={error} />

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="register-username">Username</label>
                <input
                  id="register-username"
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="register-email">Email</label>
                <input
                  id="register-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="register-password">Password</label>
                <input
                  id="register-password"
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="register-confirm-password">Confirm Password</label>
                <input
                  id="register-confirm-password"
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={submitting}
                  className={passwordError ? "field-error" : ""}
                />
                {passwordError && (
                  <span className="form-field-error">{passwordError}</span>
                )}
              </div>

              <button
                type="submit"
                className={`form-button${submitting ? " is-loading" : ""}`}
                disabled={submitting}
              >
                Create account
              </button>
            </form>

            <p className="auth-footer">
              Already have an account?{" "}
              <Link to="/" className="auth-footer-link">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
