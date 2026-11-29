// SPOILERS: these are the checks for practice 18 to 21. Do your review before you read them.
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState, type ComponentType } from 'react';
import { BookingForm, type BookingFormProps, type FormTest } from './BookingForm';
import { click, contrast, renderCount, type Check } from './specHelpers';

// P20: these work with any kind of label, button or button name.
const requestInput = () => document.querySelector('input')!;
const clickAdd = () => userEvent.click(screen.getByText('Add request'));
const removeButton = (text: string) =>
  screen.getAllByRole('listitem').find(li => li.textContent!.includes(text))!.querySelector('button')!;

// P21: other versions of BookingForm. 'new class names' works; each of the others has one bug.
type Version = 'new class names' | 'no result' | 'books without a name' | 'books twice' | 'quiet error';

function makeForm(version: Version) {
  const className = (name: string) => (version === 'new class names' ? `new-${name}` : name);

  return function OtherBookingForm({ onBook }: BookingFormProps) {
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [bookedName, setBookedName] = useState('');

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
      e.preventDefault();
      if (!name.trim()) {
        setError('Name is required');
        if (version === 'books without a name') await onBook(name);
        return;
      }
      setError('');
      setIsSaving(version !== 'books twice');
      await onBook(name);
      if (version !== 'no result') setBookedName(name);
      setIsSaving(false);
    }

    return (
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Participant name{' '}
          <input className={className('name-input')} value={name} onChange={e => setName(e.target.value)} />
        </label>
        {error && <p className={className('error')} role={version === 'quiet error' ? undefined : 'alert'}>{error}</p>}
        <button type="submit" className={className('submit-btn')} disabled={isSaving}>Book</button>
        {bookedName && <p className={className('result')}>Booked for {bookedName}</p>}
      </form>
    );
  };
}

// Runs the tests from P21.tsx on one form, and returns the names of the tests that fail.
async function failedTests(module: Record<string, unknown>, Form: ComponentType<BookingFormProps>) {
  const failed: string[] = [];
  for (const [name, run] of module.tests as FormTest[]) {
    try {
      await run(Form);
    } catch {
      failed.push(name);
    } finally {
      cleanup();
    }
  }
  return failed;
}

const catches = (version: Version): Check[1] => async (_C, module) => {
  expect(await failedTests(module, BookingForm), 'These tests fail on the working form').toEqual([]);
  expect(await failedTests(module, makeForm(version)), 'None of your tests found the problem').not.toEqual([]);
};

export const checks18to21: Record<string, Check[]> = {
  P18: [
    ['leaves the user card alone when you open Help', async C => {
      render(<C />);
      const before = renderCount('Card');
      await click('Help');
      expect(screen.getByText('Ask your support coordinator.')).toBeInTheDocument();
      expect(renderCount('Card')).toBe(before);
    }],
    ['leaves the user card alone when you change the text size', async C => {
      render(<C />);
      const before = renderCount('Card');
      await click('Bigger text');
      expect(screen.getByText('Your plan ends in June.')).toHaveStyle({ fontSize: '18px' });
      expect(renderCount('Card')).toBe(before);
    }],
    ['lets you log out and log in again', async C => {
      render(<C />);
      await click('Log out');
      expect(screen.queryByText(/Ann Lee/)).not.toBeInTheDocument();
      await click('Log in');
      expect(screen.getByText(/Ann Lee/)).toBeInTheDocument();
    }],
    ['stores nothing in the browser when you log in', async C => {
      localStorage.clear();
      sessionStorage.clear();
      render(<C />);
      await click('Log in');
      expect(localStorage).toHaveLength(0);
      expect(sessionStorage).toHaveLength(0);
    }],
    ['works for people who cannot see the photo', C => {
      const { container } = render(<C />);
      expect(container.querySelector('img')).toHaveAttribute('alt');
    }],
  ],
  P19: [
    ['leaves the rows alone while you type a message', C => {
      render(<C />);
      const before = renderCount('City Rehab');
      fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } });
      expect(renderCount('City Rehab')).toBe(before);
    }],
    ['leaves the price information alone while you type a message', C => {
      render(<C />);
      const before = renderCount('Info');
      fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } });
      expect(renderCount('Info')).toBe(before);
    }],
    ['does no sorting while you type a message', C => {
      const compare = vi.spyOn(String.prototype, 'localeCompare');
      render(<C />);
      expect(compare).toHaveBeenCalled();
      compare.mockClear();
      fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } });
      expect(compare).not.toHaveBeenCalled();
    }],
    ['shows only the providers that match the filter', C => {
      render(<C />);
      fireEvent.change(screen.getByLabelText('Filter'), { target: { value: 'care' } });
      expect(screen.getAllByRole('listitem')).toHaveLength(1);
      expect(screen.getByRole('button', { name: 'Care Connect' })).toBeInTheDocument();
    }],
    ['shows the provider you select', async C => {
      render(<C />);
      await click('City Rehab');
      expect(screen.getByText('Selected: City Rehab')).toBeInTheDocument();
    }],
  ],
  P20: [
    ['tells screen reader users what to type', C => {
      render(<C />);
      expect(requestInput()).toHaveAccessibleName(/new request/i);
    }],
    ['adds a request without a mouse', async C => {
      render(<C />);
      await userEvent.type(requestInput(), 'Grab bar{Enter}');
      expect(screen.getByText(/Grab bar/)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Add request' })).toBeInTheDocument();
    }],
    ['announces the error', async C => {
      render(<C />);
      await clickAdd();
      expect(screen.getByRole('alert')).toHaveTextContent('Enter the support you need');
    }],
    ['explains the error when you return to the box', async C => {
      render(<C />);
      await clickAdd();
      expect(requestInput()).toBeInvalid();
      expect(requestInput()).toHaveAccessibleDescription(/Enter the support you need/);
    }],
    ['takes you to the box that needs fixing', async C => {
      render(<C />);
      await clickAdd();
      expect(requestInput()).toHaveFocus();
    }],
    ['has text that is easy to read', C => {
      render(<C />);
      const { color, backgroundColor } = screen.getByText('For example: grab rail').style;
      expect(contrast(color || 'rgb(0, 0, 0)', backgroundColor || 'rgb(255, 255, 255)')).toBeGreaterThanOrEqual(4.5);
    }],
    ['says which request each button removes', C => {
      render(<C />);
      expect(removeButton('Shower rail')).toHaveAccessibleName(/shower rail/i);
    }],
    ['keeps your place on the page after you remove a request', async C => {
      render(<C />);
      removeButton('Shower rail').focus();
      await userEvent.keyboard('{Enter}');
      expect(screen.queryByText(/Shower rail/)).not.toBeInTheDocument();
      expect(document.body).not.toHaveFocus();
    }],
  ],
  P21: [
    ['your tests pass on the working form', async (_C, module) => {
      expect((module.tests as FormTest[]).length).toBeGreaterThan(0);
      expect(await failedTests(module, BookingForm)).toEqual([]);
    }],
    ['your tests pass when only the design changes', async (_C, module) => {
      expect(await failedTests(module, makeForm('new class names'))).toEqual([]);
    }],
    ['your tests notice when the result never appears', catches('no result')],
    ['your tests notice when a booking has no name', catches('books without a name')],
    ['your tests notice a double booking', catches('books twice')],
    ['your tests notice when screen readers miss the error', catches('quiet error')],
  ],
};
