import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  const discoverTopics = [
    'Programming', 'Data Science', 'Technology', 'Self Improvement', 
    'Writing', 'Relationships', 'Machine Learning', 'Productivity',
    'Politics', 'Cryptocurrency'
  ];

  const whoToFollow = [
    { name: 'TechCrunch', description: 'Technology news and insights', followers: '2.1M' },
    { name: 'Harvard Business Review', description: 'Management and leadership', followers: '1.8M' },
    { name: 'UX Planet', description: 'User experience design', followers: '967K' },
    { name: 'The Startup', description: 'Entrepreneurship and innovation', followers: '754K' },
    { name: 'Better Programming', description: 'Software development', followers: '589K' }
  ];

  const recentlyViewed = [
    'The Future of Remote Work',
    'Building Scalable APIs',
    'Understanding React Hooks',
    'Design Thinking Process'
  ];

  return (
    <aside className="sidebar">
      {/* Discover Topics */}
      <section className="sidebar-section">
        <h3 className="sidebar-title">Discover more of what matters to you</h3>
        <div className="topics-grid">
          {discoverTopics.map((topic, index) => (
            <a key={index} href={`/topic/${topic.toLowerCase().replace(' ', '-')}`} className="topic-tag">
              {topic}
            </a>
          ))}
        </div>
        <a href="/topics" className="see-more-link">See more topics</a>
      </section>

      {/* Who to Follow */}
      <section className="sidebar-section">
        <h3 className="sidebar-title">Who to follow</h3>
        <div className="follow-list">
          {whoToFollow.slice(0, 3).map((user, index) => (
            <div key={index} className="follow-item">
              <div className="follow-avatar">
                <div className="avatar-placeholder">
                  {user.name.charAt(0)}
                </div>
              </div>
              <div className="follow-info">
                <h4 className="follow-name">{user.name}</h4>
                <p className="follow-description">{user.description}</p>
                <span className="follow-stats">{user.followers} followers</span>
              </div>
              <button className="btn btn-outline btn-small">Follow</button>
            </div>
          ))}
        </div>
        <a href="/suggestions" className="see-more-link">See more suggestions</a>
      </section>

      {/* Recently Viewed */}
      <section className="sidebar-section">
        <h3 className="sidebar-title">Recently saved</h3>
        <div className="recent-list">
          {recentlyViewed.map((title, index) => (
            <a key={index} href={`/article/${title.toLowerCase().replace(/\s+/g, '-')}`} className="recent-item">
              <span className="recent-title">{title}</span>
            </a>
          ))}
        </div>
        <a href="/me/list" className="see-more-link">See all saved articles</a>
      </section>

      {/* Footer Links */}
      <section className="sidebar-section sidebar-footer">
        <div className="footer-links">
          <a href="/help">Help</a>
          <a href="/status">Status</a>
          <a href="/writers">Writers</a>
          <a href="/blog">Blog</a>
          <a href="/careers">Careers</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/about">About</a>
          <a href="/text-to-speech">Text to speech</a>
        </div>
      </section>
    </aside>
  );
};

export default Sidebar;
