import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { fetchAndTransformProducts } from '../utils/apiTransform';
import './HomePage.css';

function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalProducts: 0, categories: 0 });

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        const products = await fetchAndTransformProducts();
        const categories = ['savings', 'investment', 'insurance', 'crypto'];
        const featured = [];
        
        categories.forEach(cat => {
          const catProducts = products.filter(p => p.category === cat);
          if (catProducts.length > 0) {
            const bestInCat = catProducts.reduce((best, current) => 
              current.expectedReturn > best.expectedReturn ? current : best
            );
            featured.push(bestInCat);
          }
        });
        
        setFeaturedProducts(featured.slice(0, 5));
        setStats({
          totalProducts: products.length,
          categories: new Set(products.map(p => p.category)).size
        });
        setLoading(false);
      } catch (error) {
        console.error('Error loading featured products:', error);
        setLoading(false);
      }
    };
    
    loadFeaturedProducts();
  }, []);

  const scrollToProducts = () => {
    const element = document.getElementById('featured-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content fade-in">
          <h1>Smart Financial<br />Investment Platform</h1>
          <p>Discover, compare, and invest in financial products tailored to your goals. 
             From savings accounts to crypto assets, we help you make informed decisions.</p>
          <div className="hero-buttons">
            <Link to="/profile" className="btn-primary">Create Your Profile →</Link>
            <button onClick={scrollToProducts} className="btn-secondary">Explore Products</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-number">{stats.totalProducts}+</div>
            <div className="stat-label">Financial Products</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.categories}</div>
            <div className="stat-label">Product Categories</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Active Investors</div>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <h2>Browse by Category</h2>
        <div className="category-grid">
          <Link to="/products?category=savings" className="category-card savings">
            <span className="category-icon">🏦</span>
            <h3>Savings</h3>
            <p>Low risk, steady returns</p>
          </Link>
          <Link to="/products?category=investment" className="category-card investment">
            <span className="category-icon">📈</span>
            <h3>Investment</h3>
            <p>Growth & wealth building</p>
          </Link>
          <Link to="/products?category=insurance" className="category-card insurance">
            <span className="category-icon">🛡️</span>
            <h3>Insurance</h3>
            <p>Protection & security</p>
          </Link>
          <Link to="/products?category=crypto" className="category-card crypto">
            <span className="category-icon">₿</span>
            <h3>Crypto</h3>
            <p>High risk, high reward</p>
          </Link>
        </div>
      </section>

      <section id="featured-section" className="featured-section">
        <h2>Featured Products</h2>
        <p className="section-subtitle">Hand-picked top performers across all categories</p>
        
        {loading ? (
          <div className="loading-spinner">Loading featured products...</div>
        ) : (
          <div className="featured-grid">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className="featured-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Your Investment Journey?</h2>
          <p>Create your financial profile and get personalized product recommendations</p>
          <Link to="/profile" className="btn-cta">Get Personalized Recommendations →</Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;