import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPostById, updatePost } from '../services/api';
import Spinner from '../components/Spinner';

const CATEGORIES = ['Général', 'React', 'Node.js', 'JavaScript', 'CSS', 'IA', 'Base de données'];

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form,    setForm]    = useState({ title: '', content: '', author: '', category: 'Général' });
  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await getPostById(id);
        const { title, content, author, category } = res.data;
        setForm({ title, content, author, category });
      } catch {
        setError('Article introuvable.');
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [id]);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setSaving(true);
      setError(null);
      await updatePost(id, form);
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de la modification.');
      setSaving(false);
    }
  }

  if (loading) return <div className="content"><Spinner /></div>;

  return (
    <div className="content">
      <Link to={`/posts/${id}`} className="back-btn">← Retour à l'article</Link>

      <div className="post-form fade-up">
        <h1 className="post-form__title">✏️ Modifier l'article</h1>
        <p className="post-form__sub">Les modifications seront sauvegardées dans MongoDB.</p>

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
            <input className="form__input" type="text" name="author" value={form.author} onChange={handleChange} />
          </div>

          <div className="form__group">
            <label className="form__label">Contenu *</label>
            <textarea
              className="form__textarea form__textarea--large"
              name="content"
              value={form.content}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form__actions">
            <Link to={`/posts/${id}`} className="btn btn--outline-dark">Annuler</Link>
            <button type="submit" className="btn btn--primary" disabled={saving}>
              {saving ? '⏳ Enregistrement...' : 'Enregistrer les modifications →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPost;
