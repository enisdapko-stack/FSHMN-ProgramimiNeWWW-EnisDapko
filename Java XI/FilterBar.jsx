export default function FilterBar({ query, onQueryChange }) {
  return (
    <div className="controls">
      <label htmlFor="search">Kërko aktivitet</label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="p.sh. poster"
      />
    </div>
  );
}
