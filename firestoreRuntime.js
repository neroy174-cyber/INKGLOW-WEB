// Runtime Firestore module for browser scripts.
// Provides a small adapter to fetch products and perform CRUD.
// Note: Uses ES modules loaded via <script type="module">.

import { app, db } from "./firebase.js";

import {

  fetchAllProducts,
  createProduct,
  updateProductById,
  deleteProductById,
} from "./firestoreProducts.js";

export { fetchAllProducts, createProduct, updateProductById, deleteProductById, db, app };

