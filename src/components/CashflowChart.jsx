import { inr } from '../data.js';

// Weekly income vs expense, pure CSS bars.
export default function CashflowChart({ transactions }) {
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((label, i) => {
    const inWeek = transactions.filter((t) => {
      const day = Number(t.date.slice(8, 10));
      return day > i * 7 && day <= (i + 1) * 7;
    });
    return {
      label,
      income: inWeek.filter((t) => t.type === 'Income').reduce((s, t) => s + t.amount, 0),
      expense: inWeek.filter((t) => t.type === 'Expense').reduce((s, t) => s + t.amount, 0),
    };
  });
  const max = Math.max(...weeks.flatMap((w) => [w.income, w.expense]), 1);
  return (
    <div className="card">
      <h3>Cash flow — December</h3>
      <p className="muted">Green = income, amber = expense, per week.</p>
      <div className="bars">
        {weeks.map((w) => (
          <div className="bar-wrap" key={w.label}>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', justifyContent: 'center', height: 140 }}>
              <div className="bar" title={`Income ${inr(w.income)}`}
                style={{ height: `${(w.income / max) * 130}px`, width: 26 }} />
              <div className="bar" title={`Expense ${inr(w.expense)}`}
                style={{ height: `${(w.expense / max) * 130}px`, width: 26, background: 'linear-gradient(180deg,#fbbf24,#f59e0b)' }} />
            </div>
            <div className="bar-lbl">{w.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
