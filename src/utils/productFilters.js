// Utility functions for filtering and sorting products

export const filterProducts = (products, searchTerm, selectedCategory) => {
  return products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
};

export const sortProducts = (products, sortBy) => {
  return [...products].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'category':
        return a.category.localeCompare(b.category);
      default:
        return 0;
    }
  });
};

export const filterAndSortProducts = (products, searchTerm, selectedCategory, sortBy) => {
  const filtered = filterProducts(products, searchTerm, selectedCategory);
  return sortProducts(filtered, sortBy);
};
