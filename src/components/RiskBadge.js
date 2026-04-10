import React from 'react';
import './RiskBadge.css';

function RiskBadge({ riskLevel, size = 'medium' }) {
  const getRiskColor = () => {
    switch(riskLevel) {
      case 'low': return 'low';
      case 'medium': return 'medium';
      case 'high': return 'high';
      default: return 'low';
    }
  };

  const getRiskLabel = () => {
    switch(riskLevel) {
      case 'low': return 'Low Risk';
      case 'medium': return 'Medium Risk';
      case 'high': return 'High Risk';
      default: return riskLevel;
    }
  };

  return (
    <div className={`risk-badge risk-${getRiskColor()} risk-${size}`}>
      {getRiskLabel()}
    </div>
  );
}

export default RiskBadge;