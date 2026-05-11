import Link from 'next/link';

export const metadata = { title: 'Account · Shopy' };

/**
 * Account page — placeholder for a future customer-side Firebase Auth flow.
 * Provides a link to the admin area for staff.
 */
export default function AccountPage() {
  return (
    <div className="container py-4">
      <h1 className="h4 mb-4">Account</h1>

      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body text-center py-5">
          <i
            className="bi bi-person-circle text-muted"
            style={{ fontSize: '3rem' }}
            aria-hidden="true"
          />
          <h2 className="h5 mt-3">You are not signed in</h2>
          <p className="text-muted mb-4">
            Customer accounts are coming soon. Check back later!
          </p>
          <button type="button" className="btn btn-primary" disabled>
            Sign in
          </button>
        </div>
      </div>

      <div className="text-center">
        <Link href="/admin" className="small text-muted">
          <i className="bi bi-shield-lock me-1" />
          Staff login
        </Link>
      </div>
    </div>
  );
}
