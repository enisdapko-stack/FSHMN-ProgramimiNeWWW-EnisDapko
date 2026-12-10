export default function ActivityCard({ title, category, price, places }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="muted">{category}</p>
      <p>Çmimi: {price === 0 ? "Falas" : `${price} €`}</p>
      <p className={places === 0 ? "error" : "success"}>
        {places === 0 ? "Pa vende të lira" : `Vende të lira: ${places}`}
      </p>
    </article>
  );
}
