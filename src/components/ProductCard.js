import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import RiskBadge from './RiskBadge';
import { PortfolioContext } from '../contexts/PortfolioContext';
import './ProductCard.css';

function ProductCard({ product, isInPortfolio = false }) {
  const [isHovered, setIsHovered] = useState(false);
  const [buttonState, setButtonState] = useState('default');
  const { addToPortfolio } = useContext(PortfolioContext);

  const getCategoryIcon = (category) => {
    const icons = {
      savings: '🏦',
      investment: '📈',
      insurance: '🛡️',
      crypto: '₿'
    };
    return icons[category] || '💰';
  };

  const getLiquidityIcon = (liquidity) => {
    const icons = {
      easy: '💧',
      moderate: '⏳',
      locked: '🔒'
    };
    return icons[liquidity] || '💧';
  };

  const handleAddToPortfolio = () => {
    addToPortfolio(product, product.minInvestment);
    setButtonState('added');
    setTimeout(() => setButtonState('default'), 2000);
  };

  return (
    <div 
      className={`product-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-card-header">
        <span className="product-category-badge">
          {getCategoryIcon(product.category)} {product.category}
        </span>
        <RiskBadge riskLevel={product.riskLevel} />
      </div>
      
      <h3 className="product-name">{product.name}</h3>
      <p className="product-description">{product.description.substring(0, 80)}...</p>
      
      <div className="product-stats">
        <div className="stat">
          <span className="stat-label">Expected Return</span>
          <span className="stat-value return-value">{product.expectedReturn}%</span>
        </div>
        <div className="stat">
          <span className="stat-label">Min Investment</span>
          <span className="stat-value">₨{product.minInvestment.toLocaleString()}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Liquidity</span>
          <span className="stat-value">{getLiquidityIcon(product.liquidity)} {product.liquidity}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Time Horizon</span>
          <span className="stat-value">{product.timeHorizon}</span>
        </div>
      </div>

      <div className="product-card-actions">
        <Link to={`/product/${product.id}`} className="btn-details">
          View Details
        </Link>
        <button 
          className={`btn-add ${buttonState === 'added' ? 'added' : ''}`}
          onClick={handleAddToPortfolio}
          disabled={isInPortfolio}
        >
          {buttonState === 'added' ? '✓ Added' : (isInPortfolio ? 'In Portfolio' : 'Add to Portfolio')}
        </button>
      </div>

      {isHovered && (
        <div className="details-overlay">
          <div className="overlay-content">
            <p>📊 <strong>Risk-Adjusted Return:</strong> {(product.expectedReturn * 0.8).toFixed(1)}%</p>
            <p>⏰ <strong>Suggested Hold:</strong> {product.timeHorizon === 'short' ? '1-2 years' : product.timeHorizon === 'medium' ? '3-5 years' : '5+ years'}</p>
            <p>💡 <strong>Best for:</strong> {product.riskLevel === 'low' ? 'Capital preservation' : product.riskLevel === 'high' ? 'Growth seeking' : 'Balanced growth'}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductCard;