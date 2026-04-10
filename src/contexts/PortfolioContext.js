import React, { createContext, useState, useEffect } from 'react';

export const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState({
    items: [],
    totalInvested: 0,
    weightedReturn: 0,
    riskDistribution: { low: 0, medium: 0, high: 0 },
    categoryDistribution: { savings: 0, investment: 0, insurance: 0, crypto: 0 }
  });

  useEffect(() => {
    const savedPortfolio = localStorage.getItem('portfolio');
    if (savedPortfolio) {
      try {
        const parsed = JSON.parse(savedPortfolio);
        setPortfolio(parsed);
      } catch (e) {
        console.error('Failed to load portfolio', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('portfolio', JSON.stringify(portfolio));
  }, [portfolio]);

  const calculatePortfolioStats = (items) => {
    const total = items.reduce((sum, item) => sum + item.allocatedAmount, 0);
    
    if (total === 0) {
      return {
        totalInvested: 0,
        weightedReturn: 0,
        riskDistribution: { low: 0, medium: 0, high: 0 },
        categoryDistribution: { savings: 0, investment: 0, insurance: 0, crypto: 0 }
      };
    }

    let weightedReturnSum = 0;
    items.forEach(item => {
      weightedReturnSum += (item.allocatedAmount / total) * item.product.expectedReturn;
    });

    const riskDist = { low: 0, medium: 0, high: 0 };
    const categoryDist = { savings: 0, investment: 0, insurance: 0, crypto: 0 };
    
    items.forEach(item => {
      const risk = item.product.riskLevel;
      const category = item.product.category;
      riskDist[risk] += item.allocatedAmount;
      categoryDist[category] += item.allocatedAmount;
    });

    Object.keys(riskDist).forEach(key => {
      riskDist[key] = (riskDist[key] / total) * 100;
    });
    Object.keys(categoryDist).forEach(key => {
      categoryDist[key] = (categoryDist[key] / total) * 100;
    });

    return {
      totalInvested: total,
      weightedReturn: weightedReturnSum,
      riskDistribution: riskDist,
      categoryDistribution: categoryDist
    };
  };

  const addToPortfolio = (product, amount) => {
    setPortfolio(prev => {
      const existingItem = prev.items.find(item => item.product.id === product.id);
      let newItems;
      
      if (existingItem) {
        newItems = prev.items.map(item =>
          item.product.id === product.id
            ? { ...item, allocatedAmount: item.allocatedAmount + amount }
            : item
        );
      } else {
        newItems = [...prev.items, { product, allocatedAmount: amount }];
      }
      
      const newStats = calculatePortfolioStats(newItems);
      
      return {
        items: newItems,
        ...newStats
      };
    });
  };

  const removeFromPortfolio = (productId) => {
    setPortfolio(prev => {
      const newItems = prev.items.filter(item => item.product.id !== productId);
      const newStats = calculatePortfolioStats(newItems);
      
      return {
        items: newItems,
        ...newStats
      };
    });
  };

  const updateAllocation = (productId, newAmount) => {
    if (newAmount <= 0) {
      removeFromPortfolio(productId);
      return;
    }
    
    setPortfolio(prev => {
      const newItems = prev.items.map(item =>
        item.product.id === productId
          ? { ...item, allocatedAmount: newAmount }
          : item
      );
      const newStats = calculatePortfolioStats(newItems);
      
      return {
        items: newItems,
        ...newStats
      };
    });
  };

  const value = {
    portfolio,
    addToPortfolio,
    removeFromPortfolio,
    updateAllocation
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}