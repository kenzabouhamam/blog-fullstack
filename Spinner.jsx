import React from 'react';

function Spinner({ text = 'Chargement...' }) {
  return (
    <div className="loading">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}

export default Spinner;
