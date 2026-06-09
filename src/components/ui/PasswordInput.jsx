// Campo reutilizable para captura de contraseñas.
import { useState } from "react";
import "../../styles/ui/passwordInput.css";

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function PasswordInput({
  label,
  value,
  onChange,
  error,
  placeholder = "••••••••",
  onEnter,
}) {
  const [visible, setVisible] = useState(false);

  // Alterna entre mostrar y ocultar la contraseña.
  const togglePassword = () => {
    setVisible((current) => !current);
  };

  return (
    <div className="field">
      <label>{label}</label>

      <div className="password-field">
        <input
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && onEnter) {
              onEnter();
            }
          }}
        />

        <button
          type="button"
          className="password-toggle"
          onClick={togglePassword}
          title={
            visible
              ? "Ocultar contraseña"
              : "Mostrar contraseña"
          }
          aria-label={
            visible
              ? "Ocultar contraseña"
              : "Mostrar contraseña"
          }
        >
          {/* Siempre se utiliza el mismo ícono */}
          <EyeIcon />
        </button>
      </div>

      {error && (
        <span className="error">
          {error}
        </span>
      )}
    </div>
  );
}