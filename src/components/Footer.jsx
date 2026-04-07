import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      padding: '2rem 5%', 
      textAlign: 'center', 
      borderTop: '1px solid var(--glass-border)',
      background: 'var(--bg-secondary)',
      marginTop: 'auto'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <a href="#hero" className="logo" style={{ fontSize: '1.2rem' }}>
          <span className="text-gradient">&lt;</span>
          Debajyoti
          <span className="text-gradient">/&gt;</span>
        </a>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} Debajyoti Das. All rights reserved.
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
          Built with React & Framer Motion
        </p>
      </div>
    </footer>
  );
};

export default Footer;
