import React, { useContext } from 'react';
import { PortfolioContext } from '../contexts/PortfolioContext';
import PortfolioItem from '../components/PortfolioItem';
import PortfolioSummary from '../components/PortfolioSummary';
import './PortfolioPage.css';

function PortfolioPage() {
  const { portfolio, removeFromPortfolio, updateAllocation } = useContext(PortfolioContext);

  if (portfolio.items.length === 0) {
    return (
      <div className="portfolio-page">
        <div className="empty-portfolio">
          <h2>Your Portfolio is Empty</h2>
          <p>Start building your investment portfolio by adding products from the Products page.</p>
          <a href="/products" className="btn-browse">Browse Products →</a>
        </div>
      </div>
    );
  }

  const hasHighRiskWarning = portfolio.riskDistribution.high > 70;

  return (
    <div className="portfolio-page">
      <div className="portfolio-header">
        <h1>Your Investment Portfolio</h1>
        <p>Track and manage your investments</p>
      </div>

      {hasHighRiskWarning && (
        <div className="warning-banner">
          ⚠️ Warning: Your portfolio has {portfolio.riskDistribution.high.toFixed(1)}% in high-risk assets. 
          Consider diversifying with lower-risk products.
        </div>
      )}

      <div className="portfolio-layout">
        <div className="portfolio-items-section">
          <h2>Portfolio Items ({portfolio.items.length})</h2>
          <div className="portfolio-items-list">
            {portfolio.items.map(item => (
              <PortfolioItem key={item.product.id} item={item} onRemove={removeFromPortfolio} onUpdateAmount={updateAllocation} />
            ))}
          </div>
        </div>
        <div className="portfolio-summary-section">
          <PortfolioSummary portfolio={portfolio} />
        </div>
      </div>
    </div>
  );
}

export default PortfolioPage;