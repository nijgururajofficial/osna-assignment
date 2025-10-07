import React, { useState, useEffect } from 'react';
import { getTaxRate } from '../data';
import './Checkout.css';

const Checkout = ({ cartItems, onClose, onOrderComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    zipCode: ''
  });
  
  const [errors, setErrors] = useState({});
  const [taxRate, setTaxRate] = useState(0.05);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  useEffect(() => {
    if (formData.zipCode.length === 5) {
      const rate = getTaxRate(formData.zipCode);
      setTaxRate(rate);
    }
  }, [formData.zipCode]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'Zip code is required';
    } else if (!/^\d{5}$/.test(formData.zipCode)) {
      newErrors.zipCode = 'Please enter a valid 5-digit zip code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Format phone number
    if (name === 'phone') {
      const digits = value.replace(/\D/g, '');
      if (digits.length <= 10) {
        formattedValue = digits.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
      } else {
        return; // Don't update if more than 10 digits
      }
    }

    // Format zip code
    if (name === 'zipCode') {
      formattedValue = value.replace(/\D/g, '').slice(0, 5);
    }

    setFormData(prev => ({
      ...prev,
      [name]: formattedValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate order processing
    setTimeout(() => {
      const orderData = {
        items: cartItems,
        customer: formData,
        subtotal,
        tax,
        total,
        taxRate,
        orderDate: new Date().toISOString(),
        orderId: `ORD-${Date.now()}`
      };

      onOrderComplete(orderData);
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="checkout-overlay">
      <div className="checkout-modal">
        <div className="checkout-header">
          <h2>Checkout</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="checkout-content">
          <div className="checkout-form-section">
            <h3>Customer Information</h3>
            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? 'error' : ''}
                  placeholder="Enter your full name"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={errors.phone ? 'error' : ''}
                  placeholder="(123) 456-7890"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="zipCode">Zip Code *</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  className={errors.zipCode ? 'error' : ''}
                  placeholder="12345"
                />
                {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                {formData.zipCode.length === 5 && (
                  <span className="tax-info">Tax rate: {(taxRate * 100).toFixed(2)}%</span>
                )}
              </div>
            </form>
          </div>

          <div className="order-summary-section">
            <h3>Order Summary</h3>
            <div className="order-items">
              {cartItems.map(item => (
                <div key={item.id} className="order-item">
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">Qty: {item.quantity}</span>
                  </div>
                  <span className="item-total">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="order-totals">
              <div className="total-line">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="total-line">
                <span>Tax ({(taxRate * 100).toFixed(2)}%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="total-line final-total">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="checkout-footer">
          <button 
            type="button" 
            className="back-btn" 
            onClick={onClose}
            disabled={isSubmitting}
          >
            Back to Cart
          </button>
          <button 
            type="submit" 
            className="place-order-btn"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
