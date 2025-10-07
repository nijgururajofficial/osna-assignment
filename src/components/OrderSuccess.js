import React from 'react';
import Header from './Header';
import './OrderSuccess.css';

const OrderSuccess = ({ orderData, onContinueShopping }) => {
  return (
    <div className="App">
      <Header cartItemCount={0} onCartClick={() => {}} />

      <main className="main-content">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <div className="order-details">
            <p><strong>Order ID:</strong> {orderData.orderId}</p>
            <p><strong>Customer:</strong> {orderData.customer.name}</p>
            <p><strong>Phone:</strong> {orderData.customer.phone}</p>
            <p><strong>Total:</strong> ${orderData.total.toFixed(2)}</p>
          </div>
          <button className="continue-shopping" onClick={onContinueShopping}>
            Continue Shopping
          </button>
        </div>
      </main>
    </div>
  );
};

export default OrderSuccess;
