// Página de inicio de sesión
import { useState } from "react";

import PasswordInput from "../components/ui/PasswordInput";

import "../styles/pages/loginPage.css";

function LoginPage({ onLogin, setPage, users, showToast }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const userList = Array.isArray(users) ? users : [];

  // Valida los campos requeridos antes de intentar iniciar sesión.
  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "El correo es obligatorio.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Correo no válido.";
    }

    if (!form.password) {
      newErrors.password = "La contraseña es obligatoria.";
    }

    return newErrors;
  };

  // Actualiza un campo del formulario y limpia errores previos.
  const updateField = (key, value) => {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));

    setErrors({});
  };

  // Busca el usuario registrado y valida sus credenciales.
  const handleSubmit = () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    const user = userList.find(
      (registeredUser) =>
        registeredUser.email === form.email.trim() &&
        registeredUser.password === form.password
    );

    if (!user) {
      setErrors({
        general: "Correo o contraseña incorrectos.",
      });
      return;
    }

    onLogin(user);
    showToast?.(`Bienvenido, ${user.name || "usuario"}`, "success");
  };

  return (
    <div className="page-enter auth-page login-page">
      <button
        type="button"
        className="btn-back login-page__back"
        onClick={() => setPage("home")}
      >
        <span className="btn-back-icon">←</span>
        Volver
      </button>

      <div className="auth-card auth-card-login">
        <div className="auth-heading">
          <div className="auth-eyebrow">Bienvenido</div>

          <h2 className="auth-title">Iniciar Sesión</h2>

          <div className="auth-title-line" />
        </div>

        {errors.general && (
          <div className="login-page__general-error">
            {errors.general}
          </div>
        )}

        <div className="field">
          <label>Correo electrónico</label>

          <input
            type="email"
            placeholder="tu@correo.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
          />

          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <PasswordInput
          label="Contraseña"
          value={form.password}
          onChange={(value) => updateField("password", value)}
          error={errors.password}
          onEnter={handleSubmit}
        />

        <button
          type="button"
          className="btn-primary login-page__submit"
          onClick={handleSubmit}
        >
          Entrar
        </button>

        <div className="login-page__register">
          ¿No tienes cuenta?{" "}
          <button
            type="button"
            className="login-page__register-link"
            onClick={() => setPage("register")}
          >
            Regístrate
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;