// Seed data for the demo farm (Telangana context). In production these
// records come from REST APIs — see the school-management-dashboard repo
// for the async data-layer pattern.
export const seedTransactions = [
  { id: 1, date: '2026-12-02', type: 'Income', category: 'Crop sale', note: 'Paddy — 42 quintals to mill', amount: 94500 },
  { id: 2, date: '2026-12-05', type: 'Expense', category: 'Fertiliser', note: 'Urea + DAP for rabi sowing', amount: 18400 },
  { id: 3, date: '2026-12-08', type: 'Expense', category: 'Labour', note: 'Transplanting crew — 12 workers', amount: 9600 },
  { id: 4, date: '2026-12-11', type: 'Income', category: 'Milk', note: 'Dairy cooperative — November', amount: 22150 },
  { id: 5, date: '2026-12-14', type: 'Expense', category: 'Diesel', note: 'Tractor + borewell pump', amount: 7300 },
  { id: 6, date: '2026-12-18', type: 'Income', category: 'Vegetables', note: 'Tomato + chilli, Rythu Bazaar', amount: 15800 },
  { id: 7, date: '2026-12-21', type: 'Expense', category: 'Seeds', note: 'Groundnut seed — 80 kg', amount: 11200 },
];

export const seedInventory = [
  { id: 1, item: 'Paddy seed (BPT 5204)', quantity: 240, unit: 'kg', reorderAt: 100 },
  { id: 2, item: 'Urea fertiliser', quantity: 18, unit: 'bags', reorderAt: 25 },
  { id: 3, item: 'DAP fertiliser', quantity: 30, unit: 'bags', reorderAt: 15 },
  { id: 4, item: 'Neem pesticide', quantity: 12, unit: 'litres', reorderAt: 10 },
  { id: 5, item: 'Cattle feed', quantity: 460, unit: 'kg', reorderAt: 200 },
  { id: 6, item: 'Diesel', quantity: 85, unit: 'litres', reorderAt: 100 },
];

export const seedSales = [
  { id: 1, date: '2026-12-02', produce: 'Paddy', quantity: '42 qtl', buyer: 'Sri Lakshmi Rice Mill', amount: 94500, status: 'Paid' },
  { id: 2, date: '2026-12-11', produce: 'Milk', quantity: '610 L', buyer: 'Vijaya Dairy Coop.', amount: 22150, status: 'Paid' },
  { id: 3, date: '2026-12-18', produce: 'Tomato', quantity: '38 crates', buyer: 'Rythu Bazaar, Mehdipatnam', amount: 15800, status: 'Paid' },
  { id: 4, date: '2026-12-24', produce: 'Chilli (dry)', quantity: '6 qtl', buyer: 'Guntur Mirchi Yard trader', amount: 48600, status: 'Pending' },
];

export const inr = (n) => '₹' + n.toLocaleString('en-IN');
