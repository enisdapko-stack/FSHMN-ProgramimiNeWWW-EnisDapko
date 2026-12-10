import { useState } from "react";
import { activities } from "./data.js";
import FilterBar from "./components/FilterBar.jsx";
import ActivityCard from "./components/ActivityCard.jsx";

export default function App() {
  const [query, setQuery] = useState("");

  // Filtrimi bëhet gjatë render-it, nga gjendja `query`
  const term = query.trim().toLowerCase();
  const filtered = activities.filter((a) =>
    a.title.toLowerCase().includes(term),
  );

  return (
    <main>
      <h1>Katalogu i aktiviteteve</h1>
      <FilterBar query={query} onQueryChange={setQuery} />
      <p role="status">Rezultate: {filtered.length}</p>

      {filtered.length === 0 ? (
        <p className="muted">Nuk u gjet asnjë aktivitet.</p>
      ) : (
        <div className="grid">
          {filtered.map((activity) => (
            <ActivityCard
              key={activity.id}
              title={activity.title}
              category={activity.category}
              price={activity.price}
              places={activity.places}
            />
          ))}
        </div>
      )}
    </main>
  );
}
