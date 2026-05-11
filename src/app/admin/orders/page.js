'use client';

import { useEffect, useState } from 'react';

import { fetchOrders, formatOrderDate } from '@/lib/orders';

/**
 * Admin · Orders — read-only table of orders from Firestore.
 * Orders are expected to have shape:
 *   { customerName, email, items: [{ title, qty, price }], total, status, createdAt }
 */
export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const statusClass = (s) => {
    switch ((s || '').toLowerCase()) {
      case 'paid':
      case 'completed':
        return 'bg-success';
      case 'pending':
        return 'bg-warning text-dark';
      case 'cancelled':
        return 'bg-secondary';
      default:
        return 'bg-light text-dark border';
    }
  };

  return (
    <div>
      <h1 className="h4 mb-3">Orders</h1>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : error ? (
            <div className="alert alert-danger mb-0">{error}</div>
          ) : orders.length === 0 ? (
            <p className="text-muted mb-0">No orders yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th className="text-end">Total</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td>
                        <code className="small">{o.id.slice(0, 8)}</code>
                      </td>
                      <td>
                        <div>{o.customerName || '—'}</div>
                        {o.email && (
                          <small className="text-muted">{o.email}</small>
                        )}
                      </td>
                      <td>{o.items?.length ?? 0}</td>
                      <td className="text-end">
                        ${Number(o.total || 0).toFixed(2)}
                      </td>
                      <td>
                        <span className={`badge ${statusClass(o.status)}`}>
                          {o.status || 'unknown'}
                        </span>
                      </td>
                      <td>
                        <small>{formatOrderDate(o.createdAt)}</small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
