import Link from 'next/link';

export const metadata = { title: 'Cart · Shopy' };

/**
 * Minimal Cart page placeholder.
 * In a real app this would read from a cart store (Zustand/Context/localStorage)
 * and show line items + a checkout button.
 */
export default function CartPage() {
  return (
    <div className="container py-4">
      <h1 className="h4 mb-4">Your cart</h1>

      <div className="card border-0 shadow-sm">
        <div className="card-body text-center py-5">
          <i
            className="bi bi-cart3 text-muted"
            style={{ fontSize: '3rem' }}
            aria-hidden="true"
          />
          <h2 className="h5 mt-3">Your cart is empty</h2>
          <p className="text-muted mb-4">
            Browse the store and add some products to get started.
          </p>
          <Link href="/" className="btn btn-primary">
            <i className="bi bi-arrow-left me-2" />
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
