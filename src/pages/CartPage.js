import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cart from '../components/Cart';

const CartPage = ({ cartOperations }) => {
  const navigate = useNavigate();

  return (
    <Cart
      cartItems={cartOperations.cartItems}
      onUpdateQuantity={cartOperations.updateCartQuantity}
      onRemoveItem={cartOperations.removeFromCart}
      onContinueShopping={() => navigate('/')}
      onCheckout={() => navigate('/checkout')}
    />
  );
};

export default CartPage;

