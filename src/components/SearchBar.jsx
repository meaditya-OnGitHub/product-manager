function SearchBar({ onSearch }) {
    return (
      <input
        type="text"
        placeholder="Search product by name..."
        onChange={(e) => onSearch(e.target.value)}
        className="search"
      />
    );
  }
  
  export default SearchBar;
  