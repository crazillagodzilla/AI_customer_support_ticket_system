import "../styles/feedback.css";

function Alert({ type = "error", message }) {
  if (!message) {
    return null;
  }

  const icons = {
    error: "!",
    success: "✓",
    info: "i",
  };

  return (
    <div className={`alert alert-${type}`} role="alert">
      <span className="alert-icon">{icons[type] || "!"}</span>
      <span className="alert-message">{message}</span>
    </div>
  );
}

export default Alert;
