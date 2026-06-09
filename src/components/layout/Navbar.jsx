// Barra de navegación principal del sitio
import logoCampos from "../../assets/vinos/Logo/logo_campos_de_solana_color.png";
import "../../styles/layout/navbar.css";

function Navbar({ page, setPage, currentUser, onLogout, cartCount }) {
  // Se muestra solo el primer nombre para no ocupar demasiado espacio en la barra.
  const firstName = currentUser?.name?.split(" ")[0] || "Usuario";

  // Opciones visibles en la navegación principal.
  const navItems = [
    { key: "home", label: "Inicio" },
    { key: "catalog", label: "Catálogo" },
    { key: "about", label: "Nuestra Historia" },
  ];

  // Ayuda a marcar visualmente la página activa.
  const isActive = (key) => page === key;

  return (
    <nav className="navbar">
      {/* Logo de la bodega */}
      <button
        type="button"
        onClick={() => setPage("home")}
        aria-label="Ir al inicio"
        className="navbar-logo-btn"
      >
        <img
          src={logoCampos}
          alt="Campos de Solana"
          className="navbar-logo"
        />
      </button>

      {/* Navegación central */}
      <div className="navbar-center">
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setPage(item.key)}
            className={`navbar-link ${
              isActive(item.key) ? "navbar-link-active" : ""
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Acciones según el estado de sesión */}
      <div className="navbar-actions">
        {!currentUser ? (
          <>
            <button
              type="button"
              className="btn-outline navbar-btn-login"
              onClick={() => setPage("login")}
            >
              Iniciar sesión
            </button>

            <button
              type="button"
              className="btn-primary navbar-btn-register"
              onClick={() => setPage("register")}
            >
              Registrarse
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setPage("cart")}
              className={`navbar-cart ${
                isActive("cart") ? "navbar-cart-active" : ""
              }`}
            >
              <span className="navbar-cart-icon">🛒</span>
              <span>{cartCount || 0}</span>
            </button>

            <button
              type="button"
              onClick={() => setPage("history")}
              className={`btn-outline navbar-history ${
                isActive("history") ? "navbar-history-active" : ""
              }`}
            >
              Mis compras
            </button>

            <div className="navbar-user" title={currentUser.name}>
              {firstName}
            </div>

            <button
              type="button"
              className="btn-outline navbar-btn-logout"
              onClick={onLogout}
            >
              Salir
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;