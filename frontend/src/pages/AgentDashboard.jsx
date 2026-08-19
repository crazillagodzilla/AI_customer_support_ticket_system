import { useEffect, useState } from "react";
import api from "../api/axios";
import TicketCard from "../components/TicketCard";
import Layout from "../components/Layout";
import Alert from "../components/Alert";
import { formatError } from "../utils/formatError";

function AgentDashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const response = await api.get("/tickets/");

        setTickets(response.data);
      } catch (err) {
        setError(formatError(err, "Failed to load assigned tickets."));
      } finally {
        setLoading(false);
      }
    };

    loadTickets();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="dashboard-page">
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading assigned tickets...</p>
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
            <h1>Assigned Tickets</h1>
            <p>Tickets currently assigned to you</p>
          </div>
        </div>

        <Alert type="error" message={error} />

        {tickets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">✓</div>
            <h3>No assigned tickets</h3>
            <p>You don&apos;t have any tickets assigned to you at the moment.</p>
          </div>
        ) : (
          <div className="ticket-list">
            {tickets.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default AgentDashboard;
