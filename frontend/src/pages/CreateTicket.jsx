import { useState } from "react";
import api from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Alert from "../components/Alert";
import { formatError } from "../utils/formatError";
import "../styles/form.css";
import "../styles/createTicket.css";

function CreateTicket() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await api.post("/tickets/", {
        title,
        description,
      });

      navigate("/dashboard");
    } catch (err) {
      setError(formatError(err, "Failed to create ticket."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="create-ticket-page">
        <div className="dashboard-header">
          <div className="dashboard-header-content">
            <h1>Create Ticket</h1>
            <p>Submit a new support request</p>
          </div>
        </div>

        <div className="create-ticket-card">
          <Alert type="error" message={error} />

          <form onSubmit={handleSubmit}>
            <div className="form-container">
              <div className="form-group">
                <label htmlFor="ticket-title">Title</label>
                <input
                  id="ticket-title"
                  type="text"
                  placeholder="Brief summary of your issue"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="ticket-description">Description</label>
                <textarea
                  id="ticket-description"
                  placeholder="Describe your issue in detail..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="create-ticket-actions">
                <Link to="/dashboard" className="btn btn-secondary">
                  Cancel
                </Link>
                <button
                  type="submit"
                  className={`form-button${submitting ? " is-loading" : ""}`}
                  disabled={submitting}
                >
                  Create Ticket
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default CreateTicket;
