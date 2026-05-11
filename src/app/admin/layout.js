'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';

import AdminGuard from '@/components/AdminGuard';
import { auth } from '@/lib/firebase';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: 'bi-speedometer2', exact: true },
  { href: '/admin/products', label: 'Products', icon: 'bi-box-seam' },
  { href: '/admin/orders', label: 'Orders', icon: 'bi-receipt' },
];

/**
 * Admin shell: sidebar navigation + content area, protected by AdminGuard.
 * The public Navbar/BottomNav are still rendered by the root layout, but the
 * BottomNav hides itself on /admin/* so mobile admins get a clean layout.
 */
export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  // The login page should not be inside the auth guard — otherwise it would
  // redirect in a loop. Render it as a plain shell instead.
  if (pathname === '/admin/login') {
    return <div className="min-vh-100 bg-light">{children}</div>;
  }

  const handleSignOut = async () => {
    await signOut(auth);
    router.replace('/admin/login');
  };

  return (
    <AdminGuard>
      <div className="container-fluid">
        <div className="row">
          <aside className="col-12 col-md-3 col-lg-2 admin-sidebar bg-white border-end p-3">
            <h2 className="h6 text-uppercase text-muted mb-3">Admin</h2>
            <ul className="nav flex-column gap-1">
              {NAV.map(({ href, label, icon, exact }) => {
                const active = exact ? pathname === href : pathname?.startsWith(href);
                return (
                  <li key={href} className="nav-item">
                    <Link
                      href={href}
                      className={`nav-link d-flex align-items-center gap-2 rounded ${
                        active ? 'active' : ''
                      }`}
                    >
                      <i className={`bi ${icon}`} />
                      <span>{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <hr />
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary w-100"
              onClick={handleSignOut}
            >
              <i className="bi bi-box-arrow-right me-1" />
              Sign out
            </button>
          </aside>

          <section className="col-12 col-md-9 col-lg-10 py-3 py-md-4">
            {children}
          </section>
        </div>
      </div>
    </AdminGuard>
  );
}
