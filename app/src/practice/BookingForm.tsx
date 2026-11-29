// The working booking form for practice 21. Don't change this file: fix the tests in P21.tsx.
import { useState, type ComponentType } from 'react';

export type BookingFormProps = { onBook: (name: string) => Promise<void> };
export type FormTest = [name: string, run: (Form: ComponentType<BookingFormProps>) => Promise<void>];

export function BookingForm({ onBook }: BookingFormProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [bookedName, setBookedName] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    setError('');
    setIsSaving(true);
    await onBook(name);
    setBookedName(name);
    setIsSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        Participant name{' '}
        <input className="name-input" value={name} onChange={e => setName(e.target.value)}
          aria-invalid={!!error} aria-describedby={error ? 'booking-error' : undefined} />
      </label>
      {error && <p id="booking-error" className="error" role="alert">{error}</p>}
      <button type="submit" className="submit-btn" disabled={isSaving}>Book</button>
      {bookedName && <p className="result">Booked for {bookedName}</p>}
    </form>
  );
}
