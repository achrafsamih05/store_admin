'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { fetchCategories } from '@/lib/products';

/**
 * Top navigation bar:
 *  - Brand (links home)
 *  - Centered search input
 *  - Category dropdown
 *  - Account / Cart quick links (shown on >= md)
 */
export default function Navbar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const activeCategory = searchParams.get('category') || '';

  useEffect(() => {
    let mounted = true;
    fetchCategories()
      .then((cats) => mounted && setCategories(cats))
      .catch(() => {
        /* Firestore may be empty or misconfigured — just show no categories. */
      });
    return () => {
      mounted = false;
    };
  }, []);

  const pushWith = (updates) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v) params.set(k, v);
      else params.delete(k);
    });
    router.push(`/?${params.toString()}`);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    pushWith({ q: search.trim() });
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container-fluid px-3 px-md-4 gap-2">
        <Link href="/" className="navbar-brand fw-bold text-primary">
          Shopy
        </Link>

        {/* Centered search bar */}
        <form
          onSubmit={onSubmit}
          className="d-flex flex-grow-1 mx-md-4"
          role="search"
          aria-label="Product search"
        >
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0">
              <i className="bi bi-search" />
            </span>
            <input
              type="search"
              className="form-control border-start-0"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </form>

        {/* Category dropdown */}
        <div className="dropdown">
          <button
            className="btn btn-outline-secondary dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="bi bi-grid me-1" />
            <span className="d-none d-sm-inline">
              {activeCategory || 'Categories'}
            </span>
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            <li>
              <button
                type="button"
                className={`dropdown-item ${!activeCategory ? 'active' : ''}`}
                onClick={() => pushWith({ category: '' })}
              >
                All categories
              </button>
            </li>
            {categories.length > 0 && <li><hr className="dropdown-divider" /></li>}
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  className={`dropdown-item ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => pushWith({ category: cat })}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop-only quick links (mobile uses bottom nav) */}
        <div className="d-none d-md-flex align-items-center gap-1 ms-2">
          <Link href="/cart" className="btn btn-light" aria-label="Cart">
            <i className="bi bi-cart3" />
          </Link>
          <Link href="/account" className="btn btn-light" aria-label="Account">
            <i className="bi bi-person" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
