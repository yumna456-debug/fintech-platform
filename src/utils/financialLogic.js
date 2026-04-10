export const generateDecisionInsight = (product) => {
  const insights = [];
  
  if (product.riskLevel === 'low') {
    insights.push("✅ Suitable for conservative investors prioritizing capital preservation and steady returns.");
  } else if (product.riskLevel === 'medium') {
    insights.push("⚖️ Balanced option for moderate risk tolerance, offering growth potential with controlled volatility.");
  } else if (product.riskLevel === 'high') {
    insights.push("🚀 Best for aggressive investors comfortable with significant price fluctuations for higher returns.");
  }
  
  if (product.liquidity === 'easy') {
    insights.push("💧 High liquidity - funds can be withdrawn anytime without penalties.");
  } else if (product.liquidity === 'moderate') {
    insights.push("⏳ Moderate liquidity - some restrictions on withdrawals may apply.");
  } else if (product.liquidity === 'locked') {
    insights.push("🔒 Locked liquidity - requires commitment; early withdrawal may incur significant penalties.");
  }
  
  if (product.timeHorizon === 'short') {
    insights.push("📅 Best for short-term goals (1-2 years). Lower returns but higher stability.");
  } else if (product.timeHorizon === 'medium') {
    insights.push("📊 Ideal for medium-term goals (3-5 years). Balanced growth potential.");
  } else if (product.timeHorizon === 'long') {
    insights.push("📈 Optimal when held for 5+ years to maximize compounding returns.");
  }
  
  if (product.category === 'savings') {
    insights.push("🏦 Safe haven for emergency funds and short-term savings goals.");
  } else if (product.category === 'investment') {
    insights.push("📊 Wealth building tool with professional management.");
  } else if (product.category === 'insurance') {
    insights.push("🛡️ Protection product that also builds value over time.");
  } else if (product.category === 'crypto') {
    insights.push("₿ High-risk, high-reward digital asset with potential for significant growth.");
  }
  
  return insights;
};

export const calculateProjectedReturn = (amount, annualReturn, years) => {
  return amount * Math.pow(1 + (annualReturn / 100), years);
};

export const getRiskColor = (riskLevel) => {
  switch(riskLevel) {
    case 'low': return '#27ae60';
    case 'medium': return '#f39c12';
    case 'high': return '#e74c3c';
    default: return '#7f8c8d';
  }
};

export const getLiquidityDescription = (liquidity) => {
  switch(liquidity) {
    case 'easy': return 'Instant access, no penalties';
    case 'moderate': return 'Access within days, small fees possible';
    case 'locked': return 'Locked for period, high early withdrawal fees';
    default: return 'Standard liquidity';
  }
};

export const calculateDiversificationScore = (portfolio) => {
  if (portfolio.items.length === 0) return 0;
  
  let score = 0;
  const riskDist = portfolio.riskDistribution;
  
  if (riskDist.high > 70) score -= 30;
  else if (riskDist.high > 50) score -= 15;
  else if (riskDist.high > 30) score -= 5;
  
  if (riskDist.low > 20 && riskDist.medium > 20 && riskDist.high > 20) score += 25;
  else if (riskDist.low > 30 && riskDist.medium > 30) score += 15;
  
  score += Math.min(portfolio.items.length * 5, 30);
  
  return Math.min(Math.max(score, 0), 100);
};