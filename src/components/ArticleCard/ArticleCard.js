import React from 'react';
import './ArticleCard.css';

const ArticleCard = ({ article, index }) => {
  return (
    <article className="article-card">
      <div className="article-content">
        <div className="article-header">
          <div className="article-number">
            <span className="number">{String(index).padStart(2, '0')}</span>
          </div>
          <div className="author-info">
            <div className="author-avatar">
              <div className="avatar-placeholder">
                {article.author.charAt(0)}
              </div>
            </div>
            <div className="author-details">
              <span className="author-name">{article.author}</span>
            </div>
          </div>
        </div>
        
        <div className="article-body">
          <h3 className="article-title">
            <a href={`/article/${article.id}`} className="article-link">
              {article.title}
            </a>
          </h3>
          <p className="article-excerpt">{article.excerpt}</p>
        </div>
        
        <div className="article-footer">
          <div className="article-meta">
            <span className="publish-date">{article.publishDate}</span>
            <span className="meta-divider">·</span>
            <span className="read-time">{article.readTime}</span>
            <span className="meta-divider">·</span>
            <span className="category">{article.category}</span>
          </div>
          <div className="article-actions">
            <button className="action-btn clap-btn" title="Clap for this article">
              <span className="clap-icon">👏</span>
              <span className="clap-count">{article.claps}</span>
            </button>
            <button className="action-btn bookmark-btn" title="Bookmark this article">
              <span className="bookmark-icon">🔖</span>
            </button>
            <button className="action-btn share-btn" title="Share this article">
              <span className="share-icon">↗</span>
            </button>
          </div>
        </div>
      </div>
      
      {article.image && (
        <div className="article-image">
          <img src={article.image} alt={article.title} />
        </div>
      )}
    </article>
  );
};

export default ArticleCard;
