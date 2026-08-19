import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Alert from "../components/Alert";
import StatCard from "../components/StatCard";
import { formatError } from "../utils/formatError";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await api.get("/tickets/dashboard/");

        setStats(response.data);
      } catch (err) {
        setError(formatError(err, "Failed to load dashboard stats."));
      }
    };

    loadStats();
  }, []);

  if (!stats && !error) {
    return (
      <Layout>
        <div className="dashboard-page">
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading dashboard stats...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div className="dashboard-header-content">
            <h1>Admin Dashboard</h1>
            <p>Overview of ticket volume and team workload</p>
          </div>
        </div>

        <Alert type="error" message={error} />

        {stats && (
          <>
            <div className="dashboard-quick-actions">
              <Link to="/open-queue" className="btn btn-secondary">
                Open Queue
              </Link>
              <Link to="/workload" className="btn btn-secondary">
                View Workload
              </Link>
            </div>

            <div className="dashboard-section">
              <h2 className="dashboard-section-title">Ticket Overview</h2>
              <div className="stats-grid">
                <StatCard title="Open" value={stats.open} />
                <StatCard title="In Progress" value={stats.in_progress} />
                <StatCard title="Waiting" value={stats.waiting_for_customer} />
                <StatCard title="Resolved" value={stats.resolved} />
                <StatCard title="Closed" value={stats.closed} />
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

export default AdminDashboard;
