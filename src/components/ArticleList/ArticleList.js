import React from 'react';
import './ArticleList.css';
import ArticleCard from '../ArticleCard/ArticleCard';

const ArticleList = ({ searchTerm }) => {
  // Mock data for articles
  const articles = [
    {
      id: 1,
      title: "The Future of Web Development: Trends to Watch in 2025",
      excerpt: "Exploring the latest trends and technologies shaping the future of web development, from AI integration to progressive web apps.",
      author: "Sarah Johnson",
      readTime: "8 min read",
      publishDate: "Jan 15",
      category: "Technology",
      claps: 245,
      image: null
    },
    {
      id: 2,
      title: "Building Sustainable Communities Through Technology",
      excerpt: "How modern technology is helping communities around the world become more sustainable and connected.",
      author: "Michael Chen",
      readTime: "6 min read",
      publishDate: "Jan 14",
      category: "Sustainability",
      claps: 156,
      image: null
    },
    {
      id: 3,
      title: "The Art of Minimalist Design: Less is More",
      excerpt: "Discovering how minimalist design principles can improve user experience and create more impactful digital products.",
      author: "Emma Rodriguez",
      readTime: "5 min read",
      publishDate: "Jan 13",
      category: "Design",
      claps: 198,
      image: null
    },
    {
      id: 4,
      title: "Understanding Machine Learning: A Beginner's Guide",
      excerpt: "Breaking down complex machine learning concepts into digestible explanations for newcomers to the field.",
      author: "David Park",
      readTime: "12 min read",
      publishDate: "Jan 12",
      category: "AI & Machine Learning",
      claps: 342,
      image: null
    },
    {
      id: 5,
      title: "Remote Work Revolution: Adapting to the New Normal",
      excerpt: "How companies and individuals are adapting to remote work culture and creating productive distributed teams.",
      author: "Lisa Thompson",
      readTime: "7 min read",
      publishDate: "Jan 11",
      category: "Work & Career",
      claps: 289,
      image: null
    }
  ];

  // Filter articles by search term
  const filtered = searchTerm
    ? articles.filter(a =>
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : articles;

  return (
    <section className="article-list">
      <div className="section-header">
        <div className="trending-badge">
          <span className="trending-icon">📈</span>
          <span className="trending-text">
            {searchTerm ? `Search results for "${searchTerm}"` : "Trending on Reader's Hub"}
          </span>
        </div>
        {searchTerm && (
          <div className="search-info">
            {filtered.length} article{filtered.length !== 1 ? 's' : ''} found
          </div>
        )}
      </div>
      
      <div className="articles-grid">
        {filtered.length > 0 ? (
          filtered.map((article, index) => (
            <ArticleCard 
              key={article.id} 
              article={article} 
              index={index + 1}
            />
          ))
        ) : (
          <div className="no-results">No articles found.</div>
        )}
      </div>
      
      <div className="load-more">
        <button className="btn btn-outline">Load more articles</button>
      </div>
    </section>
  );
};

export default ArticleList;
