// Modal de confirmación de edad
import logoCampos from "../../assets/vinos/Logo/logo_campos_de_solana_color.png";
import "../../styles/modals/ageVerificationModal.css";

export default function AgeVerificationModal({ open, onCancel, onConfirm }) {
  // No renderiza el componente mientras el modal esté cerrado.
  if (!open) return null;

  return (
    <div className="overlay">
      <div className="modal age-modal">
        {/* Marca */}
        <img
          src={logoCampos}
          alt="Campos de Solana"
          className="age-modal-logo"
        />

        {/* Encabezado */}
        <div className="age-modal-eyebrow">Confirmación requerida</div>

        <h2 className="age-modal-title">
          Venta exclusiva para mayores de edad
        </h2>

        <p className="age-modal-text">
          Al continuar, declaras tener la edad legal requerida en tu país para
          acceder y adquirir bebidas alcohólicas.
        </p>

        {/* Acciones */}
        <div className="age-modal-actions">
          <button type="button" className="btn-outline" onClick={onCancel}>
            No, volver
          </button>

          <button type="button" className="btn-primary" onClick={onConfirm}>
            Sí, continuar
          </button>
        </div>
      </div>
    </div>
  );
}