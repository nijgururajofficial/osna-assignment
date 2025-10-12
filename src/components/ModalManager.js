import React, { useState } from 'react';
import Cart from './Cart';
import Checkout from './Checkout';
import Reviews from './Reviews';

const ModalManager = ({ 
  cartOperations, 
  onOrderComplete, 
  onAddReview,
  children 
}) => {
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleViewReviews = (product) => {
    setSelectedProduct(product);
    setShowReviews(true);
  };

  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleOrderComplete = (orderInfo) => {
    setShowCheckout(false);
    cartOperations.clearCart();
    onOrderComplete(orderInfo);
  };

  const modalOperations = {
    showCart: () => setShowCart(true),
    hideCart: () => setShowCart(false),
    showCheckout: () => setShowCheckout(true),
    hideCheckout: () => setShowCheckout(false),
    showReviews: () => setShowReviews(true),
    hideReviews: () => setShowReviews(false),
    handleViewReviews,
    handleCheckout
  };

  return (
    <>
      {children(modalOperations)}
      
      {/* Modals */}
      {showCart && (
        <Cart
          cartItems={cartOperations.cartItems}
          onUpdateQuantity={cartOperations.updateCartQuantity}
          onRemoveItem={cartOperations.removeFromCart}
          onClose={() => setShowCart(false)}
          onCheckout={handleCheckout}
        />
      )}

      {showCheckout && (
        <Checkout
          cartItems={cartOperations.cartItems}
          onClose={() => setShowCheckout(false)}
          onOrderComplete={handleOrderComplete}
        />
      )}

      {showReviews && selectedProduct && (
        <Reviews
          product={selectedProduct}
          onClose={() => setShowReviews(false)}
          onAddReview={onAddReview}
        />
      )}
    </>
  );
};

export default ModalManager;
