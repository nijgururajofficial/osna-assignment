# SmartPortables - React E-commerce UI

A React application implementing an online retailer interface for SmartPortables, modified from the Ottergram React App as per assignment requirements.

## Assignment Requirements Fulfilled

### High-Level Requirements ✅
- **Modified Ottergram React App**: Successfully transformed the original app into SmartPortables online retailer
- **Product Categories Implemented**: All 4 required categories with representative products
  1. ✅ Wearable Technology (Apple Watch Series 9, Samsung Galaxy Watch 6, Fitbit Versa 4)
  2. ✅ Phones (iPhone 16 Pro Max, Samsung Galaxy S25, Google Pixel 9 Pro)
  3. ✅ Laptops (MacBook M4 Pro 16", Dell XPS 13, Surface Laptop 5)
  4. ✅ Voice Assistant (Amazon Echo Dot, Google Nest Hub Max, Apple HomePod mini)

### Technical Implementation ✅
- **Transform CSS Rule**: Implemented in `Thumbnail.css` with hover effects
  - Scale transformation on hover (`transform: scale(1.1)`)
  - Smooth transitions for enhanced user experience
  - Combined with translateY for lifting effect
- **React Components**: Modular component architecture
  - Thumbnail component with interactive features
  - Product data management with categories
  - State management for active product selection

### UI Features Implemented ✅
- **Interactive Thumbnails**: Click to select products with visual feedback
- **Hover Effects**: Enhanced thumbnails with scaling and shadow effects
- **Category Organization**: Products grouped by categories in grid layout
- **Featured Product Display**: Large hero image with product details
- **Responsive Design**: Mobile-friendly layout
- **Professional Branding**: SmartPortables brand identity with tagline

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the application

## Project Structure
```
src/
├── components/
│   ├── Thumbnail.js       # Interactive thumbnail component
│   └── Thumbnail.css      # Transform CSS rules and styling
├── data.js               # Product data and categories
├── App.js                # Main application component
└── App.css               # Main application styles
```

## Technologies Used
- React (Functional Components with Hooks)
- CSS3 (Transform, Transitions, Flexbox, Grid)
- Modern ES6+ JavaScript