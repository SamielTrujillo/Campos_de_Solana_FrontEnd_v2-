import { formatPrice } from "../../utils/formatPrice";

import "../../styles/home/miniWineCard.css";

// Card compacta para secciones destacadas del inicio.
function MiniWineCard({ wine, onClick }) {
  if (!wine) return null;

  const price = Number(wine.price || 0);

  const handleClick = () => {
    if (typeof onClick === "function") {
      onClick(wine);
    }
  };

  return (
    <article className="mini-wine-card" onClick={handleClick}>
      <div className="mini-wine-card__image-wrapper">
        <img
          src={wine.image}
          alt={wine.name || "Vino"}
          className="mini-wine-card__image"
        />
      </div>

      <div className="mini-wine-card__content">
        <span className="mini-wine-card__category">
          {wine.category}
        </span>

        <h3 className="mini-wine-card__title">
          {wine.name}
        </h3>

        <span className="mini-wine-card__price">
          Bs {formatPrice(price)}
        </span>
      </div>
    </article>
  );
}

export default MiniWineCard;