import React from 'react';
import './Thumbnail.css';

const Thumbnail = ({ product, isActive, onClick }) => {
  return (
    <div 
      className={`thumbnail ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <img 
        src={product.image} 
        alt={product.name}
        className="thumbnail-image"
      />
    </div>
  );
};

export default Thumbnail;
