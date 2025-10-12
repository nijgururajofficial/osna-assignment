import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ cartItemCount }) => {
  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <h1>SmartPortables</h1>
          <span className="tagline">Your Tech, Anywhere</span>
        </div>
        <nav className="nav-menu">
          <Link className="cart-btn" to="/cart">
            🛒 Cart ({cartItemCount})
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
