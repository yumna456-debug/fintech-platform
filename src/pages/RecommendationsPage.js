import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserProfileContext } from '../contexts/UserProfileContext';
import ProductCard from '../components/ProductCard';
import { fetchAndTransformProducts } from '../utils/apiTransform';
import './RecommendationsPage.css';

function RecommendationsPage() {
  const { profile, getRecommendations, isProfileComplete } = useContext(UserProfileContext);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const products = await fetchAndTransformProducts();
        if (isProfileComplete() && profile) {
          const recs = getRecommendations(products);
          setRecommendations(recs);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error loading recommendations:', error);
        setLoading(false);
      }
    };
    loadRecommendations();
  }, [profile, getRecommendations, isProfileComplete]);

  if (!isProfileComplete()) {
    return (
      <div className="recommendations-page">
        <div className="no-profile-message">
          <h2>Complete Your Profile First</h2>
          <p>You need to create your financial profile to get personalized recommendations.</p>
          <Link to="/profile" className="btn-create-profile">Create Your Profile →</Link>
        </div>
      </div>
    );
  }

  if (loading) return <div className="loading">Analyzing your financial profile...</div>;

  return (
    <div className="recommendations-page">
      <div className="recommendations-header">
        <h1>Your Personalized Recommendations</h1>
        <div className="profile-summary">
          <div className="profile-badge"><strong>Risk Profile:</strong> {profile.riskTolerance.toUpperCase()}</div>
          <div className="profile-badge"><strong>Horizon:</strong> {profile.investmentHorizon}</div>
          <div className="profile-badge"><strong>Monthly Capacity:</strong> ₨{profile.monthlyCapacity.toLocaleString()}</div>
        </div>
      </div>

      {recommendations.length === 0 ? (
        <div className="no-recommendations">
          <p>No products match your current profile criteria.</p>
          <Link to="/profile" className="btn-update-profile">Update Your Profile</Link>
        </div>
      ) : (
        <>
          <div className="recommendations-count">Found {recommendations.length} products matching your profile</div>
          <div className="recommendations-grid">
            {recommendations.map((product, index) => (
              <div key={product.id} className="rec-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default RecommendationsPage;