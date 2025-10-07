import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ 
  products, 
  selectedCategory, 
  cartItems = [],
  onAddToCart, 
  onUpdateQuantity,
  onViewReviews 
}) => {
  return (
    <main className="main-content">
      <div className="products-container">
        <div className="products-header">
          <h2>
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            <span className="product-count">({products.length} products)</span>
          </h2>
        </div>
        
        <div className="products-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              cartItems={cartItems}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              onViewReviews={onViewReviews}
            />
          ))}
        </div>

        {products.length === 0 && (
          <div className="no-products">
            <p>No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default ProductGrid;
