import React from 'react';
import '../styles/Header.css';

type HeaderProps = {
  title?: string;
};

const Header: React.FC<HeaderProps> = ({ title = 'Showroom' }) => {
  return (
    <header className="app-header" style={{ padding: '1rem 2rem', borderBottom: '1px solid #e6e6e6' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
  <div className="brand">{title}</div>
        <nav>
          {/* Placeholder nav - add links as needed */}
          <a href="#" style={{ marginRight: 12, color: '#333', textDecoration: 'none' }}>Home</a>
          <a href="#" style={{ color: '#333', textDecoration: 'none' }}>Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
