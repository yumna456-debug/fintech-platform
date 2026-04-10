import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfileContext } from '../contexts/UserProfileContext';
import './UserProfilePage.css';

function UserProfilePage() {
  const { profile, updateProfile, isProfileComplete } = useContext(UserProfileContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    riskTolerance: '',
    investmentHorizon: '',
    monthlyCapacity: '',
    liquidityPreference: '',
    investmentGoal: ''
  });
  
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        riskTolerance: profile.riskTolerance || '',
        investmentHorizon: profile.investmentHorizon || '',
        monthlyCapacity: profile.monthlyCapacity || '',
        liquidityPreference: profile.liquidityPreference || '',
        investmentGoal: profile.investmentGoal || ''
      });
    }
  }, [profile]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.riskTolerance) newErrors.riskTolerance = 'Please select risk tolerance';
    if (!formData.investmentHorizon) newErrors.investmentHorizon = 'Please select investment horizon';
    if (!formData.monthlyCapacity || formData.monthlyCapacity < 1000) {
      newErrors.monthlyCapacity = 'Monthly capacity must be at least ₨1,000';
    }
    if (!formData.liquidityPreference) newErrors.liquidityPreference = 'Please select liquidity preference';
    if (!formData.investmentGoal) newErrors.investmentGoal = 'Please select investment goal';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      updateProfile({
        riskTolerance: formData.riskTolerance,
        investmentHorizon: formData.investmentHorizon,
        monthlyCapacity: Number(formData.monthlyCapacity),
        liquidityPreference: formData.liquidityPreference,
        investmentGoal: formData.investmentGoal
      });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1>Your Financial Profile</h1>
        <p className="profile-subtitle">Tell us about your financial preferences to get personalized recommendations</p>

        {showSuccess && <div className="success-message">✓ Profile saved successfully!</div>}
        {isProfileComplete() && <div className="profile-complete-badge">✓ Profile Complete - Get personalized recommendations</div>}

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label>Risk Tolerance *</label>
            <div className="radio-group">
              <label className="radio-label">
                <input type="radio" name="riskTolerance" value="conservative" checked={formData.riskTolerance === 'conservative'} onChange={handleChange} />
                <span className="radio-title">Conservative</span>
                <span className="radio-desc">Prefer capital preservation, lower returns</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="riskTolerance" value="moderate" checked={formData.riskTolerance === 'moderate'} onChange={handleChange} />
                <span className="radio-title">Moderate</span>
                <span className="radio-desc">Balance between risk and returns</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="riskTolerance" value="aggressive" checked={formData.riskTolerance === 'aggressive'} onChange={handleChange} />
                <span className="radio-title">Aggressive</span>
                <span className="radio-desc">High risk for high potential returns</span>
              </label>
            </div>
            {errors.riskTolerance && <span className="error">{errors.riskTolerance}</span>}
          </div>

          <div className="form-group">
            <label>Investment Horizon *</label>
            <div className="radio-group">
              <label className="radio-label"><input type="radio" name="investmentHorizon" value="short" checked={formData.investmentHorizon === 'short'} onChange={handleChange} /><span>Short (1-2 years)</span></label>
              <label className="radio-label"><input type="radio" name="investmentHorizon" value="medium" checked={formData.investmentHorizon === 'medium'} onChange={handleChange} /><span>Medium (3-5 years)</span></label>
              <label className="radio-label"><input type="radio" name="investmentHorizon" value="long" checked={formData.investmentHorizon === 'long'} onChange={handleChange} /><span>Long (5+ years)</span></label>
            </div>
            {errors.investmentHorizon && <span className="error">{errors.investmentHorizon}</span>}
          </div>

          <div className="form-group">
            <label>Monthly Investment Capacity (₨) *</label>
            <input type="number" name="monthlyCapacity" value={formData.monthlyCapacity} onChange={handleChange} placeholder="Minimum ₨1,000" min="1000" />
            {errors.monthlyCapacity && <span className="error">{errors.monthlyCapacity}</span>}
          </div>

          <div className="form-group">
            <label>Liquidity Preference *</label>
            <div className="radio-group">
              <label className="radio-label"><input type="radio" name="liquidityPreference" value="easy" checked={formData.liquidityPreference === 'easy'} onChange={handleChange} /><span>Need quick access to funds</span></label>
              <label className="radio-label"><input type="radio" name="liquidityPreference" value="moderate" checked={formData.liquidityPreference === 'moderate'} onChange={handleChange} /><span>Some flexibility</span></label>
              <label className="radio-label"><input type="radio" name="liquidityPreference" value="locked" checked={formData.liquidityPreference === 'locked'} onChange={handleChange} /><span>Can lock funds for better returns</span></label>
            </div>
            {errors.liquidityPreference && <span className="error">{errors.liquidityPreference}</span>}
          </div>

          <div className="form-group">
            <label>Primary Investment Goal *</label>
            <select name="investmentGoal" value={formData.investmentGoal} onChange={handleChange}>
              <option value="">Select a goal</option>
              <option value="wealth">Wealth Building</option>
              <option value="retirement">Retirement Planning</option>
              <option value="emergency">Emergency Fund</option>
              <option value="purchase">Specific Purchase</option>
            </select>
            {errors.investmentGoal && <span className="error">{errors.investmentGoal}</span>}
          </div>

          <button type="submit" className="btn-save-profile">Save Profile & Get Recommendations</button>
        </form>

        {isProfileComplete() && (
          <div className="recommendation-cta">
            <button onClick={() => navigate('/recommendations')} className="btn-view-recommendations">View Your Personalized Recommendations →</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserProfilePage;