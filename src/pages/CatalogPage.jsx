// Página de catálogo
import { useState } from "react";

import WineCard from "../components/wine/WineCard";

import "../styles/pages/catalogPage.css";

export default function CatalogPage({
  wines,
  onAddToCart,
  onBuy,
  currentUser,
  setPage,
}) {
  const [language, setLanguage] = useState("es");
  const [filter, setFilter] = useState("Todos");
  const [search, setSearch] = useState("");

  const wineList = Array.isArray(wines) ? wines : [];

  // Categorías disponibles para filtrar el catálogo.
  const categories = [
    "Todos",
    "Destacados",
    ...Array.from(new Set(wineList.map((wine) => wine.category))),
  ];

  // Traduce las etiquetas cuando el catálogo está en inglés.
  const getCategoryLabel = (category) => {
    if (language === "es") return category;

    if (category === "Todos") return "All";
    if (category === "Destacados") return "Featured";
    if (category === "Tinto") return "Red";
    if (category === "Blanco") return "White";
    if (category === "Dulce") return "Sweet";
    if (category === "Rosé") return "Rosé";

    return category;
  };

  // Aplica categoría, destacados y búsqueda de texto.
  const filteredWines = wineList.filter((wine) => {
    const text = search.trim().toLowerCase();

    const name = wine.name?.toLowerCase() || "";
    const region = wine.region?.toLowerCase() || "";
    const category = wine.category?.toLowerCase() || "";
    const tags = Array.isArray(wine.tags) ? wine.tags : [];

    const matchesCategory =
      filter === "Todos" ||
      wine.category === filter ||
      (filter === "Destacados" && wine.featured);

    const matchesSearch =
      text === "" ||
      name.includes(text) ||
      region.includes(text) ||
      category.includes(text) ||
      tags.some((tag) => tag.toLowerCase().includes(text));

    return matchesCategory && matchesSearch;
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch((currentSearch) => currentSearch.trim());
  };

  const clearSearch = () => {
    setSearch("");
  };

  const toggleLanguage = () => {
    setLanguage((currentLanguage) =>
      currentLanguage === "es" ? "en" : "es"
    );
  };

  const resultText =
    language === "es"
      ? `${filteredWines.length} vino(s) encontrado(s)`
      : `${filteredWines.length} wine(s) found`;

  return (
    <div className="page-enter catalog-page">
      {/* Acciones superiores */}
      <div className="page-actions">
        <button
          type="button"
          className="btn-back"
          onClick={() => setPage("home")}
        >
          <span className="btn-back-icon">←</span>
          {language === "es" ? "Volver" : "Back"}
        </button>

        <button
          type="button"
          className="btn-lang"
          onClick={toggleLanguage}
        >
          {language === "es" ? "EN" : "ES"}
        </button>
      </div>

      {/* Encabezado */}
      <section className="catalog-header">
        <div className="catalog-header__eyebrow">
          {language === "es" ? "Nuestra selección" : "Our Selection"}
        </div>

        <h1 className="catalog-header__title">
          {language === "es" ? "Catálogo de Vinos" : "Wine Catalog"}
        </h1>

        <div className="catalog-header__line" />
      </section>

      {/* Filtros */}
      <section className="catalog-filters">
        {categories.map((category) => {
          const active = filter === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={
                active
                  ? "catalog-filter-btn catalog-filter-btn-active"
                  : "catalog-filter-btn"
              }
            >
              {getCategoryLabel(category)}
            </button>
          );
        })}
      </section>

      {/* Buscador */}
      <form
        className="catalog-search-wrap"
        onSubmit={handleSearchSubmit}
      >
        <div className="catalog-search">
          <input
            type="text"
            className="catalog-search-input"
            placeholder={
              language === "es"
                ? "Buscar por nombre, categoría, región o etiqueta..."
                : "Search by name, category, region or tag..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search.trim() !== "" && (
            <button
              type="button"
              className="catalog-search-clear"
              onClick={clearSearch}
              title={
                language === "es" ? "Limpiar búsqueda" : "Clear search"
              }
              aria-label={
                language === "es" ? "Limpiar búsqueda" : "Clear search"
              }
            >
              ×
            </button>
          )}

          <button
            type="submit"
            className="catalog-search-button"
            title={language === "es" ? "Buscar" : "Search"}
            aria-label={language === "es" ? "Buscar" : "Search"}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="1.8"
              />

              <path
                d="M20 20L16.65 16.65"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </form>

      {/* Resultados */}
      <div className="catalog-results">
        <span>{resultText}</span>
      </div>

      {/* Lista de vinos */}
      {filteredWines.length === 0 ? (
        <section className="card catalog-empty">
          <div className="catalog-empty-icon">🍷</div>

          <h2 className="catalog-empty-title">
            {language === "es" ? "No encontramos vinos" : "No wines found"}
          </h2>

          <p>
            {language === "es"
              ? "Intenta cambiar el filtro o buscar con otro criterio."
              : "Try changing the filter or searching with another keyword."}
          </p>
        </section>
      ) : (
        <section className="catalog-grid">
          {filteredWines.map((wine) => (
            <WineCard
              key={wine.id}
              wine={wine}
              onAddToCart={onAddToCart}
              onBuy={onBuy}
              currentUser={currentUser}
              setPage={setPage}
            />
          ))}
        </section>
      )}
    </div>
  );
}