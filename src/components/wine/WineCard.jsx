// Card reutilizable para mostrar vinos en catálogo.
import { useState } from "react";

import LoginRequiredModal from "../modals/LoginRequiredModal";
import { formatPrice } from "../../utils/formatPrice";

import "../../styles/wine/wineCard.css";

export default function WineCard({
  wine,
  onAddToCart,
  onBuy,
  currentUser,
  setPage,
}) {
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const stock = Number(wine?.stock) || 0;
  const price = Number(wine?.price) || 0;
  const isOutOfStock = stock <= 0;

  const tags = Array.isArray(wine?.tags) ? wine.tags.slice(0, 2) : [];

  const openActionFlow = (action) => {
    if (isOutOfStock) return;

    if (!currentUser) {
      setLoginModalOpen(true);
      return;
    }

    if (action === "cart" && typeof onAddToCart === "function") {
      onAddToCart(wine);
    }

    if (action === "buy" && typeof onBuy === "function") {
      onBuy(wine);
    }
  };

  const closeLoginModal = () => {
    setLoginModalOpen(false);
  };

  const goToLogin = () => {
    closeLoginModal();

    if (typeof setPage === "function") {
      setPage("login");
    }
  };

  const goToRegister = () => {
    closeLoginModal();

    if (typeof setPage === "function") {
      setPage("register");
    }
  };

  return (
    <>
      <article
        className={`wine-card ${isOutOfStock ? "wine-card--disabled" : ""}`}
      >
        {isOutOfStock && (
          <div className="wine-card__overlay" aria-hidden="true" />
        )}

        <div className="wine-card__image-section">
          <div className="wine-card__year">
            <span className="badge wine-card__year-badge">
              {wine?.year}
            </span>
          </div>

          {wine?.featured && (
            <div className="wine-card__featured">
              <span className="badge badge-gold">Destacado</span>
            </div>
          )}

          <div className="wine-card__image-wrapper">
            <div className="wine-card__shadow" aria-hidden="true" />

            <img
              src={wine?.image}
              alt={wine?.name || "Vino"}
              className="wine-card__image"
              onError={(e) => {
                e.currentTarget.src = `https://via.placeholder.com/120x220/6B1F2A/FFFFFF?text=${encodeURIComponent(
                  wine?.name || "Vino"
                )}`;
              }}
            />
          </div>
        </div>

        <div className="wine-card__content">
          <div className="wine-card__badges">
            <span className="badge badge-wine">{wine?.category}</span>
            <span className="badge badge-gold">{wine?.region}</span>

            {wine?.size && (
              <span className="badge wine-card__size-badge">
                {wine.size}
              </span>
            )}
          </div>

          <h3 className="wine-card__title">{wine?.name}</h3>

          <p className="wine-card__description">{wine?.description}</p>

          {tags.length > 0 && (
            <div className="wine-card__tags">
              {tags.map((tag) => (
                <span key={tag} className="wine-card__tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="wine-card__footer">
            <div className="wine-card__purchase-info">
              <span className="wine-card__price">
                Bs {formatPrice(price)}
              </span>

              <span
                className={`wine-card__stock ${
                  isOutOfStock ? "wine-card__stock--empty" : ""
                }`}
              >
                {isOutOfStock ? "Agotado" : `${stock} disponibles`}
              </span>
            </div>

            <div className="wine-card__actions">
              <button
                type="button"
                className="btn-outline wine-card__button"
                disabled={isOutOfStock}
                onClick={() => openActionFlow("cart")}
              >
                {isOutOfStock ? "Agotado" : "Añadir"}
              </button>

              <button
                type="button"
                className="btn-primary wine-card__button"
                disabled={isOutOfStock}
                onClick={() => openActionFlow("buy")}
              >
                {isOutOfStock ? "No disponible" : "Comprar ahora"}
              </button>
            </div>
          </div>
        </div>
      </article>

      <LoginRequiredModal
        open={loginModalOpen}
        onCancel={closeLoginModal}
        onLogin={goToLogin}
        onRegister={goToRegister}
      />
    </>
  );
}