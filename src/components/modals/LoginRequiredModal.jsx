import "../../styles/modals/loginRequiredModal.css";

// Modal para solicitar inicio de sesión antes de comprar
export default function LoginRequiredModal({
  open,
  onCancel,
  onLogin,
  onRegister,
}) {
  // No renderiza el componente mientras el modal esté cerrado.
  if (!open) return null;

  return (
    <div className="overlay">
      <div className="modal login-required-modal">
        {/* Ícono contextual del flujo de compra */}
        <div className="login-required-modal__icon">
          🛒
        </div>

        {/* Texto superior del modal */}
        <div className="login-required-modal__eyebrow">
          Acceso requerido
        </div>

        <h2 className="login-required-modal__title">
          Inicia sesión para continuar
        </h2>

        <p className="login-required-modal__description">
          Puedes revisar el catálogo libremente, pero para añadir vinos al
          carrito o realizar una compra necesitas iniciar sesión.
        </p>

        {/* Acciones disponibles para el usuario */}
        <div className="login-required-modal__actions">
          <button
            type="button"
            className="btn-outline login-required-modal__btn"
            onClick={onCancel}
          >
            Volver
          </button>

          <button
            type="button"
            className="btn-outline login-required-modal__btn"
            onClick={onRegister}
          >
            Registrarme
          </button>

          <button
            type="button"
            className="btn-primary login-required-modal__btn login-required-modal__btn-primary"
            onClick={onLogin}
          >
            Iniciar sesión
          </button>
        </div>
      </div>
    </div>
  );
}