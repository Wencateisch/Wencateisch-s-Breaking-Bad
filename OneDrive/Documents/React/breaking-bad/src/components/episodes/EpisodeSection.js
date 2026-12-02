import React from 'react';
import EpisodeItem from './EpisodeItem';
import { EmptyIcon } from '../ui/Icons';
import { seasonNumbers } from '../../data/episodes';

const TABS = [
  { id: 'all', label: 'All' },
  ...seasonNumbers.map((season) => ({ id: season, label: `S${season}` })),
];

const EpisodeSection = ({
  items,
  season,
  onSeasonChange,
  query,
  total,
  onPlay,
}) => {
  const hasQuery = Boolean(query.trim());

  return (
    <section className="collection" aria-label="Episodes">
      <div className="collection__toolbar collection__toolbar--episodes">
        <div className="season-tabs" role="group" aria-label="Filter by season">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`season-tab ${season === tab.id ? 'is-active' : ''}`}
              aria-pressed={season === tab.id}
              onClick={() => onSeasonChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="result-count" aria-live="polite">
          {hasQuery
            ? `${items.length} of ${total}`
            : `${items.length} episode${items.length === 1 ? '' : 's'}`}
        </span>
      </div>

      {items.length > 0 ? (
        <div className="episode-list">
          {items.map((episode) => (
            <EpisodeItem
              key={episode.id}
              episode={episode}
              onPlay={onPlay}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-state__icon">
            <EmptyIcon />
          </span>
          <h3>No episodes found</h3>
          <p>
            {hasQuery
              ? `Nothing matches “${query.trim()}”. Try another episode title, number, or scene.`
              : 'There is nothing in this season yet.'}
          </p>
          {hasQuery && season !== 'all' && (
            <button
              type="button"
              className="empty-state__action"
              onClick={() => onSeasonChange('all')}
            >
              Search all seasons
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default EpisodeSection;
