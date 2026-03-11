import React, { useState, useEffect } from 'react';

function SearchBar({ searchTerm, setSearchTerm }) {
  const [local, setLocal] = useState(searchTerm);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(local);
    }, 300);
    return () => clearTimeout(handler);
  }, [local, setSearchTerm]);

  return (
    <input
      type="text"
      data-testid="search-input"
      placeholder="Search by title or company"
      value={local}
      onChange={(e) => setLocal(e.target.value)}
    />
  );
}

export default SearchBar;
