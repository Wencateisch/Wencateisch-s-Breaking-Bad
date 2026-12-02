import React from 'react';

const Spinner = ({ label = 'Loading characters' }) => (
  <div className="spinner-container" role="status" aria-live="polite">
    <span className="spinner" aria-hidden="true" />
    <span className="loading-text">{label}…</span>
  </div>
);

export default Spinner;
