import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import RiskBadge from '../components/RiskBadge';
import { generateDecisionInsight, calculateProjectedReturn, getRiskColor, getLiquidityDescription } from '../utils/financialLogic';
import { fetchAndTransformProducts } from '../utils/apiTransform';
import './ProductDetailPage.css';

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [investmentAmount, setInvestmentAmount] = useState(10000);
  const [years, setYears] = useState(5);
  const [projectedReturn, setProjectedReturn] = useState(0);
  const [compareProduct, setCompareProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const products = await fetchAndTransformProducts();
        setAllProducts(products);
        const foundProduct = products.find(p => p.id === parseInt(id));
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          navigate('/404');
        }
        setLoading(false);
      } catch (error) {
        console.error('Error loading product:', error);
        setLoading(false);
      }
    };
    
    loadProduct();
  }, [id, navigate]);

  useEffect(() => {
    if (product) {
      const projected = calculateProjectedReturn(investmentAmount, product.expectedReturn, years);
      setProjectedReturn(projected);
    }
  }, [investmentAmount, years, product]);

  if (loading) return <div className="loading">Loading product details...</div>;
  if (!product) return <div className="error">Product not found</div>;

  const insights = generateDecisionInsight(product);
  const riskColor = getRiskColor(product.riskLevel);

  return (
    <div className="product-detail-page">
      <div className="detail-container">
        <button onClick={() => navigate(-1)} className="back-button">← Back to Products</button>

        <div className="product-detail-grid">
          <div className="product-main-info">
            <div className="product-header">
              <h1>{product.name}</h1>
              <RiskBadge riskLevel={product.riskLevel} size="large" />
            </div>
            <p className="product-full-description">{product.description}</p>
            
            <div className="financial-attributes">
              <h3>Financial Attributes</h3>
              <div className="attributes-grid">
                <div className="attribute-card">
                  <span className="attribute-label">Expected Return</span>
                  <span className="attribute-value return">{product.expectedReturn}%</span>
                </div>
                <div className="attribute-card">
                  <span className="attribute-label">Risk Level</span>
                  <span className="attribute-value" style={{ color: riskColor }}>{product.riskLevel.toUpperCase()}</span>
                </div>
                <div className="attribute-card">
                  <span className="attribute-label">Liquidity</span>
                  <span className="attribute-value">{product.liquidity}</span>
                  <span className="attribute-note">{getLiquidityDescription(product.liquidity)}</span>
                </div>
                <div className="attribute-card">
                  <span className="attribute-label">Time Horizon</span>
                  <span className="attribute-value">{product.timeHorizon}</span>
                </div>
                <div className="attribute-card">
                  <span className="attribute-label">Min Investment</span>
                  <span className="attribute-value">₨{product.minInvestment.toLocaleString()}</span>
                </div>
                <div className="attribute-card">
                  <span className="attribute-label">Category</span>
                  <span className="attribute-value">{product.category}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="product-sidebar">
            <div className="risk-visualization">
              <h3>Risk Assessment</h3>
              <div className="risk-gauge">
                <div className="risk-fill" style={{ width: product.riskLevel === 'low' ? '33%' : product.riskLevel === 'medium' ? '66%' : '100%', background: riskColor }}></div>
              </div>
              <div className="risk-labels"><span>Low</span><span>Medium</span><span>High</span></div>
            </div>

            <div className="return-calculator">
              <h3>Return Projection Calculator</h3>
              <div className="calculator-inputs">
                <label>Investment Amount (₨)
                  <input type="number" value={investmentAmount} onChange={(e) => setInvestmentAmount(Number(e.target.value))} min={product.minInvestment} />
                </label>
                <label>Time Period (years)
                  <input type="range" value={years} onChange={(e) => setYears(Number(e.target.value))} min={1} max={20} />
                  <span className="years-value">{years} years</span>
                </label>
              </div>
              <div className="projected-result">
                <div className="result-item"><span>Projected Value:</span><strong>₨{projectedReturn.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></div>
                <div className="result-item"><span>Total Gain:</span><strong className="gain">₨{(projectedReturn - investmentAmount).toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></div>
              </div>
            </div>
          </div>
        </div>

        <div className="decision-insight">
          <h3>📊 Investment Decision Insight</h3>
          <div className="insights-list">
            {insights.map((insight, idx) => <p key={idx}>{insight}</p>)}
          </div>
        </div>

        <div className="comparison-section">
          <h3>Compare with Another Product</h3>
          <select onChange={(e) => setCompareProduct(allProducts.find(p => p.id === parseInt(e.target.value)))} className="compare-select">
            <option value="">Select a product to compare</option>
            {allProducts.filter(p => p.id !== product.id).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          
          {compareProduct && (
            <div className="comparison-table">
              <div className="comparison-row header"><div>Attribute</div><div>{product.name}</div><div>{compareProduct.name}</div></div>
              <div className="comparison-row"><div>Expected Return</div><div>{product.expectedReturn}%</div><div>{compareProduct.expectedReturn}%</div></div>
              <div className="comparison-row"><div>Risk Level</div><div>{product.riskLevel}</div><div>{compareProduct.riskLevel}</div></div>
              <div className="comparison-row"><div>Liquidity</div><div>{product.liquidity}</div><div>{compareProduct.liquidity}</div></div>
              <div className="comparison-row"><div>Time Horizon</div><div>{product.timeHorizon}</div><div>{compareProduct.timeHorizon}</div></div>
              <div className="comparison-row"><div>Min Investment</div><div>₨{product.minInvestment.toLocaleString()}</div><div>₨{compareProduct.minInvestment.toLocaleString()}</div></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;