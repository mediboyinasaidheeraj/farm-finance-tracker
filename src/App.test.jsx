import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders farm dashboard with summary cards', () => {
  render(<App />);
  expect(screen.getByText(/Farm Finance Tracker/i)).toBeTruthy();
  expect(screen.getByText(/Net balance/i)).toBeTruthy();
});
