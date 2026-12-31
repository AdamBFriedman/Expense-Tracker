import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';

describe('expense tracker', () => {
  it('adds income and decimal expenses, updates the balance, and deletes a transaction', async () => {
    const user = userEvent.setup();
    render(<App />);

    const text = screen.getByLabelText('Text');
    const amount = screen.getByLabelText(/Amount/);

    await user.type(text, 'Salary');
    await user.clear(amount);
    await user.type(amount, '100');
    await user.click(screen.getByRole('button', { name: 'Add transaction' }));

    await user.clear(text);
    await user.type(text, 'Lunch');
    await user.clear(amount);
    await user.type(amount, '-12.50');
    expect(amount).toBeValid();
    await user.click(screen.getByRole('button', { name: 'Add transaction' }));

    expect(screen.getByText('$87.50')).toBeInTheDocument();
    expect(screen.getByText('100.00')).toBeInTheDocument();
    expect(screen.getByText('12.50')).toBeInTheDocument();

    const lunch = screen.getByText('Lunch').closest('li');
    expect(lunch).not.toBeNull();
    await user.click(within(lunch).getByRole('button', { name: 'Delete Lunch' }));

    expect(screen.queryByText('Lunch')).not.toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();
  });
});
