import React, { useMemo } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import Reviews from '../components/Reviews';
import { getProductById } from '../data';

const ReviewsPage = ({ onAddReview }) => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = useMemo(() => {
    if (!productId) return null;
    return getProductById(Number(productId));
  }, [productId]);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  return (
    <Reviews
      product={product}
      onAddReview={onAddReview}
      onBack={() => navigate('/')}
    />
  );
};

export default ReviewsPage;

