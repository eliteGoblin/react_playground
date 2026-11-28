import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import L04 from './lessons/L04';

test('lesson 4: Add puts a new support in the list', async () => {
  const user = userEvent.setup();
  render(<L04 />);
  await user.click(screen.getByRole('button', { name: 'Add' }));
  expect(screen.getByText(/Transport/)).toBeInTheDocument();
});
