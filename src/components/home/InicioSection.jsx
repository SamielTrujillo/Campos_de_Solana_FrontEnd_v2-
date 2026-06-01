import HomeStats from "./HomeStats";
import BestSellersSection from "./BestSellersSection";
import BrandQuote from "./BrandQuote";

import PremiumDivider from "../ui/PremiumDivider";
import VinosPremiadosSection from "./VinosPremiadosSection";

// Contenido principal de la página de inicio.
function InicioSection({ wines, setPage }) {
  return (
    <>
      <HomeStats />

      <PremiumDivider />

      <BestSellersSection
        wines={wines}
        setPage={setPage}
      />

      <PremiumDivider />

      <VinosPremiadosSection />

      <PremiumDivider />

      <BrandQuote />
    </>
  );
}

export default InicioSection;