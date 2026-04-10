import React, { useState } from 'react';
import './FilterPanel.css';

function FilterPanel({ filters, onFilterChange, productCount }) {
  const [minReturn, setMinReturn] = useState(filters.minReturn || 0);
  const [maxReturn, setMaxReturn] = useState(filters.maxReturn || 30);
  const [budget, setBudget] = useState(filters.budget || 100000);

  const handleRiskChange = (risk) => {
    const newRisks = filters.riskLevel.includes(risk)
      ? filters.riskLevel.filter(r => r !== risk)
      : [...filters.riskLevel, risk];
    onFilterChange({ ...filters, riskLevel: newRisks });
  };

  const handleCategoryChange = (category) => {
    const newCategories = filters.category.includes(category)
      ? filters.category.filter(c => c !== category)
      : [...filters.category, category];
    onFilterChange({ ...filters, category: newCategories });
  };

  const handleReturnChange = () => {
    onFilterChange({ ...filters, minReturn, maxReturn });
  };

  return (
    <div className="filter-panel">
      <h3>Filter Products</h3>
      <p className="filter-result-count">{productCount} products found</p>

      <div className="filter-section">
        <label>Risk Level</label>
        <div className="filter-options">
          {['low', 'medium', 'high'].map(risk => (
            <label key={risk} className="filter-checkbox">
              <input
                type="checkbox"
                checked={filters.riskLevel.includes(risk)}
                onChange={() => handleRiskChange(risk)}
              />
              <span className={`risk-${risk}`}>{risk.charAt(0).toUpperCase() + risk.slice(1)}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label>Category</label>
        <div className="filter-options">
          {['savings', 'investment', 'insurance', 'crypto'].map(cat => (
            <label key={cat} className="filter-checkbox">
              <input
                type="checkbox"
                checked={filters.category.includes(cat)}
                onChange={() => handleCategoryChange(cat)}
              />
              <span>{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label>Expected Return Range (%)</label>
        <div className="range-inputs">
          <input
            type="number"
            value={minReturn}
            onChange={(e) => setMinReturn(Number(e.target.value))}
            onBlur={handleReturnChange}
            placeholder="Min %"
            className="range-input"
          />
          <span>to</span>
          <input
            type="number"
            value={maxReturn}
            onChange={(e) => setMaxReturn(Number(e.target.value))}
            onBlur={handleReturnChange}
            placeholder="Max %"
            className="range-input"
          />
        </div>
      </div>

      <div className="filter-section">
        <label>Liquidity Preference</label>
        <select
          value={filters.liquidity}
          onChange={(e) => onFilterChange({ ...filters, liquidity: e.target.value })}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="easy">Easy Access</option>
          <option value="moderate">Moderate Flexibility</option>
          <option value="locked">Locked</option>
        </select>
      </div>

      <div className="filter-section">
        <label>Time Horizon</label>
        <select
          value={filters.timeHorizon}
          onChange={(e) => onFilterChange({ ...filters, timeHorizon: e.target.value })}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="short">Short (1-2 years)</option>
          <option value="medium">Medium (3-5 years)</option>
          <option value="long">Long (5+ years)</option>
        </select>
      </div>

      <div className="filter-section">
        <label>Maximum Investment (₨)</label>
        <input
          type="number"
          value={budget}
          onChange={(e) => {
            setBudget(Number(e.target.value));
            onFilterChange({ ...filters, budget: Number(e.target.value) });
          }}
          className="budget-input"
        />
      </div>

      <button 
        className="clear-filters"
        onClick={() => onFilterChange({
          riskLevel: [],
          category: [],
          minReturn: 0,
          maxReturn: 30,
          liquidity: 'all',
          timeHorizon: 'all',
          budget: 100000
        })}
      >
        Clear All Filters
      </button>
    </div>
  );
}

export default FilterPanel;