import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import SearchAndFilter from './components/SearchAndFilter';
import ProductGrid from './components/ProductGrid';
import OrderSuccess from './components/OrderSuccess';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Reviews from './components/Reviews';
import { products, categories, addReviewToProduct } from './data';
import { filterAndSortProducts } from './utils/productFilters';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderData, setOrderData] = useState(null);

  // Filter and sort products using utility function
  const filteredProducts = filterAndSortProducts(products, searchTerm, selectedCategory, sortBy);

  // Cart functions
  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity }];
      }
    });
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const getCartItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // Review functions
  const handleViewReviews = (product) => {
    setSelectedProduct(product);
    setShowReviews(true);
  };

  const handleAddReview = (productId, reviewData) => {
    addReviewToProduct(productId, reviewData);
    // Force re-render by updating the selected product
    const updatedProduct = products.find(p => p.id === productId);
    setSelectedProduct(updatedProduct);
  };

  // Checkout functions
  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleOrderComplete = (orderInfo) => {
    setOrderData(orderInfo);
    setOrderComplete(true);
    setShowCheckout(false);
    setCartItems([]); // Clear cart
  };

  const resetOrder = () => {
    setOrderComplete(false);
    setOrderData(null);
  };

  if (orderComplete && orderData) {
    return (
      <OrderSuccess 
        orderData={orderData}
        onContinueShopping={resetOrder}
      />
    );
  }

  return (
    <div className="App">
      <Header 
        cartItemCount={getCartItemCount()}
        onCartClick={() => setShowCart(true)}
      />

      <SearchAndFilter 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        categories={categories}
      />

      <ProductGrid 
        products={filteredProducts}
        selectedCategory={selectedCategory}
        cartItems={cartItems}
        onAddToCart={addToCart}
        onUpdateQuantity={updateCartQuantity}
        onViewReviews={handleViewReviews}
      />

      {/* Modals */}
      {showCart && (
        <Cart
          cartItems={cartItems}
          onUpdateQuantity={updateCartQuantity}
          onRemoveItem={removeFromCart}
          onClose={() => setShowCart(false)}
          onCheckout={handleCheckout}
        />
      )}

      {showCheckout && (
        <Checkout
          cartItems={cartItems}
          onClose={() => setShowCheckout(false)}
          onOrderComplete={handleOrderComplete}
        />
      )}

      {showReviews && selectedProduct && (
        <Reviews
          product={selectedProduct}
          onClose={() => setShowReviews(false)}
          onAddReview={handleAddReview}
        />
      )}
    </div>
  );
}

export default App;
