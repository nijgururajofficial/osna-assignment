import React, { useState } from 'react';
import './Reviews.css';

const Reviews = ({ product, onAddReview, onBack }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    customerName: '',
    rating: 5,
    comment: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setReviewForm(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!reviewForm.customerName.trim()) {
      newErrors.customerName = 'Name is required';
    }

    if (!reviewForm.comment.trim()) {
      newErrors.comment = 'Review comment is required';
    } else if (reviewForm.comment.trim().length < 10) {
      newErrors.comment = 'Review must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onAddReview(product.id, reviewForm);
    
    // Reset form
    setReviewForm({
      customerName: '',
      rating: 5,
      comment: ''
    });
    setShowAddForm(false);
  };

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
      <div className={`stars ${interactive ? 'interactive' : ''}`}>
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            className={`star ${star <= rating ? 'filled' : ''}`}
            onClick={interactive ? () => onRatingChange(star) : undefined}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  const averageRating = product.reviews.length > 0 
    ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length 
    : 0;

  return (
    <main className="reviews-page">
      <section className="reviews-container">
        <div className="reviews-header">
          <div className="header-content">
            <h2>Reviews for {product.name}</h2>
            <div className="rating-summary">
              {renderStars(Math.round(averageRating))}
              <span className="average-rating">
                {averageRating > 0 ? averageRating.toFixed(1) : 'No ratings'} 
                ({product.reviews.length} review{product.reviews.length !== 1 ? 's' : ''})
              </span>
            </div>
          </div>
          {onBack && (
            <button className="reviews-back-btn" onClick={onBack}>
              Back to Products
            </button>
          )}
        </div>

        <div className="reviews-content">
          <div className="reviews-actions">
            <button 
              className="add-review-btn"
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? 'Cancel' : 'Write a Review'}
            </button>
          </div>

          {showAddForm && (
            <div className="add-review-form">
              <h3>Write Your Review</h3>
              <form onSubmit={handleSubmitReview}>
                <div className="form-group">
                  <label htmlFor="customerName">Your Name *</label>
                  <input
                    type="text"
                    id="customerName"
                    name="customerName"
                    value={reviewForm.customerName}
                    onChange={handleInputChange}
                    className={errors.customerName ? 'error' : ''}
                    placeholder="Enter your name"
                  />
                  {errors.customerName && <span className="error-message">{errors.customerName}</span>}
                </div>

                <div className="form-group">
                  <label>Rating *</label>
                  <div className="rating-input">
                    {renderStars(reviewForm.rating, true, (rating) => 
                      setReviewForm(prev => ({ ...prev, rating }))
                    )}
                    <span className="rating-text">({reviewForm.rating} star{reviewForm.rating !== 1 ? 's' : ''})</span>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="comment">Your Review *</label>
                  <textarea
                    id="comment"
                    name="comment"
                    value={reviewForm.comment}
                    onChange={handleInputChange}
                    className={errors.comment ? 'error' : ''}
                    placeholder="Share your experience with this product..."
                    rows="4"
                  />
                  {errors.comment && <span className="error-message">{errors.comment}</span>}
                </div>

                <div className="form-actions">
                  <button type="submit" className="submit-review-btn">
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="reviews-list">
            {product.reviews.length === 0 ? (
              <div className="no-reviews">
                <p>No reviews yet. Be the first to review this product!</p>
              </div>
            ) : (
              product.reviews.map(review => (
                <div key={review.id} className="review-item">
                  <div className="review-header">
                    <div className="reviewer-info">
                      <span className="reviewer-name">{review.customerName}</span>
                      <span className="review-date">{review.date}</span>
                    </div>
                    {renderStars(review.rating)}
                  </div>
                  <div className="review-comment">
                    <p>{review.comment}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Reviews;
