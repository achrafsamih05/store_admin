// Firestore + Storage helpers for the `products` collection.

import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  where,
  serverTimestamp,
  doc,
  deleteDoc,
} from 'firebase/firestore';
import {
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';

import { db, storage } from './firebase';

const PRODUCTS = 'products';

/**
 * Fetch all products, optionally filtered by category or a search term.
 * Search is a simple client-side title-contains filter — fine for small catalogs.
 */
export async function fetchProducts({ category = '', search = '' } = {}) {
  const base = collection(db, PRODUCTS);
  const constraints = [orderBy('createdAt', 'desc')];
  if (category) constraints.unshift(where('category', '==', category));

  const snap = await getDocs(query(base, ...constraints));
  let items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

  if (search) {
    const s = search.toLowerCase();
    items = items.filter((p) => (p.title || '').toLowerCase().includes(s));
  }
  return items;
}

/** Return the distinct set of categories currently in use. */
export async function fetchCategories() {
  const snap = await getDocs(collection(db, PRODUCTS));
  const set = new Set();
  snap.forEach((d) => {
    const c = d.data().category;
    if (c) set.add(c);
  });
  return Array.from(set).sort();
}

/**
 * Create a new product: uploads image to Storage, then writes Firestore doc.
 * @param {{title: string, price: number, category: string, file: File}} input
 */
export async function createProduct({ title, price, category, file }) {
  if (!file) throw new Error('An image file is required');

  const path = `products/${Date.now()}-${file.name}`;
  const fileRef = storageRef(storage, path);
  await uploadBytes(fileRef, file);
  const imageUrl = await getDownloadURL(fileRef);

  const docRef = await addDoc(collection(db, PRODUCTS), {
    title: title.trim(),
    price: Number(price),
    category: category.trim(),
    imageUrl,
    imagePath: path,
    createdAt: serverTimestamp(),
  });

  return { id: docRef.id, title, price: Number(price), category, imageUrl, imagePath: path };
}

/** Delete a product document and its associated image in Storage. */
export async function deleteProduct(product) {
  if (product.imagePath) {
    try {
      await deleteObject(storageRef(storage, product.imagePath));
    } catch (err) {
      // Non-fatal: image may already be gone.
      console.warn('Failed to remove image from Storage:', err);
    }
  }
  await deleteDoc(doc(db, PRODUCTS, product.id));
}
