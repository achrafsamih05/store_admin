'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import ProductGrid from '@/components/ProductGrid';
import { fetchProducts } from '@/lib/products';

/**
 * Storefront home page.
 * Reads `category` and `q` from the URL (set by the Navbar) and fetches
 * the matching products from Firestore.
 */
function HomeContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category') || '';
  const q = searchParams.get('q') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchProducts({ category, search: q })
      .then((items) => {
        if (!cancelled) setProducts(items);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Unknown error');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, q]);

  const heading = category
    ? `${category}${q ? ` · "${q}"` : ''}`
    : q
    ? `Results for "${q}"`
    : 'All products';

  return (
    <div className="container py-3 py-md-4">
      <header className="d-flex align-items-baseline justify-content-between mb-3">
        <h1 className="h4 mb-0">{heading}</h1>
        {!loading && products.length > 0 && (
          <small className="text-muted">{products.length} items</small>
        )}
      </header>

      <ProductGrid products={products} loading={loading} error={error} />
    </div>
  );
}

export default function HomePage() {
  // useSearchParams requires a Suspense boundary at the page level in App Router.
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
