import React, { useEffect, useRef } from 'react';
import { CloseIcon, ExternalIcon, PlayIcon } from '../ui/Icons';
import { youtubeEmbedUrl, youtubeSearchUrl } from '../../data/episodes';
import { formatAirDate } from './EpisodeItem';

const EpisodePlayer = ({ episode, onClose }) => {
  const closeRef = useRef(null);
  const video = episode.video;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const meta = [
    formatAirDate(episode.airdate),
    episode.runtime ? `${episode.runtime} min` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div
      className="sheet-backdrop player-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="player-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="episode-player-title"
      >
        <div className="player-sheet__head">
          <div className="player-sheet__heading">
            <span className="player-sheet__eyebrow">
              {episode.code}
              {video ? ` · ${video.kind}` : ''}
            </span>
            <h2 id="episode-player-title">{episode.name}</h2>
            {meta && <span className="player-sheet__meta">{meta}</span>}
          </div>
          <button
            ref={closeRef}
            type="button"
            className="player-sheet__close"
            onClick={onClose}
            aria-label="Close video player"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="player-sheet__stage">
          {video ? (
            <iframe
              className="player-sheet__iframe"
              src={youtubeEmbedUrl(video.id)}
              title={`${episode.code} ${episode.name} — ${video.kind}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="player-sheet__unavailable">
              <span className="player-sheet__unavailable-icon">
                <PlayIcon />
              </span>
              <p>No official video is bundled for this episode yet.</p>
              <a
                className="player-sheet__link"
                href={youtubeSearchUrl(episode)}
                target="_blank"
                rel="noreferrer"
              >
                Find it on YouTube
                <ExternalIcon />
              </a>
            </div>
          )}
        </div>

        <div className="player-sheet__body">
          {episode.summary && (
            <p className="player-sheet__summary">{episode.summary}</p>
          )}
          <div className="player-sheet__actions">
            {video && (
              <a
                className="player-sheet__link"
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noreferrer"
              >
                Open on YouTube
                <ExternalIcon />
              </a>
            )}
            <span className="player-sheet__source">
              Official video from Breaking Bad &amp; Beyond
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EpisodePlayer;
