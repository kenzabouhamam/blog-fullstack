import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page-404 fade-up">
      <div className="page-404__num">404</div>
      <h2>Page introuvable</h2>
      <p>La page que tu cherches n'existe pas.</p>
      <Link to="/" className="btn btn--primary">Retour aux articles</Link>
    </div>
  );
}

export default NotFound;
