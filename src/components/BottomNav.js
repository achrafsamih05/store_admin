'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { href: '/', label: 'Home', icon: 'bi-house-door' },
  { href: '/cart', label: 'Cart', icon: 'bi-cart3' },
  { href: '/account', label: 'Account', icon: 'bi-person' },
];

/**
 * Fixed bottom navigation bar shown on mobile screens only.
 * Styling lives in globals.css (.bottom-nav). Hidden on >= md via media query.
 */
export default function BottomNav() {
  const pathname = usePathname();

  // Hide on admin routes — admins use the admin layout/sidebar instead.
  if (pathname?.startsWith('/admin')) return null;

  return (
    <nav className="bottom-nav d-md-none" aria-label="Primary mobile">
      {ITEMS.map(({ href, label, icon }) => {
        const isActive = href === '/' ? pathname === '/' : pathname?.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`bottom-nav__item ${isActive ? 'is-active' : ''}`}
          >
            <i className={`bi ${icon}`} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
