// pages/Home.jsx
import HeroNews from "../components/HeroNews";
import NewsGrid from "../components/NewsGrid";
import SectionTitle from "../components/SectionTitle";
import AdBanner from "../components/AdBanner";
import useNews from "../hooks/useNews";

export default function Home() {
  const { featured, politics, economy, sports } = useNews();

  return (
    <div className="home-container">

      {/* Sección DESTACADO */}
      <HeroNews article={featured} />

      {/* Banner opcional */}
      <AdBanner />

      {/* Bloques de categorías */}
      <div className="categories-section">

        <SectionTitle title="POLÍTICA" />
        <NewsGrid articles={politics} />

        <SectionTitle title="ECONOMÍA" />
        <NewsGrid articles={economy} />

        <SectionTitle title="DEPORTES" />
        <NewsGrid articles={sports} />

      </div>
    </div>
  );
}