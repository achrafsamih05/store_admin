'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from '@/lib/firebase';

/**
 * Client-side auth guard for admin pages.
 * Redirects unauthenticated users to /admin/login while preserving the
 * original path via a `from` query param.
 *
 * Note: this is a UX guard only. Real security must be enforced with
 * Firestore/Storage security rules tied to the authenticated user.
 */
export default function AdminGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState({ loading: true, user: null });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setState({ loading: false, user });
      if (!user && pathname !== '/admin/login') {
        const from = encodeURIComponent(pathname || '/admin');
        router.replace(`/admin/login?from=${from}`);
      }
    });
    return () => unsub();
  }, [pathname, router]);

  if (state.loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Checking session…</span>
        </div>
      </div>
    );
  }

  if (!state.user) return null; // redirecting
  return children;
}
