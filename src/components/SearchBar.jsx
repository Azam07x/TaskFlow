import { FiSearch, FiX } from 'react-icons/fi';

/**
 * Case-insensitive search input matching task titles and descriptions.
 */
export function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="task-search-input" className="sr-only">
        Search tasks by title or description
      </label>
      <FiSearch className="search-icon" aria-hidden="true" />
      <input
        id="task-search-input"
        type="search"
        className="search-input"
        placeholder="Search tasks by title or description..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          className="search-clear-btn"
          onClick={() => onChange('')}
          aria-label="Clear search query"
          title="Clear search"
        >
          <FiX aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
