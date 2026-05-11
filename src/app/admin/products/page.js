'use client';

import { useEffect, useState } from 'react';

import {
  createProduct,
  deleteProduct,
  fetchProducts,
} from '@/lib/products';

/**
 * Admin · Products
 *  - Upload form: title, price, category, image file
 *    → uploads the image to Firebase Storage, then writes a Firestore doc.
 *  - List of existing products with a delete action.
 */
export default function AdminProductsPage() {
  const [items, setItems] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  const [form, setForm] = useState({
    title: '',
    price: '',
    category: '',
    file: null,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'success'|'error', text }

  const reload = () => {
    setLoadingList(true);
    fetchProducts()
      .then(setItems)
      .catch((err) => setMessage({ type: 'error', text: err.message }))
      .finally(() => setLoadingList(false));
  };

  useEffect(reload, []);

  const updateField = (key) => (e) => {
    const value = key === 'file' ? e.target.files?.[0] ?? null : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!form.title || !form.price || !form.category || !form.file) {
      setMessage({ type: 'error', text: 'Please fill in all fields and select an image.' });
      return;
    }

    setSaving(true);
    try {
      await createProduct(form);
      setMessage({ type: 'success', text: 'Product added.' });
      setForm({ title: '', price: '', category: '', file: null });
      // Reset the <input type="file">
      e.target.reset();
      reload();
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to save product.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    if (!confirm(`Delete "${product.title}"?`)) return;
    try {
      await deleteProduct(product);
      reload();
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Delete failed.' });
    }
  };

  return (
    <div>
      <h1 className="h4 mb-3">Products</h1>

      {/* Upload form */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h6 mb-3">Add a new product</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label htmlFor="title" className="form-label">Title</label>
                <input
                  id="title"
                  className="form-control"
                  value={form.title}
                  onChange={updateField('title')}
                  required
                />
              </div>
              <div className="col-6 col-md-3">
                <label htmlFor="price" className="form-label">Price (USD)</label>
                <input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control"
                  value={form.price}
                  onChange={updateField('price')}
                  required
                />
              </div>
              <div className="col-6 col-md-3">
                <label htmlFor="category" className="form-label">Category</label>
                <input
                  id="category"
                  className="form-control"
                  value={form.category}
                  onChange={updateField('category')}
                  required
                />
              </div>
              <div className="col-12">
                <label htmlFor="file" className="form-label">Image</label>
                <input
                  id="file"
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={updateField('file')}
                  required
                />
              </div>
            </div>

            {message && (
              <div
                className={`alert mt-3 mb-0 ${
                  message.type === 'success' ? 'alert-success' : 'alert-danger'
                }`}
                role="alert"
              >
                {message.text}
              </div>
            )}

            <div className="mt-3 d-flex justify-content-end">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Uploading…' : 'Add product'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Product list */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h2 className="h6 mb-3">Existing products ({items.length})</h2>

          {loadingList ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : items.length === 0 ? (
            <p className="text-muted mb-0">No products yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th style={{ width: 72 }}>Image</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th className="text-end">Price</th>
                    <th style={{ width: 100 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((p) => (
                    <tr key={p.id}>
                      <td>
                        {p.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.imageUrl}
                            alt={p.title}
                            width={56}
                            height={56}
                            style={{ objectFit: 'cover', borderRadius: 6 }}
                          />
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td>{p.title}</td>
                      <td>
                        <span className="badge bg-light text-dark">{p.category}</span>
                      </td>
                      <td className="text-end">${Number(p.price).toFixed(2)}</td>
                      <td className="text-end">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(p)}
                          aria-label={`Delete ${p.title}`}
                        >
                          <i className="bi bi-trash" />
                        </button>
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
