import React, { useEffect, useRef, useState } from "react";
import "./SearchBar.css";

export default function SearchBar({
  placeholder = "Search…",
  initialValue = "",
  debounce = 300,          // 0 = disable debounce (only submit triggers onSearch)
  onSearch,                // called on Enter/click and after debounce
  onChange,                // called on every keystroke
  autoFocus = false,
  loading = false,
  className = "",
  ariaLabel = "Search"
}) {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef(null);

  // Debounced search
  useEffect(() => {
    onChange?.(value);
    if (!debounce || !onSearch) return;

    const t = setTimeout(() => onSearch(value), debounce);
    return () => clearTimeout(t);
  }, [value, debounce, onSearch, onChange]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(value);
  };

  const clear = () => {
    setValue("");
    inputRef.current?.focus();
    // If you want onSearch("") immediately on clear:
    // onSearch?.("");
  };

  return (
    <form className={`searchbar ${className}`} onSubmit={handleSubmit} role="search">
      <span className="searchbar__icon" aria-hidden="true">
        {/* magnifier icon (inline SVG) */}
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path d="M21 21l-4.3-4.3m1.8-4.7a7 7 0 11-14 0 7 7 0 0114 0z"
                fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </span>

      <input
        ref={inputRef}
        type="search"
        className="searchbar__input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoFocus={autoFocus}
      />

      {value && !loading && (
        <button type="button" className="searchbar__clear" onClick={clear} aria-label="Clear search">
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6L6 18"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      )}

      <button type="submit" className="searchbar__submit" aria-label="Search">
        {loading ? (
          <span className="searchbar__spinner" aria-hidden="true" />
        ) : (
          "Search"
        )}
      </button>
    </form>
  );
}
