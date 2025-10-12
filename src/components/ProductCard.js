import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, cartItems = [], onAddToCart, onUpdateQuantity, onViewReviews }) => {
  const cartItem = cartItems.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = () => {
    onAddToCart(product, 1);
  };

  const handleDecrease = () => {
    if (!onUpdateQuantity || quantity <= 0) return;
    onUpdateQuantity(product.id, quantity - 1);
  };

  const handleIncrease = () => {
    if (!onUpdateQuantity) return;
    onUpdateQuantity(product.id, quantity + 1);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        
        <div className="product-price">
          <span className="price">${product.price.toFixed(2)}</span>
        </div>
        
        <div className="product-actions">
          {quantity > 0 ? (
            <div className="quantity-controls">
              <button 
                className="quantity-btn"
                onClick={handleDecrease}
              >
                -
              </button>
              <span className="quantity-display">{quantity}</span>
              <button 
                className="quantity-btn"
                onClick={handleIncrease}
              >
                +
              </button>
            </div>
          ) : (
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          )}
        </div>
        
        {typeof onViewReviews === 'function' && (
          <div className="product-reviews-section">
            <button 
              className="view-reviews-btn"
              onClick={() => onViewReviews(product)}
            >
              View Reviews ({product.reviews.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
