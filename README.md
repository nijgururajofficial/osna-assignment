# SmartPortables Store

React storefront for SmartPortables hardware, adapted from the Ottergram starter.

## Features
- Browse curated wearable, phone, laptop, and voice-assistant products
- Search, filter by category, and sort by name or price
- Add items to the cart and adjust quantities inline
- Launch a cart modal for checkout, with dynamic subtotal updates
- Open a review modal to scan community feedback or add new reviews

## Getting Started
1. Install dependencies
   ```
   npm install
   ```
2. Start the dev server
   ```
   npm start
   ```
3. Navigate to `http://localhost:3000`

## Project Structure
- `src/App.js`: central state for products, cart, and modals
- `src/components/`: modular UI (grid, card, cart, checkout, reviews, header)
- `src/data.js`: static catalog and review seed data
- `src/utils/productFilters.js`: search, filter, and sort helpers

## Scripts
- `npm start`: launch the development build with hot reload
- `npm test`: run Jest and React Testing Library suites (if authored)
- `npm run build`: create a production bundle in `build/`

## Tech Stack
- React functional components with hooks
- Component-scoped CSS modules for styling
- Plain JavaScript data and utilities (no external state manager)