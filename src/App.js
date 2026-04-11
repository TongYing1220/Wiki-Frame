import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import About from './pages/About';
import Project from './pages/Project';
import Design from './pages/Design';
import Model from './pages/Model';
import Results from './pages/Results';
import Parts from './pages/Parts';
import Safety from './pages/Safety';
import HumanPractice from './pages/HumanPractice';
import Collaborations from './pages/Collaborations';
import Notebook from './pages/Notebook';
import Awards from './pages/Awards';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = isDarkMode ? 'theme-dark' : 'theme-light';
  }, [isDarkMode]);

  useEffect(() => {
    document.body.className = 'theme-light';
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <Router>
      <Header />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/design" element={<Design />} />
          <Route path="/model" element={<Model />} />
          <Route path="/results" element={<Results />} />
          <Route path="/parts" element={<Parts />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/human-practice" element={<HumanPractice />} />
          <Route path="/collaborations" element={<Collaborations />} />
          <Route path="/notebook" element={<Notebook />} />
          <Route path="/awards" element={<Awards />} />
        </Routes>
      </div>
      <Footer />
      <div className="floating-action-buttons">
        <BackToTop />
        <button type="button" onClick={toggleDarkMode} className="floating-action-button">
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </Router>
  );
}

export default App;