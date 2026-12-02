import React from 'react';
import logo from '../../img/logo.png';

const Header = () => (
  <header className="nav-bar">
    <div className="nav-bar__inner">
      <div className="nav-bar__brand">
        <span className="app-icon">
          <img src={logo} alt="Breaking Bad" />
        </span>
      </div>
      <span className="nav-bar__subtitle">Character Encyclopedia</span>
      <span className="nav-bar__pill">Albuquerque</span>
    </div>
  </header>
);

export default Header;
