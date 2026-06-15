import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          KB<span>.</span>blog
        </Link>

        <div className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link nav-link--active' : 'nav-link'}>
            Articles
          </NavLink>

          {user ? (
            <>
              <NavLink to="/new" className={({ isActive }) => isActive ? 'nav-link nav-link--active' : 'nav-link'}>
                ✏️ Écrire
              </NavLink>
              <div className="navbar__user">
                <div className="navbar__avatar">{user.name.charAt(0)}</div>
                <span className="navbar__name">{user.name}</span>
                <button className="navbar__logout" onClick={handleLogout}>
                  Déconnexion
                </button>
              </div>
            </>
          ) : (
            <Link to="/login" className="navbar__btn">
              Se connecter
            </Link>
          )}
        </div>

        <button className="navbar__burger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
