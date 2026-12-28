import { inr } from '../data.js';

export default function SummaryCards({ transactions, inventory }) {
  const income = transactions.filter((t) => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
  const lowStock = inventory.filter((i) => i.quantity <= i.reorderAt).length;
  const cards = [
    { label: 'Income (Dec)', value: inr(income), sub: 'Crop, milk & vegetables' },
    { label: 'Expenses (Dec)', value: inr(expense), sub: 'Inputs, labour & fuel' },
    { label: 'Net balance', value: inr(income - expense), sub: 'Income minus expenses' },
    { label: 'Low-stock items', value: lowStock, sub: 'At or below reorder level' },
  ];
  return (
    <div className="stats">
      {cards.map((c) => (
        <div className="card stat" key={c.label}>
          <div className="lbl">{c.label}</div>
          <div className="num">{c.value}</div>
          <div className="muted">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}
