// SPOILERS: these are the checks for practice 9 to 11. Do your review before you read them.
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { click, renderCount, type Check } from './specHelpers';

// P09's search box is the first input. This works with any kind of label.
const searchBox = () => document.querySelector('input')!;

export const checks9to11: Record<string, Check[]> = {
  P09: [
    ['keeps your notes while you search', async C => {
      render(<C />);
      await userEvent.type(screen.getByLabelText('Note for Ann Lee'), 'call Monday');
      await userEvent.type(searchBox(), 'Ann');
      expect(screen.getByLabelText('Note for Ann Lee')).toHaveValue('call Monday');
    }],
    ['numbers the people from 1, also after a search', async C => {
      render(<C />);
      const rows = () => screen.getAllByRole('listitem').map(li => li.textContent!.trim());
      expect(rows()).toEqual(['1. Ann Lee', '2. Bob Nguyen', '3. Joanne Park']);
      await userEvent.type(searchBox(), 'Bob');
      expect(rows()).toEqual(['1. Bob Nguyen']);
    }],
    ['leaves the budget alone while you type a message', async C => {
      render(<C />);
      const before = renderCount('Budget');
      await userEvent.type(screen.getByLabelText('Message to the team'), 'Hello');
      expect(screen.getByLabelText('Message to the team')).toHaveValue('Hello');
      expect(renderCount('Budget')).toBe(before);
    }],
    ['finds everyone who matches the search', async C => {
      render(<C />);
      await userEvent.type(searchBox(), 'ann');
      expect(screen.getByText(/Ann Lee/)).toBeInTheDocument();
      expect(screen.getByText(/Joanne Park/)).toBeInTheDocument();
    }],
    ['lets screen reader users find the search box', C => {
      render(<C />);
      expect(screen.getByRole('textbox', { name: /search/i })).toBe(searchBox());
    }],
  ],
  P10: [
    ['updates the details when you approve a shift', async C => {
      render(<C />);
      await click('Sam Hill');
      await click('Approve');
      expect(screen.getByText(/Sam Hill.*: approved/)).toBeInTheDocument();
    }],
    ['shows the right number of pending shifts', async C => {
      render(<C />);
      await click('Sam Hill');
      await click('Approve');
      expect(screen.getByText('Pending shifts: 1')).toBeInTheDocument();
      await click('Undo');
      expect(screen.getByText('Pending shifts: 2')).toBeInTheDocument();
    }],
    ['keeps the list up to date with the filter', async C => {
      render(<C />);
      await click('Pending');
      await click('Sam Hill');
      await click('Approve');
      expect(screen.queryByRole('button', { name: 'Sam Hill' })).not.toBeInTheDocument();
      await click('All');
      expect(screen.getByRole('button', { name: 'Sam Hill' })).toBeInTheDocument();
    }],
    ["shows each worker's own details", async C => {
      render(<C />);
      await click('Sam Hill');
      await click('Priya Rao');
      expect(screen.getByText(/Priya Rao, 0400 000 002/)).toBeInTheDocument();
    }],
    ['tells screen reader users which filter is on', async C => {
      render(<C />);
      await click('Pending');
      expect(screen.getByRole('button', { name: 'Pending', pressed: true })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'All', pressed: false })).toBeInTheDocument();
    }],
  ],
  P11: [
    ['moves to the right box when you click its label', async C => {
      render(<C />);
      await userEvent.click(screen.getByText('Contact email'));
      await userEvent.keyboard('ann@example.com');
      expect(screen.getByDisplayValue('ann@example.com')).toBe(document.activeElement);
      expect(screen.getByLabelText('Contact email')).toHaveValue('ann@example.com');
      expect(screen.getByLabelText('Contact name')).toHaveValue('');
    }],
    ['helps the browser fill in the contact details', C => {
      render(<C />);
      const [name, email] = screen.getAllByRole('textbox');
      expect(name).toHaveAttribute('autocomplete', 'name');
      expect(email).toHaveAttribute('autocomplete', 'email');
      expect(email).toHaveAttribute('type', 'email');
    }],
    ['explains a wrong email to screen reader users', C => {
      render(<C />);
      const [, email] = screen.getAllByRole('textbox');
      fireEvent.change(email, { target: { value: 'ann' } });
      expect(email).toHaveAccessibleDescription('Enter a full email address');
      expect(email).toBeInvalid();
    }],
    ['changes the text size without extra work for the report', async C => {
      render(<C />);
      const before = renderCount('Report');
      await click('Bigger text');
      expect(screen.getByRole('button', { name: 'Bigger text' }).parentElement).toHaveStyle({ fontSize: '18px' });
      expect(renderCount('Report')).toBe(before);
    }],
    ['shows every amount in the same style', C => {
      render(<C />);
      expect(screen.getByText('Plan total: $52,000')).toBeInTheDocument();
      expect(screen.getByText('Used so far: $12,000')).toBeInTheDocument();
    }],
  ],
};
