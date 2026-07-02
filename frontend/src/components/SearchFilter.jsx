function SearchFilter({
  search,
  setSearch,
  category,
  setCategory,
  categories,
}) {
  return (
    <div className="filters">

      <input
        placeholder="Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>

        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

    </div>
  );
}

export default SearchFilter;