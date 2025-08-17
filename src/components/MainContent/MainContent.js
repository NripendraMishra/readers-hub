import React from 'react';
import './MainContent.css';
import ArticleList from '../ArticleList/ArticleList';
import Sidebar from '../Sidebar/Sidebar';

const MainContent = ({ searchTerm }) => {
  return (
    <main className="main-content">
      <div className="container">
        <div className="content-wrapper">
          <div className="main-column">
            <ArticleList searchTerm={searchTerm} />
          </div>
          <div className="sidebar-column">
            <Sidebar />
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
