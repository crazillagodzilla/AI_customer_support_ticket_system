import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import Layout from "../components/Layout";
import Alert from "../components/Alert";
import Badge from "../components/Badge";
import { formatError } from "../utils/formatError";
import "../styles/ticketDetail.css";

function TicketDetail() {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [status, setStatus] = useState("");
  const [statusAlert, setStatusAlert] = useState(null);
  const [messageFeedback, setMessageFeedback] = useState("");
  const [messageError, setMessageError] = useState("");
  const [sendingMessage, setSendingMessage] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const role = localStorage.getItem("role");

  const loadTicket = async () => {
    const response = await api.get(`/tickets/${id}/`);
    setTicket(response.data);
  };

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        await loadTicket();
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    setMessageError("");
    setMessageFeedback("");
    setSendingMessage(true);

    try {
      await api.post("/messages/", {
        ticket: id,
        message: newMessage,
      });

      setNewMessage("");
      await loadTicket();
      setMessageFeedback("Message sent.");
    } catch (err) {
      setMessageError(formatError(err, "Failed to send message."));
    } finally {
      setSendingMessage(false);
    }
  };

  const changeStatus = async () => {
    setStatusAlert(null);
    setUpdatingStatus(true);

    try {
      await api.post(`/tickets/${id}/change_status/`, {
        status,
      });

      await loadTicket();
      setStatusAlert({ type: "success", message: "Status updated successfully." });
    } catch (err) {
      setStatusAlert({ type: "error", message: formatError(err, "Failed to update status.") });
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="dashboard-page">
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading ticket details...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!ticket) {
    return (
      <Layout>
        <div className="dashboard-page">
          <div className="empty-state">
            <div className="empty-state-icon">!</div>
            <h3>Ticket not found</h3>
            <p>The ticket you&apos;re looking for doesn&apos;t exist or you don&apos;t have access.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="ticket-detail-page">
        <div className="ticket-detail-header">
          <h1>{ticket.title}</h1>
          <span className="ticket-detail-id">Ticket #{id}</span>
        </div>

        <div className="ticket-detail">
          <section className="ticket-section">
            <h2 className="ticket-section-title">Details</h2>

            <div className="ticket-info-grid">
              <div className="ticket-info-item">
                <span className="ticket-info-label">Status</span>
                <span className="ticket-info-value">
                  <Badge type="status" value={ticket.status} />
                </span>
              </div>

              <div className="ticket-info-item">
                <span className="ticket-info-label">Priority</span>
                <span className="ticket-info-value">
                  <Badge type="priority" value={ticket.priority} />
                </span>
              </div>

              <div className="ticket-info-item">
                <span className="ticket-info-label">Category</span>
                <span className="ticket-info-value">{ticket.category}</span>
              </div>
            </div>
          </section>

          <section className="ticket-section">
            <h2 className="ticket-section-title">Description</h2>
            <p className="ticket-description">{ticket.description}</p>
          </section>

          {(role === "ADMIN" || role === "AGENT") && (
            <section className="ticket-section">
              <h2 className="ticket-section-title">Update Status</h2>

              {statusAlert && (
                <Alert type={statusAlert.type} message={statusAlert.message} />
              )}

              <div className="ticket-status-form">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  disabled={updatingStatus}
                >
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="WAITING_FOR_CUSTOMER">WAITING FOR CUSTOMER</option>
                  <option value="RESOLVED">RESOLVED</option>
                  <option value="CLOSED">CLOSED</option>
                </select>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={changeStatus}
                  disabled={updatingStatus}
                >
                  {updatingStatus ? "Updating..." : "Update Status"}
                </button>
              </div>
            </section>
          )}

          <section className="ticket-section">
            <h2 className="ticket-section-title">Conversation</h2>

            <div className="conversation-list">
              {ticket.messages?.length === 0 ? (
                <p className="conversation-empty">No messages yet.</p>
              ) : (
                ticket.messages.map((message) => (
                  <div key={message.id} className="message-card">
                    <p>{message.message}</p>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="ticket-section">
            <h2 className="ticket-section-title">Reply</h2>

            <Alert type="error" message={messageError} />
            <Alert type="success" message={messageFeedback} />

            <div className="reply-form">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                disabled={sendingMessage}
              />

              <div className="reply-form-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={sendMessage}
                  disabled={sendingMessage}
                >
                  {sendingMessage ? "Sending..." : "Send Message"}
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}

export default TicketDetail;
