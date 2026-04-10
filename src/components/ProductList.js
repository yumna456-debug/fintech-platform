import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, loading, error }) {
  if (loading) {
    return (
      <div className="product-list-loading">
        <div className="spinner"></div>
        <p>Loading financial products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-list-error">
        <p>Error loading products: {error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="product-list-empty">
        <p>No products match your criteria.</p>
        <p className="empty-hint">Try adjusting your filters!</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product, index) => (
        <div key={product.id} className="product-list-item fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;