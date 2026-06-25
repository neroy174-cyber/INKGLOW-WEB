// Firestore CRUD helpers for INKGLOW products
// Uses the shared `db` from firebase.js

import {
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";




import { db } from "./firebase.js";

export const PRODUCTS_COLLECTION = "inkglow_products";

export function normalizeProductInput(p) {
  return {
    id: String(p?.id ?? ""),
    name: String(p?.name ?? ""),
    price: Number.isFinite(Number(p?.price)) ? Number(p?.price) : 0,
    description: String(p?.description ?? ""),
    image: String(p?.image ?? ""),
  };
}

export async function fetchAllProducts() {
  const colRef = collection(db, PRODUCTS_COLLECTION);
  const snap = await getDocs(colRef);

  const products = [];
  snap.forEach((d) => {
    const data = d.data() || {};
    products.push({
      id: String(data.id ?? d.id),
      name: data.name ?? "",
      price: data.price ?? "",
      description: data.description ?? "",
      image: data.image ?? "",
    });
  });

  return products;
}

export async function createProduct(product) {
  const normalized = normalizeProductInput(product);
  if (!normalized.id) throw new Error("Missing product id for create");

  // Use product.id as deterministic document id so update/delete can work reliably.
  // This preserves existing fields used by the UI.
  const docRef = doc(db, PRODUCTS_COLLECTION, String(normalized.id));
  await setDoc(docRef, {
    id: normalized.id,
    name: normalized.name,
    price: normalized.price,
    description: normalized.description,
    image: normalized.image,
  });
  return { id: normalized.id };
}


export async function updateProductById(product) {
  const normalized = normalizeProductInput(product);
  if (!normalized.id) throw new Error("Missing product id for update");

  // Minimal deterministic approach: update doc with id == normalized.id
  const docRef = doc(db, PRODUCTS_COLLECTION, String(normalized.id));
  await updateDoc(docRef, {
    name: normalized.name,
    price: normalized.price,
    description: normalized.description,
    image: normalized.image,
    id: normalized.id,
  });
}

export async function deleteProductById(id) {
  const docRef = doc(db, PRODUCTS_COLLECTION, String(id));
  await deleteDoc(docRef);
}


