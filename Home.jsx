import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import Spinner from '../components/Spinner';

const CATEGORIES = ['Tous', 'Général', 'React', 'Node.js', 'JavaScript', 'CSS', 'IA', 'Base de données'];

function Home() {
  const { user } = useAuth();
  const [posts,    setPosts]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);
  const [category, setCategory] = useState('Tous');
  const [search,   setSearch]   = useState('');

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await getAllPosts();
        setPosts(res.data);
      } catch {
        setError('Impossible de charger les articles.');
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const filtered = posts.filter(p => {
    const matchCat    = category === 'Tous' || p.category === category;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                        p.content.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__badge">📝 Blog Tech · MongoDB + JWT</div>
        <h1 className="fade-up">Le Blog de<br /><span>Kenza</span></h1>
        <p className="hero__sub fade-up delay-1">
          Développement web, IA, algorithmes et retours d'expérience
          d'une étudiante en master informatique à l'USTHB.
        </p>
        <div className="hero__ctas fade-up delay-2">
          {user ? (
            <Link to="/new" className="btn btn--primary">✏️ Écrire un article</Link>
          ) : (
            <Link to="/login" className="btn btn--primary">Se connecter pour écrire</Link>
          )}
        </div>
      </section>

      {/* CONTENU */}
      <div className="content">

        {/* SEARCH + FILTERS */}
        <div className="filters">
          <input
            className="search-input"
            type="text"
            placeholder="🔍 Rechercher un article..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="filter-cats">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${category === cat ? 'filter-btn--active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="section-label">
          {filtered.length} article{filtered.length !== 1 ? 's' : ''}
        </p>

        {loading && <Spinner text="Chargement des articles..." />}

        {error && <div className="alert alert--error">{error}</div>}

        {!loading && !error && filtered.length === 0 && (
          <div className="empty">
            <p>Aucun article trouvé.</p>
            {user && <Link to="/new" className="btn btn--primary" style={{ marginTop: '1rem' }}>Écrire le premier ✏️</Link>}
          </div>
        )}

        {!loading && !error && (
          <div className="posts-grid">
            {filtered.map((post, i) => (
              <PostCard key={post._id} post={post} index={i} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
