import React, { useEffect, useRef, useState } from 'react';
import { fullImage } from '../../data/characters';
import { CloseIcon } from '../ui/Icons';
import { initialsFor } from './CharacterItem';

const InfoRow = ({ label, children }) =>
  children ? (
    <div className="info-row">
      <span className="info-row__label">{label}</span>
      <span className="info-row__value">{children}</span>
    </div>
  ) : null;

const CharacterDetail = ({ character, onClose }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    setImageFailed(false);
  }, [character.id]);

  const statusKey = character.status
    ? character.status.toLowerCase()
    : 'unknown';
  const hasNickname =
    character.nickname && character.nickname !== character.name;

  return (
    <div
      className="sheet-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="character-detail-name"
      >
        <div className="sheet__hero">
          {character.img && !imageFailed ? (
            <>
              <img
                className="sheet__hero-bg"
                src={fullImage(character.img)}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
              />
              <img
                className="sheet__hero-img"
                src={fullImage(character.img)}
                alt={`${character.name} portrait`}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
              />
            </>
          ) : (
            <div className="sheet__fallback" aria-hidden="true">
              {initialsFor(character.name)}
            </div>
          )}
          <div className="sheet__scrim" aria-hidden="true" />
          <span className="sheet__grabber" aria-hidden="true" />
          <button
            ref={closeRef}
            type="button"
            className="sheet__close"
            onClick={onClose}
            aria-label="Close character details"
          >
            <CloseIcon />
          </button>

          <div className="sheet__heading">
            <span className="sheet__eyebrow">
              {character.category}
              {character.betterCallSaul && (
                <span className="sheet__eyebrow-tag">Better Call Saul</span>
              )}
            </span>
            <h2 id="character-detail-name">{character.name}</h2>
            {hasNickname && (
              <p className="sheet__nickname">“{character.nickname}”</p>
            )}
            <span className={`status-chip status-chip--${statusKey}`}>
              <span className="status-chip__dot" aria-hidden="true" />
              {character.status}
            </span>
          </div>
        </div>

        <div className="sheet__body">
          {character.description && (
            <p className="sheet__description">{character.description}</p>
          )}

          <div className="info-list">
            <InfoRow label="Portrayed by">{character.portrayed}</InfoRow>
            {hasNickname && (
              <InfoRow label="Also known as">{character.nickname}</InfoRow>
            )}
            {character.occupation.length > 0 && (
              <InfoRow label="Occupation">
                {character.occupation.join(', ')}
              </InfoRow>
            )}
            {character.birthday && (
              <InfoRow label="Born">{character.birthday}</InfoRow>
            )}
            <InfoRow label="Appears in">
              Breaking Bad
              {character.betterCallSaul ? ', Better Call Saul' : ''}
            </InfoRow>
          </div>

          <p className="sheet__footnote">
            Profile data is compiled from the Breaking Bad universe.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;
