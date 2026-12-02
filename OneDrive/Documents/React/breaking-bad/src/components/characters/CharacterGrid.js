import React from 'react';
import CharacterItem from './CharacterItem';
import Spinner from '../ui/Spinner';
import { EmptyIcon } from '../ui/Icons';

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'alive', label: 'Alive' },
  { id: 'deceased', label: 'Deceased' },
];

const CharacterGrid = ({
  items,
  isLoading,
  query,
  filter,
  onFilterChange,
  onSelect,
  total,
}) => {
  const hasQuery = Boolean(query.trim());

  return (
    <section className="collection" aria-label="Characters">
      <div className="collection__toolbar">
        <div className="segmented" role="group" aria-label="Filter characters">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={filter === option.id}
              className={`segmented__item ${filter === option.id ? 'is-active' : ''}`}
              onClick={() => onFilterChange(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="result-count" aria-live="polite">
          {isLoading
            ? 'Loading…'
            : hasQuery || filter !== 'all'
              ? `${items.length} of ${total}`
              : `${items.length} characters`}
        </span>
      </div>

      {isLoading ? (
        <Spinner />
      ) : items.length > 0 ? (
        <div className="cards">
          {items.map((item) => (
            <CharacterItem
              key={item.id ?? item.char_id ?? item.name}
              item={item}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-state__icon">
            <EmptyIcon />
          </span>
          <h3>No characters found</h3>
          <p>
            {hasQuery
              ? `Nothing matches “${query.trim()}”. Try another name, nickname, or actor.`
              : 'There is nobody in this category yet.'}
          </p>
        </div>
      )}
    </section>
  );
};

export default CharacterGrid;
