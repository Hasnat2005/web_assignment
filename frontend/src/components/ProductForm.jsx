import { useState } from 'react';

const empty = { name: '', price: '', category: '' };

export default function ProductForm({ onAdded }) {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault(); // stop the page from reloading
    if (!form.name.trim() || !form.category.trim() || form.price === '') {
      return setMessage('Fill in name, price and category.');
    }
    if (Number(form.price) < 0) return setMessage('Price cannot be negative.');

    setSaving(true);
    setMessage('');
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, price: Number(form.price) }),
      });
      if (!res.ok) throw new Error();
      onAdded(await res.json());
      setForm(empty);
    } catch {
      setMessage('Product was not saved. Check that the backend is running.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <label>Name<input name="name" value={form.name} onChange={change} /></label>
      <label>Price (Rs)<input name="price" type="number" value={form.price} onChange={change} /></label>
      <label>Category<input name="category" value={form.category} onChange={change} /></label>
      <button disabled={saving}>{saving ? 'Saving...' : 'Add product'}</button>
      {message && <p className="error" role="alert">{message}</p>}
    </form>
  );
}
