import { Link } from "react-router-dom";
import "../styles/ticketCard.css";
import Badge from "./Badge";

function TicketCard({ ticket }) {
  return (
    <div className="ticket-card">
      <div className="ticket-card-header">
        <h2 className="ticket-title">{ticket.title}</h2>
        <span className="ticket-id">#{ticket.id}</span>
      </div>

      <div className="ticket-info">
        <div className="ticket-info-item">
          <span className="ticket-info-label">Category</span>
          <span className="ticket-info-value">{ticket.category}</span>
        </div>

        <div className="ticket-info-item">
          <span className="ticket-info-label">Priority</span>
          <span className="ticket-info-value">
            <Badge type="priority" value={ticket.priority} />
          </span>
        </div>

        <div className="ticket-info-item">
          <span className="ticket-info-label">Status</span>
          <span className="ticket-info-value">
            <Badge type="status" value={ticket.status} />
          </span>
        </div>
      </div>

      <div className="ticket-card-footer">
        <Link to={`/tickets/${ticket.id}`} className="ticket-button">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default TicketCard;
