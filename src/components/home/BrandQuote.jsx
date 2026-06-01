import "../../styles/home/brandQuote.css";

// Frase institucional utilizada para reforzar la identidad de marca.
function BrandQuote() {
  return (
    <section className="brand-quote">
      <p className="brand-quote__text">
        “El vino es poesía en botella, la expresión más pura del terroir y del
        tiempo.”
      </p>

      <div className="brand-quote__author">
        — Fundadores de Campos de Solana
      </div>
    </section>
  );
}

export default BrandQuote;