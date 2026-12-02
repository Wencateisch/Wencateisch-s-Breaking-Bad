import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// iOS Safari only applies :active styles (used for the tap wiggle) when a
// touchstart listener exists on the document.
document.addEventListener('touchstart', () => {}, { passive: true });

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
