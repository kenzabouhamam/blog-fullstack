const express    = require('express');
const router     = express.Router();
const { getAllPosts, getPostById, createPost, updatePost, deletePost } = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

// Routes publiques
router.get('/',    getAllPosts);
router.get('/:id', getPostById);

// Routes protégées (JWT requis)
router.post('/',    protect, createPost);
router.put('/:id',  protect, updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;
