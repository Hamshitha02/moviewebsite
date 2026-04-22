import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import './SearchBar.css';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);
  const navigate = useNavigate();

  useEffect(() => {
    if (debouncedQuery.trim()) {
      navigate(`/search/${encodeURIComponent(debouncedQuery)}`);
    } else if (query !== '') {
      navigate('/');
    }
  }, [debouncedQuery, navigate, query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search/${encodeURIComponent(query)}`);
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <Search className="search-icon" size={18} />
      <input
        type="text"
        className="search-input"
        placeholder="Search for movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  );
};

export default SearchBar;
