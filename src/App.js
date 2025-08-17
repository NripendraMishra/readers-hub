import React from 'react';
import './App.css';
import { useState } from 'react';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import MainContent from './components/MainContent/MainContent';
import Footer from './components/Footer/Footer';

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <div className="App">
      <Header />
      <HeroSection onSearch={setSearchTerm} />
      <MainContent searchTerm={searchTerm} />
      <Footer />
    </div>
  );
}

export default App;
