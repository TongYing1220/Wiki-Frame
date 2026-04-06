import React, { useState } from 'react';
import BackToTop from './BackToTop';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={menuOpen ? 'menu-open' : ''} style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      zIndex: 1000
    }}>
      <h1>iGEM Team Wiki</h1>
      <nav>
        <ul style={{
          listStyle: 'none',
          margin: 0,
          padding: 0
        }}>
          <li><a href="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</a></li>
          <li><a href="/about" style={{ textDecoration: 'none', color: 'inherit' }}>About</a></li>
          <li><a href="/project" style={{ textDecoration: 'none', color: 'inherit' }}>Project</a></li>
          <li><a href="/design" style={{ textDecoration: 'none', color: 'inherit' }}>Design</a></li>
          <li><a href="/model" style={{ textDecoration: 'none', color: 'inherit' }}>Model</a></li>
          <li><a href="/results" style={{ textDecoration: 'none', color: 'inherit' }}>Results</a></li>
          <li><a href="/parts" style={{ textDecoration: 'none', color: 'inherit' }}>Parts</a></li>
          <li><a href="/safety" style={{ textDecoration: 'none', color: 'inherit' }}>Safety</a></li>
          <li><a href="/human-practice" style={{ textDecoration: 'none', color: 'inherit' }}>Human Practice</a></li>
          <li><a href="/collaborations" style={{ textDecoration: 'none', color: 'inherit' }}>Collaborations</a></li>
          <li><a href="/notebook" style={{ textDecoration: 'none', color: 'inherit' }}>Notebook</a></li>
          <li><a href="/awards" style={{ textDecoration: 'none', color: 'inherit' }}>Awards</a></li>
        </ul>
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} style={{
          display: 'none',
          background: 'none',
          border: 'none',
          fontSize: '24px',
          cursor: 'pointer',
          color: 'inherit'
        }}>
          ☰
        </button>
        <BackToTop />
      </div>
    </header>
  );
};

export default Header;