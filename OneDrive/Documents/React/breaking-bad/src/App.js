import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/ui/Header.js';
import Search from './components/ui/Search.js';
import CharacterGrid from './components/characters/CharacterGrid';
import CharacterDetail from './components/characters/CharacterDetail';
import {
  fetchCharacters,
  getInitialCharacters,
} from './services/charactersApi';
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

const App = () => {
  const [characters, setCharacters] = useState(getInitialCharacters);
  const [isLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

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

  const bcsCount = useMemo(
    () => characters.filter((character) => character.betterCallSaul).length,
    [characters]
  );

  const closeDetail = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <div className="app-container">
      <Header>
        <Search getQuery={setQuery} />
      </Header>

      <main className="page">
        <div className="page__intro">
          <p className="page__eyebrow">The Albuquerque Files</p>
          <h1 className="page__title">Characters</h1>
          <p className="page__lede">
            Every player in Walter White&apos;s orbit — the family, the dealers,
            the fixers, and the ones who never made it out.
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

        <footer className="page__footer">
          <span className="page__footer-mark">Br · Ba</span>
          <span>Character data compiled from the Breaking Bad universe.</span>
        </footer>
      </main>

      {selected && (
        <CharacterDetail character={selected} onClose={closeDetail} />
      )}
    </div>
  );
};

export default App;
