import React, { useState } from 'react';
import '../styles/SearchBar.css';

type SearchBarProps = {
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
};

const SearchBar: React.FC<SearchBarProps> = ({ value = '', onChange, onSearch, placeholder = 'Search...' }) => {
  const [internal, setInternal] = useState(value);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    onSearch?.(internal);
    onChange?.(internal);
  };

  return (
    <form className="search-bar" onSubmit={submit}>
      <input
        type="text"
        value={internal}
        onChange={(e) => setInternal(e.target.value)}
        placeholder={placeholder}
        
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchBar;
