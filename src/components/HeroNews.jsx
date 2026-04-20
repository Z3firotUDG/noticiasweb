// components/HeroNews.jsx
export default function HeroNews({ article }) {
  if (!article) return null;

  return (
    <section className="hero-news">
      <h2 className="section-label">DESTACADO</h2>

      <div className="hero-content">
        <img src={article.image} alt={article.title} />

        <div className="hero-text">
          <h3>{article.title}</h3>
          <p>{article.summary}</p>
        </div>
      </div>
    </section>
  );
}