function SearchBar({
  searchText,
  setSearchText,
  department,
  setDepartment,
  departments,
}) {
  return (
    <div className="search-area">
      <input
        type="search"
        placeholder="Search employee by name..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        aria-label="Search employee by name"
      />
      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        aria-label="Filter by department"
      >
        <option value="">All Departments</option>
        {departments.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
export default SearchBar;