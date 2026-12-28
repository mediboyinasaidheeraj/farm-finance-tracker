import { useState } from 'react';

export default function TransactionForm({ initial, onClose, onSubmit }) {
  const [form, setForm] = useState(initial || {
    date: '2026-12-28', type: 'Expense', category: 'Fertiliser', note: '', amount: '',
  });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.date) e.date = 'Date is required.';
    if (form.note.trim().length < 3) e.note = 'Add a short description.';
    if (!(Number(form.amount) > 0)) e.amount = 'Enter an amount above ₹0.';
    setErrors(e);
    if (Object.keys(e).length) return;
    onSubmit({ ...form, amount: Number(form.amount) });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <form className="card modal" onSubmit={submit} noValidate>
        <h2>{initial ? 'Edit transaction' : 'Add transaction'}</h2>
        <div className="grid2">
          <div className="field"><label>Date</label>
            <input type="date" value={form.date} onChange={set('date')} />
            {errors.date && <div className="error">{errors.date}</div>}</div>
          <div className="field"><label>Type</label>
            <select value={form.type} onChange={set('type')}>
              <option>Income</option><option>Expense</option>
            </select></div>
          <div className="field"><label>Category</label>
            <select value={form.category} onChange={set('category')}>
              {['Crop sale', 'Milk', 'Vegetables', 'Fertiliser', 'Seeds', 'Labour', 'Diesel', 'Other']
                .map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div className="field"><label>Amount (₹)</label>
            <input type="number" min="1" value={form.amount} onChange={set('amount')} placeholder="e.g. 12500" />
            {errors.amount && <div className="error">{errors.amount}</div>}</div>
        </div>
        <div className="field"><label>Description</label>
          <input value={form.note} onChange={set('note')} placeholder="What was this for?" />
          {errors.note && <div className="error">{errors.note}</div>}</div>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn">Save</button>
        </div>
      </form>
    </div>
  );
}
