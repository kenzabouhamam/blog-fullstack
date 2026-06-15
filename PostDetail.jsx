import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPostById, deletePost } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

function Stars({ rate }) {
  return (
    <div className="stars">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < Math.round(rate) ? 'star star--on' : 'star star--off'}>★</span>
      ))}
    </div>
  );
}

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post,    setPost]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await getPostById(id);
        setPost(res.data);
      } catch {
        setError('Article introuvable.');
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [id]);

  async function handleDelete() {
    if (!window.confirm('Supprimer cet article définitivement ?')) return;
    try {
      setDeleting(true);
      await deletePost(id);
      navigate('/');
    } catch {
      setError('Erreur lors de la suppression.');
      setDeleting(false);
    }
  }

  if (loading) return <div className="content"><Spinner /></div>;
  if (error)   return <div className="content"><div className="alert alert--error">{error}</div></div>;

  const date = new Date(post.createdAt).toLocaleDateString('fr-FR', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="content">
      <Link to="/" className="back-btn">← Retour aux articles</Link>

      <article className="post-full fade-up">
        <div className="post-full__meta">
          <span className="post-card__cat">{post.category}</span>
          <span className="post-full__date">{date}</span>
          <span className="post-full__read">⏱ {post.readTime} de lecture</span>
        </div>

        <h1 className="post-full__title">{post.title}</h1>

        <div className="post-full__author">
          <div className="post-card__avatar">{post.author.charAt(0)}</div>
          <div>
            <p className="post-card__author-name">{post.author}</p>
            <p className="post-card__date">Publié le {date}</p>
          </div>
        </div>

        <div className="post-full__content">
          {post.content.split('\n').filter(p => p.trim()).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Actions — visibles uniquement si connecté */}
        {user && (
          <div className="post-full__actions">
            <Link to={`/posts/${post._id}/edit`} className="btn btn--edit">
              ✏️ Modifier
            </Link>
            <button
              className="btn btn--delete"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? '⏳ Suppression...' : '🗑️ Supprimer'}
            </button>
          </div>
        )}
      </article>

      <div className="post-nav">
        <Link to="/" className="btn btn--outline-dark">← Tous les articles</Link>
        {user && <Link to="/new" className="btn btn--primary">✏️ Écrire un article</Link>}
      </div>
    </div>
  );
}

export default PostDetail;
