// Notificación breve para informar acciones del usuario.
import "../../styles/ui/toast.css";

function Toast({ msg, type = "success" }) {
  const icon = type === "success" ? "✦" : "✕";

  return (
    <div className={`toast toast-${type}`}>
      <span className="toast__icon">{icon}</span>
      <span className="toast__message">{msg}</span>
    </div>
  );
}

export default Toast;