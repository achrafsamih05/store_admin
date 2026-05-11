'use client';

import ProductCard from './ProductCard';

/**
 * Responsive product grid.
 * Bootstrap's row-cols utilities give us exactly:
 *   - 2 columns on mobile (xs, sm)
 *   - 3 columns on md
 *   - 4 columns on lg+
 * This matches the spec of "2 products per row on mobile, 4 on desktop".
 */
export default function ProductGrid({ products, loading, error }) {
  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading products…</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        Could not load products: {error}
      </div>
    );
  }

  if (!products?.length) {
    return (
      <div className="text-center text-muted py-5">
        <i className="bi bi-bag-x" style={{ fontSize: '2rem' }} />
        <p className="mt-2 mb-0">No products found.</p>
      </div>
    );
  }

  return (
    <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-2 g-md-3">
      {products.map((product) => (
        <div className="col" key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
