import React, { createContext, useState, useEffect } from 'react';

export const UserProfileContext = createContext();

export function UserProfileProvider({ children }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfile(parsed);
      } catch (e) {
        console.error('Failed to load profile', e);
      }
    }
  }, []);

  const updateProfile = (newProfile) => {
    setProfile(newProfile);
    localStorage.setItem('userProfile', JSON.stringify(newProfile));
  };

  const isProfileComplete = () => {
    if (!profile) return false;
    return profile.riskTolerance && 
           profile.investmentHorizon && 
           profile.monthlyCapacity > 0 && 
           profile.liquidityPreference && 
           profile.investmentGoal;
  };

  const getRecommendations = (products) => {
    if (!profile || !isProfileComplete()) return [];

    const riskMapping = {
      'conservative': ['low'],
      'moderate': ['low', 'medium'],
      'aggressive': ['low', 'medium', 'high']
    };
    const allowedRisk = riskMapping[profile.riskTolerance] || ['low'];

    const horizonMapping = {
      'short': ['short'],
      'medium': ['short', 'medium'],
      'long': ['short', 'medium', 'long']
    };
    const allowedHorizon = horizonMapping[profile.investmentHorizon] || ['short'];

    const liquidityMapping = {
      'easy': ['easy'],
      'moderate': ['easy', 'moderate'],
      'locked': ['easy', 'moderate', 'locked']
    };
    const allowedLiquidity = liquidityMapping[profile.liquidityPreference] || ['easy'];

    const affordableProducts = products.filter(p => 
      p.minInvestment <= profile.monthlyCapacity
    );

    let recommended = affordableProducts.filter(p =>
      allowedRisk.includes(p.riskLevel) &&
      allowedHorizon.includes(p.timeHorizon) &&
      allowedLiquidity.includes(p.liquidity)
    );

    if (profile.riskTolerance === 'conservative') {
      const riskOrder = { 'low': 1, 'medium': 2, 'high': 3 };
      recommended.sort((a, b) => {
        if (riskOrder[a.riskLevel] !== riskOrder[b.riskLevel]) {
          return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
        }
        return b.expectedReturn - a.expectedReturn;
      });
    } else if (profile.riskTolerance === 'aggressive') {
      recommended.sort((a, b) => b.expectedReturn - a.expectedReturn);
    } else {
      const riskScore = { 'low': 1, 'medium': 2, 'high': 3 };
      recommended.sort((a, b) => {
        const scoreA = a.expectedReturn / riskScore[a.riskLevel];
        const scoreB = b.expectedReturn / riskScore[b.riskLevel];
        return scoreB - scoreA;
      });
    }
    
    return recommended;
  };

  const value = {
    profile,
    updateProfile,
    getRecommendations,
    isProfileComplete
  };

  return (
    <UserProfileContext.Provider value={value}>
      {children}
    </UserProfileContext.Provider>
  );
}