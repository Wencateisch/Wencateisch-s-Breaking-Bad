import React from 'react';
import logo from '../../img/logo.png';

export const SECTIONS = [
  { id: 'characters', label: 'Characters' },
  { id: 'episodes', label: 'Episodes' },
];

const Header = ({ section, onSectionChange, onHome, subtitle, children }) => {
  const current = SECTIONS.find((option) => option.id === section);

  return (
    <header className="app-bar">
      <div className="app-bar__inner">
        <div className="app-bar__main">
          <div className="app-bar__brand">
            <button
              type="button"
              className="app-icon app-icon--button"
              onClick={onHome}
              aria-label={`Go to the ${
                current ? current.label : 'Breaking Bad'
              } homepage`}
            >
              <img src={logo} alt="" />
            </button>
            <span className="app-bar__meta">
              <span className="app-bar__subtitle">{subtitle}</span>
              <span className="app-bar__pill">Albuquerque</span>
            </span>
          </div>

          <div
            className="segmented segmented--sections"
            role="group"
            aria-label="Choose a section"
          >
            {SECTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`segmented__item ${
                  section === option.id ? 'is-active' : ''
                }`}
                aria-pressed={section === option.id}
                onClick={() => onSectionChange(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="app-bar__search">{children}</div>
      </div>
    </header>
  );
};

export default Header;
