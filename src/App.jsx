import { useMemo, useState } from 'react';
import { seedTransactions, seedInventory, seedSales, inr } from './data.js';
import SummaryCards from './components/SummaryCards.jsx';
import CashflowChart from './components/CashflowChart.jsx';
import TransactionForm from './components/TransactionForm.jsx';

const TABS = ['Dashboard', 'Finance', 'Inventory', 'Sales'];

export default function App() {
  const [tab, setTab] = useState('Dashboard');
  const [transactions, setTransactions] = useState(seedTransactions);
  const [inventory] = useState(seedInventory);
  const [sales] = useState(seedSales);
  const [editing, setEditing] = useState(null); // null | 'new' | transaction
  const [typeFilter, setTypeFilter] = useState('All');

  const visibleTx = useMemo(
    () => transactions.filter((t) => typeFilter === 'All' || t.type === typeFilter)
      .sort((a, b) => b.date.localeCompare(a.date)),
    [transactions, typeFilter],
  );

  const saveTx = (payload) => {
    if (editing && editing !== 'new') {
      setTransactions((prev) => prev.map((t) => (t.id === editing.id ? { ...t, ...payload } : t)));
    } else {
      setTransactions((prev) => [{ id: Date.now(), ...payload }, ...prev]);
    }
  };
  const deleteTx = (id) => setTransactions((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="page">
      <header className="hero">
        <h1>🌾 Farm Finance Tracker</h1>
        <p>Sri Venkateswara Farms · 14 acres · Nalgonda district, Telangana — income, expenses, inventory and sales in one place.</p>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </nav>

      {tab === 'Dashboard' && (
        <>
          <SummaryCards transactions={transactions} inventory={inventory} />
          <CashflowChart transactions={transactions} />
        </>
      )}

      {tab === 'Finance' && (
        <div className="card">
          <div className="row" style={{ alignItems: 'center' }}>
            <h2 className="grow">Transactions</h2>
            <select style={{ width: 160 }} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option>All</option><option>Income</option><option>Expense</option>
            </select>
            <button className="btn" onClick={() => setEditing('new')}>+ Add</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Type</th><th>Amount</th><th /></tr></thead>
              <tbody>
                {visibleTx.map((t) => (
                  <tr key={t.id}>
                    <td>{t.date}</td>
                    <td><strong>{t.note}</strong></td>
                    <td>{t.category}</td>
                    <td><span className={`badge ${t.type === 'Income' ? 'green' : 'amber'}`}>{t.type}</span></td>
                    <td>{inr(t.amount)}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <button className="btn small ghost" onClick={() => setEditing(t)}>Edit</button>{' '}
                      <button className="btn small danger" onClick={() => deleteTx(t.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'Inventory' && (
        <div className="card">
          <h2>Inventory</h2>
          <p className="muted">Items at or below reorder level are flagged so inputs are bought before they run out.</p>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead><tr><th>Item</th><th>In stock</th><th>Reorder at</th><th>Status</th></tr></thead>
              <tbody>
                {inventory.map((i) => (
                  <tr key={i.id}>
                    <td><strong>{i.item}</strong></td>
                    <td>{i.quantity} {i.unit}</td>
                    <td>{i.reorderAt} {i.unit}</td>
                    <td>{i.quantity <= i.reorderAt
                      ? <span className="badge red">Reorder soon</span>
                      : <span className="badge green">Healthy</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'Sales' && (
        <div className="card">
          <h2>Sales</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead><tr><th>Date</th><th>Produce</th><th>Quantity</th><th>Buyer</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {sales.map((s) => (
                  <tr key={s.id}>
                    <td>{s.date}</td><td><strong>{s.produce}</strong></td><td>{s.quantity}</td>
                    <td>{s.buyer}</td><td>{inr(s.amount)}</td>
                    <td><span className={`badge ${s.status === 'Paid' ? 'green' : 'amber'}`}>{s.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {editing && (
        <TransactionForm
          initial={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSubmit={saveTx}
        />
      )}
    </div>
  );
}
