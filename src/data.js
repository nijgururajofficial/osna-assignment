// SmartPortables Product Data
export const products = [
  // Wearable Technology
  {
    id: 1,
    name: "Apple Watch Series 9",
    category: "Wearable Technology",
    price: 399,
    description: "Advanced smartwatch with health tracking, GPS, and cellular connectivity. Features a bright Always-On Retina display and comprehensive fitness tracking.",
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/refurb-45-nc-alum-midnight-sport-band-midnight-s9?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=MlhKWC9ONnZOT3ByN1d2ZXZ3bUZWa0ZJcTJmVnkremtWQnhKNWcvRmM5V1ZpQ0lZaUJoMkFockVLc1FVdGZYWG5TWi9LS0E1SGVGS0xvbFN5RUZuMzdyOHVPU1JYbmpuZ2tHQnprWWtiamdqNisyR1pQVWlRTHlET0NaY0FhYUJOUXFocFYzU3dEdW03ZSt4RnJ3OGV3",
    reviews: []
  },
  {
    id: 2,
    name: "Samsung Galaxy Watch 6",
    category: "Wearable Technology",
    price: 329,
    description: "Premium Android smartwatch with sleep coaching, body composition analysis, and comprehensive health monitoring capabilities.",
    image: "https://m.media-amazon.com/images/I/711f6KLsMaL._UF894,1000_QL80_.jpg",
    reviews: []
  },
  {
    id: 3,
    name: "Fitbit Versa 4",
    category: "Wearable Technology",
    price: 199,
    description: "Fitness-focused smartwatch with built-in GPS, 24/7 heart rate monitoring, and 6+ day battery life for active lifestyles.",
    image: "https://m.media-amazon.com/images/I/618XT1RvyFL._UF894,1000_QL80_.jpg",
    reviews: []
  },
  
  // Phones
  {
    id: 4,
    name: "iPhone 16 Pro Max",
    category: "Phones",
    price: 1199,
    description: "Latest iPhone with A18 Pro chip, advanced camera system, and titanium design. Features ProMotion technology and all-day battery life.",
    image: "https://www.apple.com/newsroom/images/2024/09/apple-debuts-iphone-16-pro-and-iphone-16-pro-max/article/Apple-iPhone-16-Pro-hero-240909_inline.jpg.large.jpg",
    reviews: []
  },
  {
    id: 5,
    name: "Samsung Galaxy S25",
    category: "Phones",
    price: 799,
    description: "Premium Android smartphone with AI-powered camera, S Pen support, and flagship performance with long-lasting battery.",
    image: "https://m.media-amazon.com/images/I/61C17Al0dhL._UF894,1000_QL80_.jpg",
    reviews: []
  },
  {
    id: 6,
    name: "Google Pixel 9 Pro",
    category: "Phones",
    price: 999,
    description: "Google's flagship phone with advanced AI features, exceptional camera quality, and pure Android experience with guaranteed updates.",
    image: "https://m.media-amazon.com/images/I/71uAesjXh5L._UF894,1000_QL80_.jpg",
    reviews: []
  },
  
  // Laptops
  {
    id: 7,
    name: "MacBook M4 Pro 16\"",
    category: "Laptops",
    price: 2499,
    description: "Powerful laptop with M4 Pro chip, stunning Liquid Retina XDR display, and up to 22 hours of battery life. Perfect for professionals.",
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=892&hei=820&fmt=jpeg&qlt=90&.v=YnlWZDdpMFo0bUpJZnBpZjhKM2M3VGhTSEZFNjlmT2xUUDNBTjljV1BxWjZkZE52THZKR1lubXJyYmRyWWlhOXZvdUZlR0V0VUdJSjBWaDVNVG95Yk15Y0c3T3Y4UWZwZExHUFdTUC9lN28",
    reviews: []
  },
  {
    id: 8,
    name: "Dell XPS 13",
    category: "Laptops",
    price: 1159,
    description: "Ultra-thin laptop with InfinityEdge display, premium build quality, and excellent performance for work and creativity.",
    image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/9345/spi/platinum/touch-oled/notebook-xps-13-9345-oled-silver-campaign-hero-504x350-ng.psd?fmt=jpg&wid=570&hei=400",
    reviews: []
  },
  {
    id: 9,
    name: "Surface Laptop 5",
    category: "Laptops",
    price: 1199,
    description: "Sleek Windows laptop with touchscreen display, premium materials, and seamless integration with Microsoft ecosystem.",
    image: "https://m.media-amazon.com/images/I/61lYDihIxqL.jpg",
    reviews: []
  },
  
  // Voice Assistant
  {
    id: 10,
    name: "Amazon Echo Dot (5th Gen)",
    category: "Voice Assistant",
    price: 39.99,
    description: "Compact smart speaker with Alexa, improved audio quality, and smart home control capabilities at an affordable price.",
    image: "https://i.ebayimg.com/images/g/-OUAAOSw0t9f2NU3/s-l400.jpg",
    reviews: []
  },
  {
    id: 11,
    name: "Google Nest Hub Max",
    category: "Voice Assistant",
    price: 229,
    description: "Smart display with Google Assistant, video calling capabilities, and comprehensive smart home control with a large touchscreen.",
    image: "https://lh3.googleusercontent.com/UK8aHGzoF23BZUEl7tDJoUga4_fsPUMDAvCFXUPChxkC8zO2TYEE22XmDHN_i2JujblITT18WzKdmOOb8zTUoCR05pRU4FRYoaM8=c0xffffff-rj",
    reviews: []
  },
  {
    id: 12,
    name: "Apple HomePod mini",
    category: "Voice Assistant",
    price: 99,
    description: "Compact smart speaker with Siri, rich sound quality, and seamless integration with Apple ecosystem and HomeKit devices.",
    image: "https://smalldog.com/cdn/shop/products/HomePod_mini_Blue_PDP_Image_Position-1__en-US.jpg?v=1662409491&width=1946",
    reviews: []
  }
];

// Helper function to get products by category
export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

// Helper function to get product by ID
export const getProductById = (id) => {
  return products.find(product => product.id === id);
};

// Product categories
export const categories = [
  "Wearable Technology",
  "Phones", 
  "Laptops",
  "Voice Assistant"
];

// Tax rates by state (based on zip code ranges)
export const taxRates = {
  // California
  "90000-96199": 0.0725,
  // New York
  "10000-14999": 0.08,
  // Texas
  "73000-79999": 0.0625,
  // Florida
  "32000-34999": 0.06,
  // Default rate for other areas
  "default": 0.05
};

// Helper function to get tax rate by zip code
export const getTaxRate = (zipCode) => {
  const zip = parseInt(zipCode);
  
  // California zip codes
  if (zip >= 90000 && zip <= 96199) return taxRates["90000-96199"];
  // New York zip codes
  if (zip >= 10000 && zip <= 14999) return taxRates["10000-14999"];
  // Texas zip codes
  if (zip >= 73000 && zip <= 79999) return taxRates["73000-79999"];
  // Florida zip codes
  if (zip >= 32000 && zip <= 34999) return taxRates["32000-34999"];
  
  return taxRates["default"];
};

// Helper function to add review to product
export const addReviewToProduct = (productId, review) => {
  const productIndex = products.findIndex(p => p.id === productId);
  if (productIndex !== -1) {
    products[productIndex].reviews.push({
      id: Date.now(),
      ...review,
      date: new Date().toLocaleDateString()
    });
  }
};
