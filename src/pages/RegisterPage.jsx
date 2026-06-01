// Página de registro
import { useState } from "react";
import PasswordInput from "../components/ui/PasswordInput";
import "../styles/pages/registerPage.css";

export default function RegisterPage({ onRegister, setPage, users, showToast }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });

  const [errors, setErrors] = useState({});

  const userList = Array.isArray(users) ? users : [];

  // Valida los campos antes de crear la cuenta.
  const validate = () => {
    const e = {};
    const email = form.email.trim().toLowerCase();

    if (!form.name.trim()) {
      e.name = "El nombre es obligatorio.";
    }

    if (!email) {
      e.email = "El correo es obligatorio.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      e.email = "Correo no válido.";
    } else if (userList.find((u) => u.email?.toLowerCase() === email)) {
      e.email = "Este correo ya está registrado.";
    }

    if (!form.phone.trim()) {
      e.phone = "El teléfono es obligatorio.";
    } else if (!/^[67]\d{7}$/.test(form.phone)) {
      e.phone = "Ingresa un celular boliviano válido de 8 dígitos.";
    }

    if (!form.password) {
      e.password = "La contraseña es obligatoria.";
    } else if (form.password.length < 6) {
      e.password = "Mínimo 6 caracteres.";
    }

    if (!form.confirm) {
      e.confirm = "Debes confirmar la contraseña.";
    } else if (form.password !== form.confirm) {
      e.confirm = "Las contraseñas no coinciden.";
    }

    return e;
  };

  // Actualiza un campo y limpia errores previos del formulario.
  const updateField = (key, value) => {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));

    setErrors({});
  };

  // Crea el usuario simulado y lo envía al flujo principal.
  const handleSubmit = () => {
    const e = validate();

    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    const newUser = {
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: `+591 ${form.phone}`,
      password: form.password,
      role: "client",
      createdAt: new Date().toISOString(),
    };

    onRegister(newUser);
    showToast("Cuenta creada con éxito. Bienvenido.", "success");
  };

  // Campo estándar reutilizado dentro del formulario de registro.
  const normalField = (key, label, type = "text", placeholder = "") => (
    <div className="field">
      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => updateField(key, e.target.value)}
      />

      {errors[key] && <span className="error">{errors[key]}</span>}
    </div>
  );

  return (
    <div className="page-enter auth-page register-page">
      {/* Botón volver */}
      <button
        type="button"
        className="btn-back register-page__back"
        onClick={() => setPage("home")}
      >
        <span className="btn-back-icon">←</span>
        Volver
      </button>

      <div className="auth-card auth-card-register">
        {/* Encabezado */}
        <div className="auth-heading">
          <div className="auth-eyebrow">Únete a nosotros</div>

          <h2 className="auth-title">Crear Cuenta</h2>

          <div className="auth-title-line" />

          <p className="register-page__description">
            Regístrate para comprar vinos, guardar tus pedidos y revisar el
            estado de tus compras.
          </p>
        </div>

        {/* Nombre */}
        {normalField("name", "Nombre completo", "text", "Ana García")}

        {/* Correo */}
        {normalField("email", "Correo electrónico", "email", "tu@correo.com")}

        {/* Teléfono */}
        <div className="field">
          <label>Teléfono</label>

          <div className="register-page__phone">
            <span className="register-page__phone-prefix">+591</span>

            <input
              type="tel"
              inputMode="numeric"
              maxLength={8}
              placeholder="70000000"
              value={form.phone}
              className="register-page__phone-input"
              onChange={(e) => {
                const onlyNumbers = e.target.value
                  .replace(/\D/g, "")
                  .slice(0, 8);

                updateField("phone", onlyNumbers);
              }}
            />
          </div>

          {errors.phone && <span className="error">{errors.phone}</span>}

          {!errors.phone && (
            <span className="register-page__phone-help">
              Usaremos este número para el seguimiento del pedido.
            </span>
          )}
        </div>

        {/* Contraseña */}
        <PasswordInput
          label="Contraseña"
          value={form.password}
          onChange={(value) => updateField("password", value)}
          error={errors.password}
        />

        {/* Confirmar contraseña */}
        <PasswordInput
          label="Confirmar contraseña"
          value={form.confirm}
          onChange={(value) => updateField("confirm", value)}
          error={errors.confirm}
          onEnter={handleSubmit}
        />

        <button
          type="button"
          className="btn-primary register-page__submit"
          onClick={handleSubmit}
        >
          Crear cuenta
        </button>

        <div className="register-page__login">
          ¿Ya tienes cuenta?{" "}
          <button
            type="button"
            className="register-page__login-link"
            onClick={() => setPage("login")}
          >
            Inicia sesión
          </button>
        </div>
      </div>
    </div>
  );
}