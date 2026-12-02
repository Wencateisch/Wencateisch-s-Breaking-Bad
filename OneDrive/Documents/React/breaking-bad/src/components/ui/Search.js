import React, { useRef, useState } from 'react';
import { CloseIcon, SearchIcon } from './Icons';

const Search = ({
  value = '',
  getQuery,
  placeholder = 'Search characters',
  ariaLabel = 'Search characters',
}) => {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const update = (next) => {
    getQuery(next);
  };

  const clear = () => {
    update('');
    inputRef.current?.focus();
  };

  const cancel = () => {
    update('');
    inputRef.current?.blur();
    setFocused(false);
  };

  return (
    <div className={`search ${focused ? 'is-focused' : ''}`}>
      <div className="search__field">
        <SearchIcon className="search__icon" />
        <input
          ref={inputRef}
          type="search"
          inputMode="search"
          className="search__input"
          placeholder={placeholder}
          aria-label={ariaLabel}
          value={value}
          onChange={(event) => update(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {value && (
          <button
            type="button"
            className="search__clear"
            aria-label="Clear search"
            onClick={clear}
          >
            <CloseIcon className="search__clear-icon" />
          </button>
        )}
      </div>
      {focused && (
        <button type="button" className="search__cancel" onMouseDown={(e) => e.preventDefault()} onClick={cancel}>
          Cancel
        </button>
      )}
    </div>
  );
};

export default Search;
