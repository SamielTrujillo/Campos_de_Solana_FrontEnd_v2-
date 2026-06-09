// Sección para mostrar premios o reconocimientos de la bodega.
// También incluye una imagen lateral para reforzar visualmente la colección.
export default function AwardsSection({ image, awards = [] }) {
  return (
    <section className="awards-section">
      <div className="about-container">
        <div className="section-heading">
          <p className="section-eyebrow">Premios</p>
          <h3 className="section-title">Reconocimientos y nuestra colección</h3>
        </div>

        <div className="awards-layout">
          <div className="awards-grid">
            {awards.map((award, index) => (
              <div className="award-card" key={index}>
                <h4>{award.title}</h4>
                <p>{award.desc}</p>
              </div>
            ))}
          </div>

          <div className="card-image awards-image">
            <img src={image} alt="Vinos destacados" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}