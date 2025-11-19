// src/app/store.js

import { configureStore } from "@reduxjs/toolkit";
import todoreducer from "../features/todoSlice";
import { productApi } from "../services/product";

export const store = configureStore({
  reducer: {
    todos: todoreducer,
    [productApi.reducerPath]: productApi.reducer, // ✅ fixed reducerPath
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});
