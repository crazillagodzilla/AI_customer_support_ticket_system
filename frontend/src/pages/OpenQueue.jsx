import { useEffect, useState } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";
import Alert from "../components/Alert";
import Badge from "../components/Badge";
import { formatError } from "../utils/formatError";
import "../styles/openQueue.css";

function OpenQueue() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [agents, setAgents] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [assigningId, setAssigningId] = useState(null);

  const loadTickets = async () => {
    const response = await api.get("/tickets/open_queue/");
    setTickets(response.data);
  };

  useEffect(() => {
    const init = async () => {
      try {
        await loadTickets();
      } catch (err) {
        setError(formatError(err, "Failed to load open queue."));
      } finally {
        setLoading(false);
      }

      try {
        const response = await api.get("/users/");
        const agentUsers = response.data.filter(
          (user) => user.role === "AGENT",
        );
        setAgents(agentUsers);
      } catch (err) {
        console.log(err);
      }
    };

    init();
  }, []);

  const assignTicket = async (ticketId) => {
    const agentId = document.getElementById(`agent-${ticketId}`).value;

    if (!agentId) {
      return;
    }

    setFeedback("");
    setError("");
    setAssigningId(ticketId);

    try {
      await api.post(`/tickets/${ticketId}/assign/`, {
        agent_id: agentId,
      });

      await loadTickets();
      setFeedback("Ticket assigned successfully.");
    } catch (err) {
      setError(formatError(err, "Failed to assign ticket."));
    } finally {
      setAssigningId(null);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="dashboard-page">
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading open queue...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="queue-page">
        <div className="dashboard-header">
          <div className="dashboard-header-content">
            <h1>Open Queue</h1>
            <p>Unassigned tickets waiting for an agent</p>
          </div>
        </div>

        <Alert type="success" message={feedback} />
        <Alert type="error" message={error} />

        {tickets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">✓</div>
            <h3>Queue is empty</h3>
            <p>There are no unassigned tickets at the moment.</p>
          </div>
        ) : (
          <div className="queue-list">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="queue-card">
                <div className="queue-card-header">
                  <h3 className="queue-card-title">{ticket.title}</h3>
                  <span className="queue-card-id">#{ticket.id}</span>
                </div>

                <div className="queue-card-meta">
                  <div className="queue-card-meta-item">
                    <span className="queue-card-meta-label">Category</span>
                    <span className="queue-card-meta-value">{ticket.category}</span>
                  </div>

                  <div className="queue-card-meta-item">
                    <span className="queue-card-meta-label">Priority</span>
                    <span className="queue-card-meta-value">
                      <Badge type="priority" value={ticket.priority} />
                    </span>
                  </div>
                </div>

                <div className="queue-assign-form">
                  <div className="queue-assign-field">
                    <label className="queue-assign-label" htmlFor={`agent-${ticket.id}`}>
                      Assign to
                    </label>
                    <select id={`agent-${ticket.id}`} disabled={assigningId === ticket.id}>
                      <option value="">Select Agent</option>

                      {agents.map((agent) => (
                        <option key={agent.id} value={agent.id}>
                          {agent.username}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => assignTicket(ticket.id)}
                    disabled={assigningId === ticket.id}
                  >
                    {assigningId === ticket.id ? "Assigning..." : "Assign"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default OpenQueue;
