'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { collection, getCountFromServer } from 'firebase/firestore';

import { db } from '@/lib/firebase';

/**
 * Admin dashboard overview — just shows collection counts as a quick summary.
 * Uses Firestore's `getCountFromServer` so we don't pay for reading all docs.
 */
export default function AdminHomePage() {
  const [stats, setStats] = useState({ products: null, orders: null });
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      getCountFromServer(collection(db, 'products')),
      getCountFromServer(collection(db, 'orders')),
    ])
      .then(([p, o]) =>
        setStats({ products: p.data().count, orders: o.data().count })
      )
      .catch((err) => setError(err.message));
  }, []);

  const cards = [
    {
      label: 'Products',
      value: stats.products,
      href: '/admin/products',
      icon: 'bi-box-seam',
      color: 'primary',
    },
    {
      label: 'Orders',
      value: stats.orders,
      href: '/admin/orders',
      icon: 'bi-receipt',
      color: 'success',
    },
  ];

  return (
    <div>
      <h1 className="h4 mb-3">Dashboard</h1>
      {error && <div className="alert alert-warning">{error}</div>}

      <div className="row g-3">
        {cards.map((c) => (
          <div key={c.label} className="col-12 col-sm-6 col-lg-4">
            <Link
              href={c.href}
              className="card text-decoration-none border-0 shadow-sm h-100"
            >
              <div className="card-body d-flex align-items-center gap-3">
                <div
                  className={`rounded-circle bg-${c.color} bg-opacity-10 text-${c.color} d-flex align-items-center justify-content-center`}
                  style={{ width: 48, height: 48 }}
                >
                  <i className={`bi ${c.icon} fs-4`} />
                </div>
                <div>
                  <div className="text-muted small">{c.label}</div>
                  <div className="h4 mb-0">
                    {c.value === null ? '—' : c.value}
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
