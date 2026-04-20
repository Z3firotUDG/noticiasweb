// components/NewsCard.jsx
export default function NewsCard({ article }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px" }}>
      <img src={article.image} alt={article.title} />
      <h3>{article.title}</h3>
      {article.summary && <p>{article.summary}</p>}
    </div>
  );
}