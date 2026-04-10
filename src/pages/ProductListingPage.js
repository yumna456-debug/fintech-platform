import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FilterPanel from '../components/FilterPanel';
import ProductList from '../components/ProductList';
import { fetchAndTransformProducts } from '../utils/apiTransform';
import './ProductListingPage.css';

function ProductListingPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    riskLevel: [],
    category: [],
    minReturn: 0,
    maxReturn: 30,
    liquidity: 'all',
    timeHorizon: 'all',
    budget: 100000
  });
  
  const location = useLocation();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchAndTransformProducts();
        setProducts(data);
        
        const params = new URLSearchParams(location.search);
        const categoryParam = params.get('category');
        if (categoryParam) {
          setFilters(prev => ({
            ...prev,
            category: [categoryParam]
          }));
        }
        
        setError(null);
      } catch (err) {
        setError('Failed to load products. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };
    
    loadProducts();
  }, [location.search]);

  useEffect(() => {
    if (products.length === 0) return;
    
    const filtered = products.filter(product => {
      if (filters.riskLevel.length > 0 && !filters.riskLevel.includes(product.riskLevel)) {
        return false;
      }
      if (filters.category.length > 0 && !filters.category.includes(product.category)) {
        return false;
      }
      if (product.expectedReturn < filters.minReturn || product.expectedReturn > filters.maxReturn) {
        return false;
      }
      if (filters.liquidity !== 'all' && product.liquidity !== filters.liquidity) {
        return false;
      }
      if (filters.timeHorizon !== 'all' && product.timeHorizon !== filters.timeHorizon) {
        return false;
      }
      if (product.minInvestment > filters.budget) {
        return false;
      }
      return true;
    });
    
    setFilteredProducts(filtered);
  }, [products, filters]);

  return (
    <div className="product-listing-page">
      <div className="page-header">
        <h1>Financial Products</h1>
        <p>Browse and compare investment options tailored to your needs</p>
      </div>
      
      <div className="listing-layout">
        <aside className="filters-sidebar">
          <FilterPanel 
            filters={filters}
            onFilterChange={setFilters}
            productCount={filteredProducts.length}
          />
        </aside>
        
        <main className="products-main">
          <ProductList 
            products={filteredProducts}
            loading={loading}
            error={error}
          />
        </main>
      </div>
    </div>
  );
}

export default ProductListingPage;