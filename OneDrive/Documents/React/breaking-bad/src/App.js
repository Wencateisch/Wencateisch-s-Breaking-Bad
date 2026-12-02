import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/ui/Header.js';
import Search from './components/ui/Search.js';
import CharacterGrid from './components/characters/CharacterGrid';
import CharacterDetail from './components/characters/CharacterDetail';
import EpisodeSection from './components/episodes/EpisodeSection';
import EpisodePlayer from './components/episodes/EpisodePlayer';
import {
  fetchCharacters,
  getInitialCharacters,
} from './services/charactersApi';
import {
  EPISODE_COUNT,
  SEASON_COUNT,
  episodes,
} from './data/episodes';
import { enableWaterRipple } from './utils/waterRipple';
import './App.css';

const matchesFilter = (character, filter) => {
  if (filter === 'alive') return character.status === 'Alive';
  if (filter === 'deceased') return character.status === 'Deceased';
  return true;
};

const matchesQuery = (character, query) => {
  if (!query) return true;
  const haystack = [
    character.name,
    character.nickname,
    character.portrayed,
    character.category,
    ...(character.occupation || []),
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
};

const matchesEpisode = (episode, query) => {
  if (!query) return true;
  const haystack = [
    episode.name,
    episode.code,
    episode.summary,
    `season ${episode.season}`,
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
};

const App = () => {
  const [characters, setCharacters] = useState(getInitialCharacters);
  const [isLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [section, setSection] = useState('characters');
  const [season, setSeason] = useState('all');
  const [playing, setPlaying] = useState(null);

  // Boot from the bundled encyclopedia, then quietly refresh from a live API
  // when one is configured. The UI never waits on the network.
  useEffect(() => {
    let cancelled = false;
    fetchCharacters().then((remote) => {
      if (!cancelled && remote) setCharacters(remote);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Water ripples are delegated at the document level so every control reacts,
  // including ones rendered later by search or filtering.
  useEffect(() => enableWaterRipple(), []);

  const normalizedQuery = query.trim().toLowerCase();

  const visibleCharacters = useMemo(
    () =>
      characters.filter(
        (character) =>
          matchesFilter(character, filter) &&
          matchesQuery(character, normalizedQuery)
      ),
    [characters, filter, normalizedQuery]
  );

  const visibleEpisodes = useMemo(
    () =>
      episodes.filter(
        (episode) =>
          (season === 'all' || episode.season === season) &&
          matchesEpisode(episode, normalizedQuery)
      ),
    [season, normalizedQuery]
  );

  const bcsCount = useMemo(
    () => characters.filter((character) => character.betterCallSaul).length,
    [characters]
  );

  const closeDetail = useCallback(() => setSelected(null), []);
  const closePlayer = useCallback(() => setPlaying(null), []);

  const changeSection = useCallback((next) => {
    setSection(next);
    setQuery('');
    setSelected(null);
    setPlaying(null);
  }, []);

  useEffect(() => {
    document.title =
      section === 'characters'
        ? 'Breaking Bad — Characters'
        : 'Breaking Bad — Episodes';
  }, [section]);

  useEffect(() => {
    if (!selected && !playing) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected, playing]);

  const isCharacters = section === 'characters';

  return (
    <div className="app-container">
      <Header
        section={section}
        onSectionChange={changeSection}
        subtitle={isCharacters ? 'Character Encyclopedia' : 'Episode Guide'}
      >
        <Search
          key={section}
          getQuery={setQuery}
          placeholder={isCharacters ? 'Search characters' : 'Search episodes'}
          ariaLabel={isCharacters ? 'Search characters' : 'Search episodes'}
        />
      </Header>

      <main className="page">
        {isCharacters ? (
          <>
            <div className="page__intro">
              <p className="page__eyebrow">The Albuquerque Files</p>
              <h1 className="page__title">Characters</h1>
              <p className="page__lede">
                Every player in Walter White&apos;s orbit — the family, the
                dealers, the fixers, and the ones who never made it out.
              </p>
              <div className="page__stats">
                <span>{characters.length} characters</span>
                <span className="page__stats-dot" aria-hidden="true" />
                <span>{bcsCount} cross over to Better Call Saul</span>
              </div>
            </div>

            <CharacterGrid
              items={visibleCharacters}
              isLoading={isLoading}
              query={query}
              filter={filter}
              onFilterChange={setFilter}
              onSelect={setSelected}
              total={characters.length}
            />
          </>
        ) : (
          <>
            <div className="page__intro">
              <p className="page__eyebrow">The Albuquerque Files</p>
              <h1 className="page__title">Episodes</h1>
              <p className="page__lede">
                Five seasons, sixty-two episodes. Play an official teaser — or a
                key scene — from any chapter of Walter White&apos;s descent.
              </p>
              <div className="page__stats">
                <span>{EPISODE_COUNT} episodes</span>
                <span className="page__stats-dot" aria-hidden="true" />
                <span>{SEASON_COUNT} seasons</span>
                <span className="page__stats-dot" aria-hidden="true" />
                <span>{EPISODE_COUNT} official videos</span>
              </div>
            </div>

            <EpisodeSection
              items={visibleEpisodes}
              season={season}
              onSeasonChange={setSeason}
              query={query}
              total={EPISODE_COUNT}
              onPlay={setPlaying}
            />
          </>
        )}

        <footer className="page__footer">
          <span className="page__footer-mark">Br · Ba</span>
          <span>Character and episode data compiled from the Breaking Bad universe.</span>
        </footer>
      </main>

      {selected && (
        <CharacterDetail character={selected} onClose={closeDetail} />
      )}

      {playing && <EpisodePlayer episode={playing} onClose={closePlayer} />}
    </div>
  );
};

export default App;
