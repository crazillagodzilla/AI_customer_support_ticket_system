import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/axios";

import Layout from "../components/Layout";
import Alert from "../components/Alert";
import TicketCard from "../components/TicketCard";
import FilterBar from "../components/FilterBar";
import { formatError } from "../utils/formatError";

function UserDashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [category, setCategory] = useState("");

  const loadTickets = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (search) params.search = search;
      if (status) params.status = status;
      if (priority) params.priority = priority;
      if (category) params.category = category;

      const response = await api.get("/tickets/", {
        params,
      });

      setTickets(response.data);
    } catch (err) {
      setError(formatError(err, "Failed to load tickets."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="dashboard-page">
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading your tickets...</p>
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
            <h1>My Tickets</h1>
            <p>View and manage your support requests</p>
          </div>
          <div className="dashboard-actions">
            <Link to="/create-ticket" className="btn btn-primary">
              Create Ticket
            </Link>
          </div>
        </div>

        <Alert type="error" message={error} />

        <FilterBar
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
          priority={priority}
          setPriority={setPriority}
          category={category}
          setCategory={setCategory}
          onSearch={loadTickets}
        />

        {tickets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <h3>No tickets found</h3>
            <p>
              You don&apos;t have any tickets yet, or none match your current filters.
            </p>
            <Link to="/create-ticket" className="btn btn-primary">
              Create Ticket
            </Link>
          </div>
        ) : (
          <div className="ticket-list">
            {tickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default UserDashboard;
