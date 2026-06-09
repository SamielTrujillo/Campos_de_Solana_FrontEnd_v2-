import Reveal from "./Reveal";

// Línea de tiempo utilizada para mostrar los eventos
// más importantes dentro de la historia de Campos de Solana.
export default function Timeline({ items = [] }) {
  return (
    <section style={{ padding: "80px 24px" }}>
      <div className="about-container">

        {/* Encabezado de la sección */}
        <div className="section-heading">
          <p className="section-eyebrow">
            Cronología
          </p>

          <h3 className="section-title">
            Hitos que marcaron nuestro camino
          </h3>
        </div>

        {/* Lista de eventos históricos */}
        <div className="timeline">
          {items.map((it, idx) => (
            <Reveal
              key={idx}
              delay={idx * 0.12}
            >
              <div className="timeline-item">
                <div className="timeline-item__year">
                  {it.year}
                </div>

                <h4 className="timeline-item__title">
                  {it.title}
                </h4>

                <p className="timeline-item__desc">
                  {it.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}