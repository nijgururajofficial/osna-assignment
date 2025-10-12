import React from 'react';
import './App.css';
import Header from './components/Header';
import CartManager from './components/CartManager';
import ModalManager from './components/ModalManager';
import ProductManager from './components/ProductManager';
import ReviewManager from './components/ReviewManager';
import OrderManager from './components/OrderManager';

function App() {
  return (
    <OrderManager>
      {(orderOperations) => (
        <CartManager>
          {(cartOperations) => (
            <ReviewManager>
              {(reviewOperations) => (
                <ModalManager
                  cartOperations={cartOperations}
                  onOrderComplete={orderOperations.handleOrderComplete}
                  onAddReview={reviewOperations.handleAddReview}
                >
                  {(modalOperations) => (
                    <div className="App">
                      <Header 
                        cartItemCount={cartOperations.getCartItemCount()}
                        onCartClick={modalOperations.showCart}
                      />

                      <ProductManager
                        cartOperations={cartOperations}
                        onViewReviews={modalOperations.handleViewReviews}
                      />
                    </div>
                  )}
                </ModalManager>
              )}
            </ReviewManager>
          )}
        </CartManager>
      )}
    </OrderManager>
  );
}

export default App;
