// Sección premium de vinos premiados
import { useState } from "react";
import { motion } from "framer-motion";

import vinosPremiados from "../../data/vinosPremiados";
import "../../styles/wine/vinosPremiados.css";

function VinosPremiadosSection() {
  // Índice del vino mostrado actualmente en el carrusel.
  const [indiceActual, setIndiceActual] = useState(0);

  // Define la dirección visual de la animación.
  const [direccionAnimacion, setDireccionAnimacion] = useState("next");

  const totalVinos = vinosPremiados.length;

  // Evita renderizar el carrusel si no existen vinos cargados.
  if (totalVinos === 0) return null;

  // Obtiene un índice válido para mantener el carrusel en ciclo.
  const obtenerIndice = (index) => {
    return (index + totalVinos) % totalVinos;
  };

  const vinoAnterior = vinosPremiados[obtenerIndice(indiceActual - 1)];
  const vinoActual = vinosPremiados[indiceActual];
  const vinoSiguiente = vinosPremiados[obtenerIndice(indiceActual + 1)];

  // Muestra el vino anterior respetando el ciclo del carrusel.
  const irAnterior = () => {
    setDireccionAnimacion("prev");

    setIndiceActual((indice) =>
      indice === 0 ? totalVinos - 1 : indice - 1
    );
  };

  // Muestra el siguiente vino respetando el ciclo del carrusel.
  const irSiguiente = () => {
    setDireccionAnimacion("next");

    setIndiceActual((indice) =>
      indice === totalVinos - 1 ? 0 : indice + 1
    );
  };

  // Permite cambiar de vino desde los indicadores inferiores.
  const seleccionarVino = (index) => {
    if (index === indiceActual) return;

    setDireccionAnimacion(index > indiceActual ? "next" : "prev");
    setIndiceActual(index);
  };

  return (
    <section className="premiados-section">
      {/* Fondos decorativos */}
      <div className="premiados-glow premiados-glow-top" />
      <div className="premiados-glow premiados-glow-bottom" />

      <div className="premiados-container">
        {/* Encabezado de la sección */}
        <header className="premiados-header">
          <span className="premiados-eyebrow">
            Reconocimiento internacional
          </span>

          <h2>Vinos Premiados</h2>

          <div className="premiados-title-line" />

          <p>
            Etiquetas reconocidas por su elegancia, carácter y expresión de
            altura, representando el prestigio internacional de Campos de
            Solana.
          </p>
        </header>

        {/* Carrusel manual de vinos premiados */}
        <div
          className={`premiados-carousel premiados-carousel-${direccionAnimacion}`}
        >
          <button
            type="button"
            className="premiados-nav premiados-nav-left"
            onClick={irAnterior}
            aria-label="Ver vino anterior"
          >
            ‹
          </button>

          <div className="premiados-track">
            <PremiadoCard vino={vinoAnterior} variant="prev" />

            <PremiadoCard
              vino={vinoActual}
              variant="active"
              indiceActual={indiceActual}
              totalVinos={totalVinos}
            />

            <PremiadoCard vino={vinoSiguiente} variant="next" />
          </div>

          <button
            type="button"
            className="premiados-nav premiados-nav-right"
            onClick={irSiguiente}
            aria-label="Ver siguiente vino"
          >
            ›
          </button>
        </div>

        {/* Indicadores inferiores */}
        <div className="premiados-dots">
          {vinosPremiados.map((vino, index) => (
            <button
              key={vino.id}
              type="button"
              className={`premiados-dot ${
                index === indiceActual ? "premiados-dot-active" : ""
              }`}
              onClick={() => seleccionarVino(index)}
              aria-label={`Ver ${vino.nombre}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PremiadoCard({ vino, variant, indiceActual, totalVinos }) {
  if (!vino) return null;

  const esActivo = variant === "active";

  return (
    <motion.article
      className={`premiados-card premiados-card-${variant}`}
      layout
      transition={{
        duration: 0.45,
        ease: "easeOut",
      }}
    >
      {/* Imagen principal del vino */}
      <div className="premiados-image-wrap">
        <img
          src={vino.imagen}
          alt={vino.nombre}
          className="premiados-image"
        />
      </div>

      {/* Información visible solo en la card activa */}
      {esActivo && (
        <div className="premiados-info">
          <span className="premiados-award">
            {vino.premioPrincipal}
          </span>

          <h3>{vino.nombre}</h3>

          <p>{vino.subtitulo}</p>

          <div className="premiados-counter">
            {indiceActual + 1} / {totalVinos}
          </div>
        </div>
      )}
    </motion.article>
  );
}

export default VinosPremiadosSection;