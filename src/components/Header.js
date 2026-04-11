import React, { useState } from 'react';
import { Link } from 'react-router-dom';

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
          padding: 0,
          display: 'flex',
          gap: '18px',
          flexWrap: 'wrap'
        }}>
          <li><Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link></li>
          <li><Link to="/about" style={{ textDecoration: 'none', color: 'inherit' }}>About</Link></li>
          <li><Link to="/project" style={{ textDecoration: 'none', color: 'inherit' }}>Project</Link></li>
          <li><Link to="/design" style={{ textDecoration: 'none', color: 'inherit' }}>Design</Link></li>
          <li><Link to="/model" style={{ textDecoration: 'none', color: 'inherit' }}>Model</Link></li>
          <li><Link to="/results" style={{ textDecoration: 'none', color: 'inherit' }}>Results</Link></li>
          <li><Link to="/parts" style={{ textDecoration: 'none', color: 'inherit' }}>Parts</Link></li>
          <li><Link to="/safety" style={{ textDecoration: 'none', color: 'inherit' }}>Safety</Link></li>
          <li><Link to="/human-practice" style={{ textDecoration: 'none', color: 'inherit' }}>Human Practice</Link></li>
          <li><Link to="/collaborations" style={{ textDecoration: 'none', color: 'inherit' }}>Collaborations</Link></li>
          <li><Link to="/notebook" style={{ textDecoration: 'none', color: 'inherit' }}>Notebook</Link></li>
          <li><Link to="/awards" style={{ textDecoration: 'none', color: 'inherit' }}>Awards</Link></li>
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
      </div>
    </header>
  );
};

export default Header;