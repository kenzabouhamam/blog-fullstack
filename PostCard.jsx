import React from 'react';
import { Link } from 'react-router-dom';

function PostCard({ post, index }) {
  const date = new Date(post.createdAt).toLocaleDateString('fr-FR', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <article className="post-card fade-up" style={{ animationDelay: `${index * 0.06}s` }}>
      <div className="post-card__top">
        <span className="post-card__cat">{post.category}</span>
        <span className="post-card__time">⏱ {post.readTime}</span>
      </div>
      <h2 className="post-card__title">
        <Link to={`/posts/${post._id}`}>{post.title}</Link>
      </h2>
      <p className="post-card__excerpt">
        {post.content.substring(0, 130)}...
      </p>
      <div className="post-card__footer">
        <div className="post-card__author">
          <div className="post-card__avatar">{post.author.charAt(0)}</div>
          <div>
            <p className="post-card__author-name">{post.author}</p>
            <p className="post-card__date">{date}</p>
          </div>
        </div>
        <Link to={`/posts/${post._id}`} className="post-card__link">Lire →</Link>
      </div>
    </article>
  );
}

export default PostCard;
