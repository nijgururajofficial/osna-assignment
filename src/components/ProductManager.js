import React, { useState } from 'react';
import SearchAndFilter from './SearchAndFilter';
import ProductGrid from './ProductGrid';
import { products, categories } from '../data';
import { filterAndSortProducts } from '../utils/productFilters';

const ProductManager = ({ 
  cartOperations, 
  onViewReviews,
  children 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  // Filter and sort products using utility function
  const filteredProducts = filterAndSortProducts(products, searchTerm, selectedCategory, sortBy);

  const searchAndFilterProps = {
    searchTerm,
    onSearchChange: setSearchTerm,
    selectedCategory,
    onCategoryChange: setSelectedCategory,
    sortBy,
    onSortChange: setSortBy,
    categories
  };

  const productGridProps = {
    products: filteredProducts,
    selectedCategory,
    cartItems: cartOperations.cartItems,
    onAddToCart: cartOperations.addToCart,
    onUpdateQuantity: cartOperations.updateCartQuantity,
    onViewReviews
  };

  return (
    <>
      <SearchAndFilter {...searchAndFilterProps} />
      <ProductGrid {...productGridProps} />
      {children && children({ searchAndFilterProps, productGridProps })}
    </>
  );
};

export default ProductManager;
