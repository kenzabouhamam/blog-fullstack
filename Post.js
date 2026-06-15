const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Le contenu est obligatoire'],
      trim: true,
    },
    author: {
      type: String,
      default: 'Bouhamam Kenza',
      trim: true,
    },
    category: {
      type: String,
      default: 'Général',
      enum: ['Général', 'React', 'Node.js', 'JavaScript', 'CSS', 'IA', 'Base de données'],
    },
    readTime: {
      type: String,
      default: '1 min',
    },
  },
  { timestamps: true }
);

// Calcul automatique du temps de lecture
postSchema.pre('save', function (next) {
  const words = this.content.split(' ').length;
  this.readTime = Math.max(1, Math.ceil(words / 200)) + ' min';
  next();
});

module.exports = mongoose.model('Post', postSchema);
