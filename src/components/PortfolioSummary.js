import React from 'react';
import './PortfolioSummary.css';

function PortfolioSummary({ portfolio }) {
  const { totalInvested, weightedReturn, riskDistribution, categoryDistribution } = portfolio;

  return (
    <div className="portfolio-summary">
      <h3>Portfolio Summary</h3>
      
      <div className="summary-card">
        <div className="summary-item">
          <span>Total Invested:</span>
          <strong>₨{totalInvested.toLocaleString()}</strong>
        </div>
        <div className="summary-item">
          <span>Weighted Return:</span>
          <strong className={weightedReturn >= 0 ? 'positive' : 'negative'}>
            {weightedReturn.toFixed(2)}%
          </strong>
        </div>
      </div>

      <h4>Risk Distribution</h4>
      <div className="risk-distribution">
        <div className="risk-bar">
          <div className="risk-segment low" style={{ width: `${riskDistribution.low}%` }}>
            {riskDistribution.low > 10 && `${riskDistribution.low.toFixed(0)}%`}
          </div>
          <div className="risk-segment medium" style={{ width: `${riskDistribution.medium}%` }}>
            {riskDistribution.medium > 10 && `${riskDistribution.medium.toFixed(0)}%`}
          </div>
          <div className="risk-segment high" style={{ width: `${riskDistribution.high}%` }}>
            {riskDistribution.high > 10 && `${riskDistribution.high.toFixed(0)}%`}
          </div>
        </div>
        <div className="risk-labels">
          <span>Low: {riskDistribution.low.toFixed(1)}%</span>
          <span>Medium: {riskDistribution.medium.toFixed(1)}%</span>
          <span>High: {riskDistribution.high.toFixed(1)}%</span>
        </div>
      </div>

      <h4>Category Distribution</h4>
      <div className="category-distribution">
        {Object.entries(categoryDistribution).map(([cat, value]) => (
          value > 0 && (
            <div key={cat} className="category-item">
              <span>{cat}:</span>
              <div className="category-bar">
                <div className="category-fill" style={{ width: `${value}%` }}></div>
              </div>
              <span>{value.toFixed(1)}%</span>
            </div>
          )
        ))}
      </div>
    </div>
  );
}

export default PortfolioSummary;