import React, { useState, useEffect } from 'react';
import { FiDownload } from 'react-icons/fi';
import { BsMoonStars, BsSun } from 'react-icons/bs';

const Navbar = ({ toggleTheme, isDark }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'glass' : ''}`}>
      <div className="nav-container container">
        <a href="#hero" className="logo">
          <span className="text-gradient">&lt;</span>
          Debajyoti
          <span className="text-gradient">/&gt;</span>
        </a>
        
        <ul className="nav-links" style={{ zIndex: 10 }}>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {isDark ? <BsSun size={20} /> : <BsMoonStars size={20} />}
          </button>
          
          <a href="/Debajyoti_Das_Resume.pdf" download="Debajyoti_Das_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary nav-resume-btn" style={{ zIndex: 10 }}>
            Download CV <FiDownload />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
