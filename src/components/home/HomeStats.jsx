import "../../styles/home/homeStats.css";

// Indicadores principales mostrados en la página de inicio.
const stats = [
  ["130+", "Años de historia"],
  ["6", "Variedades de uva"],
  ["18", "Premios internacionales"],
  ["42", "Países destino"],
];

function HomeStats() {
  return (
    <section className="home-stats">
      {stats.map(([number, label]) => (
        <div key={label} className="home-stats__item">
          <div className="home-stats__number">{number}</div>
          <div className="home-stats__label">{label}</div>
        </div>
      ))}
    </section>
  );
}

export default HomeStats;