import { useEffect, useState } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";
import Alert from "../components/Alert";
import { formatError } from "../utils/formatError";
import "../styles/workload.css";

function Workload() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadWorkload = async () => {
      try {
        const response = await api.get("/tickets/workload/");

        setAgents(response.data);
      } catch (err) {
        setError(formatError(err, "Failed to load agent workload."));
      } finally {
        setLoading(false);
      }
    };

    loadWorkload();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="dashboard-page">
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading agent workload...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="workload-page">
        <div className="dashboard-header">
          <div className="dashboard-header-content">
            <h1>Agent Workload</h1>
            <p>Current ticket assignments across your team</p>
          </div>
        </div>

        <Alert type="error" message={error} />

        {agents.length === 0 && !error ? (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <h3>No agents found</h3>
            <p>There are no agents with assigned tickets to display.</p>
          </div>
        ) : (
          <div className="workload-grid">
            {agents.map((agent) => (
              <div key={agent.id} className="workload-card">
                <div className="workload-card-header">
                  <span className="workload-avatar">
                    {agent.username ? agent.username.charAt(0).toUpperCase() : "?"}
                  </span>
                  <span className="workload-agent-name">{agent.username}</span>
                </div>

                <div className="workload-stat">
                  <span className="workload-stat-label">Assigned Tickets</span>
                  <span className="workload-stat-value">{agent.assigned_count}</span>
                  <span className="workload-stat-unit">active tickets</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Workload;
