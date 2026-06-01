import "../../styles/layout/footer.css";

// Enlaces principales que se muestran en el footer.
const footerLinks = [
  ["Inicio", "home"],
  ["Catálogo", "catalog"],
  ["Iniciar sesión", "login"],
  ["Registrarse", "register"],
];

// Información institucional del proyecto.
const projectInfo = [
  "Grupo Los Tortus",
  "Universidad Católica Boliviana",
  "Tarija · Bolivia",
];

export default function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer__content">
        {/* Identidad del proyecto */}
        <div className="footer__brand">
          <div className="footer__brand-title">CAMPOS</div>
          <div className="footer__brand-subtitle">DE SOLANA</div>

          <p className="footer__description">
            Proyecto académico desarrollado con React y Vite inspirado
            en la experiencia premium de una bodega de vinos.
          </p>
        </div>

        {/* Navegación rápida */}
        <div className="footer__section">
          <h3 className="footer__section-title">Navegación</h3>

          {footerLinks.map(([label, page]) => (
            <button
              key={label}
              type="button"
              className="footer__link"
              onClick={() => setPage(page)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Datos generales del proyecto */}
        <div className="footer__section">
          <h3 className="footer__section-title">Proyecto</h3>

          {projectInfo.map((text) => (
            <p key={text} className="footer__text">
              {text}
            </p>
          ))}
        </div>
      </div>

      {/* Información inferior del sitio */}
      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Campos de Solana.</p>
        <p>Desarrollo Frontend · React + GSAP + Framer Motion</p>
      </div>
    </footer>
  );
}