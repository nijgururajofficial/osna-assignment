import React, { useState } from 'react';
import OrderSuccess from './OrderSuccess';

const OrderManager = ({ children }) => {
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderData, setOrderData] = useState(null);

  const handleOrderComplete = (orderInfo) => {
    setOrderData(orderInfo);
    setOrderComplete(true);
  };

  const resetOrder = () => {
    setOrderComplete(false);
    setOrderData(null);
  };

  const orderOperations = {
    orderComplete,
    orderData,
    handleOrderComplete,
    resetOrder
  };

  // If order is complete, show order success page
  if (orderComplete && orderData) {
    return (
      <OrderSuccess 
        orderData={orderData}
        onContinueShopping={resetOrder}
      />
    );
  }

  return children(orderOperations);
};

export default OrderManager;
