import { configureStore } from '@reduxjs/toolkit';
import productReducer from './product/productSlice.js';

export const store = configureStore({
  reducer: {
    products: productReducer,
  },
});