import React from 'react';
import logo from '../../img/logo.png';

const Header = ({ children }) => (
  <header className="app-bar">
    <div className="app-bar__inner">
      <div className="app-bar__brand">
        <span className="app-icon">
          <img src={logo} alt="Breaking Bad" />
        </span>
        <span className="app-bar__meta">
          <span className="app-bar__subtitle">Character Encyclopedia</span>
          <span className="app-bar__pill">Albuquerque</span>
        </span>
      </div>
      <div className="app-bar__search">{children}</div>
    </div>
  </header>
);

export default Header;
