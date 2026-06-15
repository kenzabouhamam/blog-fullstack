const Post = require('../models/Post');

// GET /api/posts — tous les articles
async function getAllPosts(req, res) {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/posts/:id — un article
async function getPostById(req, res) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Article introuvable' });
    res.json(post);
  } catch (err) {
    res.status(404).json({ error: 'ID invalide' });
  }
}

// POST /api/posts — créer (protégé)
async function createPost(req, res) {
  try {
    const { title, content, author, category } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Titre et contenu obligatoires' });
    }
    const post = await Post.create({ title, content, author, category });
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// PUT /api/posts/:id — modifier (protégé)
async function updatePost(req, res) {
  try {
    const { title, content, author, category } = req.body;
    const words    = content ? content.split(' ').length : 0;
    const readTime = Math.max(1, Math.ceil(words / 200)) + ' min';

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content, author, category, readTime },
      { new: true, runValidators: true }
    );

    if (!post) return res.status(404).json({ error: 'Article introuvable' });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// DELETE /api/posts/:id — supprimer (protégé)
async function deletePost(req, res) {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: 'Article introuvable' });
    res.json({ message: 'Article supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
