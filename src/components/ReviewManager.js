import React from 'react';
import { products, addReviewToProduct } from '../data';

const ReviewManager = ({ children }) => {
  const handleAddReview = (productId, reviewData) => {
    addReviewToProduct(productId, reviewData);
    // Return updated product for any components that need it
    const updatedProduct = products.find(p => p.id === productId);
    return updatedProduct;
  };

  const reviewOperations = {
    handleAddReview
  };

  return children(reviewOperations);
};

export default ReviewManager;
