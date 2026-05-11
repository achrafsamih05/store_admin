// Firestore helpers for the `orders` collection.

import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from './firebase';

const ORDERS = 'orders';

/** Fetch all orders, newest first. */
export async function fetchOrders() {
  const snap = await getDocs(
    query(collection(db, ORDERS), orderBy('createdAt', 'desc'))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Format a Firestore Timestamp (or ISO string) into a readable date. */
export function formatOrderDate(createdAt) {
  if (!createdAt) return '—';
  const date = createdAt.toDate ? createdAt.toDate() : new Date(createdAt);
  return date.toLocaleString();
}
