function SearchFilter({
  searchKeyword,
  majorFilter,
  majors,
  onSearchChange,
  onMajorFilterChange,
}) {
  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="Search student..."
        value={searchKeyword}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        value={majorFilter}
        onChange={(event) => onMajorFilterChange(event.target.value)}
      >
        <option value="All Majors">All Majors</option>

        {majors.map((major) => (
          <option key={major} value={major}>
            {major}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchFilter;
