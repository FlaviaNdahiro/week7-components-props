/**
 * Search input for filtering team members.
 *
 * @param {{
 *   searchTerm: string,
 *   onSearchChange: (value: string) => void
 * }} props
 */
function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-container">
      <label htmlFor="member-search">Search team members</label>

      <input
        id="member-search"
        type="search"
        placeholder="Search by name, role, or email..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
