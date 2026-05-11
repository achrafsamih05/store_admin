'use client';

/**
 * A single product card. Pure presentation — no data fetching here.
 * Expects: { id, title, price, imageUrl, category }
 */
export default function ProductCard({ product }) {
  const { title, price, imageUrl, category } = product;

  return (
    <article className="card product-card h-100 shadow-sm">
      <div className="product-img-wrap">
        {imageUrl ? (
          // Using a plain <img> keeps things simple and works with any Storage URL
          // without needing to pre-configure next/image domains.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={title} loading="lazy" />
        ) : (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-muted">
            <i className="bi bi-image" style={{ fontSize: '2rem' }} />
          </div>
        )}
      </div>
      <div className="card-body p-2 p-md-3 d-flex flex-column">
        {category && (
          <small className="text-uppercase text-muted mb-1" style={{ fontSize: '0.7rem' }}>
            {category}
          </small>
        )}
        <h3 className="product-title mb-2">{title}</h3>
        <div className="mt-auto d-flex align-items-center justify-content-between">
          <span className="product-price">${Number(price).toFixed(2)}</span>
          <button type="button" className="btn btn-sm btn-primary" aria-label="Add to cart">
            <i className="bi bi-plus-lg" />
          </button>
        </div>
      </div>
    </article>
  );
}
