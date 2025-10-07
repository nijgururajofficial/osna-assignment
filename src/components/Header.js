import React from 'react';
import './Header.css';

const Header = ({ cartItemCount, onCartClick }) => {
  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <h1>SmartPortables</h1>
          <span className="tagline">Your Tech, Anywhere</span>
        </div>
        <nav className="nav-menu">
          <button 
            className="cart-btn"
            onClick={onCartClick}
          >
            🛒 Cart ({cartItemCount})
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
