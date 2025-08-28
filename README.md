# Product Management (Inventory Dashboard)

A simple inventory dashboard built with React + Redux Toolkit. It integrates with the public Fake Store API to demonstrate CRUD operations, state management, search/filter, sorting, and optional localStorage persistence.

## Tech

- React 19
- Redux Toolkit + React Redux
- Vite

## Features

- Fetch products from https://fakestoreapi.com/products
- Add, edit, delete products (simulated persistence on public API; IDs handled gracefully)
- Loading and error handling in Redux slice
- Search by name, filter by category, sort by price or name
- Optional: LocalStorage persistence of inventory state
- Simple modals for Add/Edit

## Folder Structure

```
src/
  components/
    ProductForm.jsx
    ProductList.jsx
  features/
    products/
      api.js
      productsSlice.js
  store/
    store.js
  App.jsx
  App.css
  main.jsx
  index.css
```

## How it works

- `productsSlice` contains state: list, loading, error, search, category, sortBy.
- Async thunks perform CRUD against the Fake Store API.
- The UI (`ProductList`, `ProductForm`) dispatches actions and reads from the store.
- LocalStorage saves only the `products` state to `inventoryState_v1`.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — build for production
- `npm run preview` — preview build

## Notes on Fake Store API

Fake Store API may not persist mutations across sessions. This app handles success responses and updates local state accordingly. IDs for newly created products are taken from API response when available or generated locally.

## Getting Started

1. Install deps: `npm install`
2. Run dev server: `npm run dev`
3. Open the app, you should see product list; use Add button to create new items.
