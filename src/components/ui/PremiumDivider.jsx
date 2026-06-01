// Separador visual reutilizable entre secciones premium.
import logoSol from "../../assets/vinos/Logo/logo_sol.png";
import "../../styles/ui/premiumDivider.css";

function PremiumDivider() {
  return (
    <div className="divider-premium">
      {/* Partículas decorativas animadas */}
      <div className="divider-premium__particles" />

      {/* Símbolo central de la marca */}
      <div className="divider-premium__logo">
        <img
          src={logoSol}
          alt="Campos de Solana"
        />
      </div>
    </div>
  );
}

export default PremiumDivider;