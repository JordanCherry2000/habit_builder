// src/redux/store.js

import { configureStore } from '@reduxjs/toolkit';
import habitsReducer from './habitsSlice'; 

// Use the simplest store configuration
export const store = configureStore({
  reducer: {
    habits: habitsReducer,
  },
});

// Remove the export of 'persistor' if you are removing persistence for now