import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import CartManager from './components/CartManager';
import ProductManager from './components/ProductManager';
import ReviewManager from './components/ReviewManager';
import OrderManager from './components/OrderManager';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ReviewsPage from './pages/ReviewsPage';
import OrderSuccessPage from './pages/OrderSuccessPage';

const AppLayout = ({ cartOperations, reviewOperations, orderOperations }) => {
  const navigate = useNavigate();

  const handleViewReviews = (product) => {
    navigate(`/products/${product.id}/reviews`);
  };

  return (
    <div className="App">
      <Header cartItemCount={cartOperations.getCartItemCount()} />

      <Routes>
        <Route
          path="/"
          element={
            <ProductManager
              cartOperations={cartOperations}
              onViewReviews={handleViewReviews}
            />
          }
        />
        <Route
          path="/cart"
          element={<CartPage cartOperations={cartOperations} />}
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cartOperations={cartOperations}
              orderOperations={orderOperations}
            />
          }
        />
        <Route
          path="/products/:productId/reviews"
          element={<ReviewsPage onAddReview={reviewOperations.handleAddReview} />}
        />
        <Route
          path="/order-success"
          element={<OrderSuccessPage orderOperations={orderOperations} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <OrderManager>
      {(orderOperations) => (
        <CartManager>
          {(cartOperations) => (
            <ReviewManager>
              {(reviewOperations) => (
                <AppLayout
                  cartOperations={cartOperations}
                  reviewOperations={reviewOperations}
                  orderOperations={orderOperations}
                />
              )}
            </ReviewManager>
          )}
        </CartManager>
      )}
    </OrderManager>
  );
}

export default App;
