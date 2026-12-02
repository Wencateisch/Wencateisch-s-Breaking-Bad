import React, { useState } from 'react';
import { PlayIcon } from '../ui/Icons';

export const formatAirDate = (value) => {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const EpisodeItem = ({ episode, onPlay }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const kind = episode.video ? episode.video.kind : 'Trailer';

  return (
    <button
      type="button"
      className="episode-card"
      onClick={() => onPlay(episode)}
    >
      <span className="episode-card__media">
        {episode.image && !imageFailed ? (
          <img
            src={episode.image}
            alt={`${episode.name} still`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="episode-card__fallback" aria-hidden="true">
            {episode.code}
          </span>
        )}
        <span className="episode-card__shade" aria-hidden="true" />
        <span className="episode-card__play" aria-hidden="true">
          <PlayIcon />
        </span>
      </span>

      <span className="episode-card__body">
        <span className="episode-card__meta">
          <span className="episode-card__code">{episode.code}</span>
          <span className="episode-card__dot" aria-hidden="true" />
          <span className="episode-card__kind">{kind}</span>
        </span>
        <span className="episode-card__title">{episode.name}</span>
        <span className="episode-card__sub">
          {formatAirDate(episode.airdate)}
          {episode.runtime ? ` · ${episode.runtime} min` : ''}
        </span>
        {episode.summary && (
          <span className="episode-card__summary">{episode.summary}</span>
        )}
        <span className="sr-only">Play {kind.toLowerCase()}</span>
      </span>
    </button>
  );
};

export default EpisodeItem;
