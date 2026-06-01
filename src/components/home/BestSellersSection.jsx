import MiniWineCard from "./MiniWineCard";
import "../../styles/home/bestSellersSection.css";

// Sección de vinos más vendidos mostrada en la página de inicio.
function BestSellersSection({ wines, setPage }) {
  const wineList = Array.isArray(wines) ? wines : [];

  const bestSellers = wineList
    .filter((wine) => wine.bestSeller)
    .sort((a, b) => a.salesRank - b.salesRank)
    .slice(0, 3);

  const goToCatalog = () => {
    if (typeof setPage === "function") {
      setPage("catalog");
    }
  };

  return (
    <section className="best-sellers-section">
      <div className="best-sellers-section__header">
        <div className="best-sellers-section__eyebrow">
          Más vendidos
        </div>

        <h2 className="best-sellers-section__title">
          Favoritos de nuestros clientes
        </h2>

        <div className="best-sellers-section__line"></div>
      </div>

      {bestSellers.length === 0 ? (
        <div className="card best-sellers-section__empty">
          No hay vinos más vendidos disponibles por el momento.
        </div>
      ) : (
        <div className="best-sellers-section__grid">
          {bestSellers.map((wine) => (
            <MiniWineCard
              key={wine.id}
              wine={wine}
              onClick={goToCatalog}
            />
          ))}
        </div>
      )}

      <div className="best-sellers-section__actions">
        <button
          type="button"
          className="btn-primary"
          onClick={goToCatalog}
        >
          Ver catálogo completo →
        </button>
      </div>
    </section>
  );
}

export default BestSellersSection;