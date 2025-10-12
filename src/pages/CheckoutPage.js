import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Checkout from '../components/Checkout';

const CheckoutPage = ({ cartOperations, orderOperations }) => {
  const navigate = useNavigate();

  if (cartOperations.cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleClose = () => {
    navigate('/cart');
  };

  const handleOrderComplete = (orderInfo) => {
    cartOperations.clearCart();
    orderOperations.handleOrderComplete(orderInfo);
    navigate('/order-success');
  };

  return (
    <Checkout
      cartItems={cartOperations.cartItems}
      onClose={handleClose}
      onOrderComplete={handleOrderComplete}
    />
  );
};

export default CheckoutPage;

