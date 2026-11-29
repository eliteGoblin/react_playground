// SPOILERS: answer key for practice 21.
// 1. The tests find elements by class name, so they fail when only the class names change. Find elements like
//    a user does: getByRole and getByLabelText.
// 2. queryByText returns null when there's no match, and toBeDefined passes for null. So the result test
//    passes even when no result appears. Use await findByText, which waits for the text and fails without it.
// 3. The error test only checks that the form shows an error. It also needs to check that nothing is booked:
//    expect(onBook).not.toHaveBeenCalled().
// 4. toHaveBeenCalled passes for 2 calls too, so the double-click test misses a double booking. Use
//    toHaveBeenCalledTimes(1).
// 5. The error test doesn't check for role="alert", so it misses an error that isn't announced. Use
//    getByRole('alert') with toHaveTextContent, not innerHTML.
// 6. (Review only, not checked) The name "works" doesn't say what should happen. Describe the behaviour.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BookingForm, type FormTest } from '../BookingForm';

const bookButton = () => screen.getByRole('button', { name: 'Book' });

export const tests: FormTest[] = [
  ['shows the result after booking', async Form => {
    render(<Form onBook={async () => {}} />);
    await userEvent.type(screen.getByLabelText('Participant name'), 'Ann Lee');
    await userEvent.click(bookButton());
    expect(await screen.findByText('Booked for Ann Lee')).toBeInTheDocument();
  }],

  ['shows an error and books nothing when the name is empty', async Form => {
    const onBook = vi.fn(async () => {});
    render(<Form onBook={onBook} />);
    await userEvent.click(bookButton());
    expect(screen.getByRole('alert')).toHaveTextContent('Name is required');
    expect(onBook).not.toHaveBeenCalled();
  }],

  ['books once when you double-click', async Form => {
    const onBook = vi.fn(() => new Promise<void>(() => {})); // never finishes, so the form keeps saving
    render(<Form onBook={onBook} />);
    await userEvent.type(screen.getByLabelText('Participant name'), 'Ann Lee');
    await userEvent.dblClick(bookButton());
    expect(onBook).toHaveBeenCalledTimes(1);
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
