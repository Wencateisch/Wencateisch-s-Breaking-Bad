import React, { useState } from 'react';

export const initialsFor = (name = '') =>
  name
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

const CharacterItem = ({ item, onSelect }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const statusKey = item.status ? item.status.toLowerCase() : 'unknown';
  const subtitle = item.portrayed
    ? `Portrayed by ${item.portrayed}`
    : item.nickname && item.nickname !== item.name
      ? item.nickname
      : item.category;

  return (
    <button
      type="button"
      className="character-card"
      onClick={() => onSelect(item)}
    >
      <span className="character-card__media">
        {item.img && !imageFailed ? (
          <img
            src={item.img}
            alt={`${item.name} portrait`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="character-card__fallback" aria-hidden="true">
            {initialsFor(item.name)}
          </span>
        )}
        <span className="character-card__shade" aria-hidden="true" />
        <span className={`status-chip status-chip--${statusKey}`}>
          <span className="status-chip__dot" aria-hidden="true" />
          {item.status}
        </span>
        {item.betterCallSaul && (
          <span className="bcs-chip" title="Also appears in Better Call Saul">
            BCS
          </span>
        )}
      </span>

      <span className="character-card__body">
        <span className="character-card__name">{item.name}</span>
        <span className="character-card__meta">{subtitle}</span>
      </span>
    </button>
  );
};

export default CharacterItem;
