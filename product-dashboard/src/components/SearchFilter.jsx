export default function SearchFilter({ search, setSearch }) {
  return (
    <div className="search-wrapper">
      <input
        className="search-input"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
