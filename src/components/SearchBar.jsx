function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-container">
      <label htmlFor="project-search">
        Search projects
      </label>

      <input
        id="project-search"
        type="text"
        placeholder="Search by project name or category..."
        value={searchTerm}
        onChange={(event) =>
          onSearchChange(event.target.value)
        }
      />
    </div>
  )
}

export default SearchBar