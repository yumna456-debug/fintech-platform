import React, { useState } from 'react';
import './PortfolioItem.css';

function PortfolioItem({ item, onRemove, onUpdateAmount }) {
  const [amount, setAmount] = useState(item.allocatedAmount);

  const handleAmountChange = (e) => {
    const newAmount = Number(e.target.value);
    setAmount(newAmount);
    onUpdateAmount(item.product.id, newAmount);
  };

  return (
    <div className="portfolio-item">
      <div className="portfolio-item-info">
        <h4>{item.product.name}</h4>
        <span className="category-badge">{item.product.category}</span>
        <span className={`risk-badge risk-${item.product.riskLevel}`}>{item.product.riskLevel} risk</span>
      </div>
      <div className="portfolio-item-details">
        <div className="detail">
          <label>Expected Return: {item.product.expectedReturn}%</label>
        </div>
        <div className="detail">
          <label>Allocated Amount (₨):</label>
          <input
            type="number"
            value={amount}
            onChange={handleAmountChange}
            min={item.product.minInvestment}
            step="1000"
          />
        </div>
        <button onClick={() => onRemove(item.product.id)} className="btn-remove">
          Remove
        </button>
      </div>
    </div>
  );
}

export default PortfolioItem;