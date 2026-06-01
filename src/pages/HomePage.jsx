// Página de inicio
import HeroGSAP from "../components/home/HeroGSAP";
import InicioSection from "../components/home/InicioSection";

function HomePage({ setPage, wines }) {
  return (
    <div className="page-enter">
      {/* Hero principal */}
      <HeroGSAP setPage={setPage} />

      {/* Contenido de la página de inicio */}
      <InicioSection
        wines={wines}
        setPage={setPage}
      />
    </div>
  );
}

export default HomePage;