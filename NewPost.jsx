import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createPost } from '../services/api';

const CATEGORIES = ['Général', 'React', 'Node.js', 'JavaScript', 'CSS', 'IA', 'Base de données'];

function NewPost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', content: '', author: 'Bouhamam Kenza', category: 'Général',
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.content) {
      setError('Le titre et le contenu sont obligatoires.');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const res = await createPost(form);
      navigate(`/posts/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de la création.');
      setLoading(false);
    }
  }

  return (
    <div className="content">
      <Link to="/" className="back-btn">← Retour aux articles</Link>

      <div className="post-form fade-up">
        <h1 className="post-form__title">✏️ Nouvel article</h1>
        <p className="post-form__sub">Partage tes connaissances — sauvegardé dans MongoDB !</p>

        {error && <div className="alert alert--error">{error}</div>}

        <form className="form" onSubmit={handleSubmit}>
          <div className="form__row">
            <div className="form__group">
              <label className="form__label">Titre *</label>
              <input
                className="form__input"
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Titre de l'article..."
                required
              />
            </div>
            <div className="form__group">
              <label className="form__label">Catégorie</label>
              <select className="form__input" name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          <div className="form__group">
            <label className="form__label">Auteur</label>
            <input
              className="form__input"
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
            />
          </div>

          <div className="form__group">
            <label className="form__label">Contenu *</label>
            <textarea
              className="form__textarea form__textarea--large"
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Écris ton article ici..."
              required
            />
          </div>

          <div className="form__actions">
            <Link to="/" className="btn btn--outline-dark">Annuler</Link>
            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? '⏳ Publication...' : 'Publier l\'article →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NewPost;
