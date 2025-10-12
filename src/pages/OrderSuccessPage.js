import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import OrderSuccess from '../components/OrderSuccess';

const OrderSuccessPage = ({ orderOperations }) => {
  const navigate = useNavigate();

  if (!orderOperations.orderComplete || !orderOperations.orderData) {
    return <Navigate to="/" replace />;
  }

  return (
    <OrderSuccess
      orderData={orderOperations.orderData}
      onContinueShopping={() => {
        orderOperations.resetOrder();
        navigate('/');
      }}
    />
  );
};

export default OrderSuccessPage;

