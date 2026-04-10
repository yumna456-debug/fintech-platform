import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PortfolioContext } from '../contexts/PortfolioContext';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const { portfolio } = useContext(PortfolioContext);
  const portfolioCount = portfolio.items.length;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          FinTech<span>Platform</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/products" className={`nav-link ${isActive('/products') ? 'active' : ''}`}>
            Products
          </Link>
          <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
            Profile
          </Link>
          <Link to="/recommendations" className={`nav-link ${isActive('/recommendations') ? 'active' : ''}`}>
            Recommendations
          </Link>
          <Link to="/portfolio" className={`nav-link portfolio-link ${isActive('/portfolio') ? 'active' : ''}`}>
            Portfolio
            {portfolioCount > 0 && <span className="portfolio-badge">{portfolioCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;