// Practice 21: tests for a booking form. Review the tests out loud first, then fix them.
// The form in BookingForm.tsx works, so only change the tests. They all pass now, but that isn't enough.
// "npm run check P21" runs your tests on the working form, and on other versions of it. Your tests should
// pass when a form works for users, and fail when it doesn't.
// In a real test file, each test would be: test('works', async () => { ... })
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BookingForm, type FormTest } from './BookingForm';

export const tests: FormTest[] = [
  ['works', async Form => {
    const { container } = render(<Form onBook={async () => {}} />);
    await userEvent.type(container.querySelector('.name-input')!, 'Ann Lee');
    await userEvent.click(container.querySelector('.submit-btn')!);
    expect(screen.queryByText('Booked for Ann Lee')).toBeDefined();
  }],

  ['shows an error when the name is empty', async Form => {
    const { container } = render(<Form onBook={async () => {}} />);
    await userEvent.click(container.querySelector('.submit-btn')!);
    expect(container.querySelector('.error')!.innerHTML).toBe('Name is required');
  }],

  ['handles a double click', async Form => {
    const onBook = vi.fn(() => new Promise<void>(() => {})); // never finishes, so the form keeps saving
    const { container } = render(<Form onBook={onBook} />);
    await userEvent.type(container.querySelector('.name-input')!, 'Ann Lee');
    await userEvent.dblClick(container.querySelector('.submit-btn')!);
    expect(onBook).toHaveBeenCalled();
  }],
];

export default function P21() {
  return (
    <>
      <BookingForm onBook={async () => {}} />
      <p>Tests for this form:</p>
      <ul>{tests.map(([name]) => <li key={name}>{name}</li>)}</ul>
    </>
  );
}
