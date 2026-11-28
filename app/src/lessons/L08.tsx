// Lesson 8: Forms with controlled inputs (fast-track version)
// Controlled = value comes from state, and onChange updates that state.
import { useState } from 'react';
import { Compare } from '../shared/Compare';

type BookingForm = { name: string; service: string; date: string; notes: string; agree: boolean };
type Booking = BookingForm & { id: number };

// Every field has a starting value, so no input ever gets value={undefined}.
const emptyForm: BookingForm = { name: '', service: 'Physio', date: '', notes: '', agree: false };

const SAVE_DELAY_MS = 1000;
const fakeSave = () => new Promise<void>(resolve => setTimeout(resolve, SAVE_DELAY_MS));

const formStyle = { display: 'grid', gap: 8, maxWidth: 360 };

function Working() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // One handler for all the text-like fields: [name] uses the input's name attribute as the object key.
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Name is required');
      return;
    }
    setError('');
    setIsSaving(true);
    await fakeSave(); // a real API call also needs try/catch/finally (lesson 13)
    setBookings(prev => [...prev, { ...form, id: prev.length + 1 }]); // immutable add (lesson 4)
    setForm(emptyForm);
    setIsSaving(false);
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate style={formStyle}>
        {/* htmlFor matches the input's id. aria-describedby links the error message to the input. */}
        <label htmlFor="name">Participant name (required)</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} required
          aria-invalid={!!error} aria-describedby={error ? 'name-error' : undefined} />
        {error && <p id="name-error" role="alert">{error}</p>}

        <label htmlFor="service">Service</label>
        <select id="service" name="service" value={form.service} onChange={handleChange}>
          <option>Physio</option>
          <option>Occupational therapy</option>
        </select>

        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />

        <label htmlFor="notes">Notes</label>
        <textarea id="notes" name="notes" value={form.notes} onChange={handleChange} />

        {/* A checkbox uses checked, not value. */}
        <label>
          <input type="checkbox" checked={form.agree}
            onChange={e => setForm(prev => ({ ...prev, agree: e.target.checked }))} /> Send me a reminder
        </label>

        {/* Disabled while saving, so a double click can't book twice. */}
        <button type="submit" disabled={isSaving}>{isSaving ? 'Saving…' : 'Book'}</button>
      </form>
      <ul>
        {bookings.map(b => (
          <li key={b.id}>
            {b.name}: {b.service}{b.date && `, ${b.date}`}{b.notes && ` (${b.notes})`}{b.agree && ', reminder on'}
          </li>
        ))}
      </ul>
    </>
  );
}

type BadForm = { name?: string; worker: string; notes: string };

function Broken() {
  // ❌ BUG 1: name starts as undefined, so its input starts uncontrolled.
  // Type in it and the console warns "changing an uncontrolled input to be controlled".
  const [form, setForm] = useState<BadForm>({ worker: '', notes: '' });
  const [bookings, setBookings] = useState<{ id: number; name: string }[]>([]);

  // ❌ BUG 2: mutates state and passes the same reference back. There's no re-render, so React puts the old text back.
  function handleNotes(e: React.ChangeEvent<HTMLTextAreaElement>) {
    form.notes = e.target.value;
    setForm(form);
  }

  // ❌ BUG 3: there's no saving state, so every extra click during the 1-second save adds another booking.
  // ❌ BUG 4: there's no validation, so an empty name is accepted.
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await fakeSave();
    setBookings(prev => [...prev, { id: prev.length + 1, name: form.name || '(no name)' }]);
  }

  return (
    <>
      <form onSubmit={handleSubmit} style={formStyle}>
        {/* ❌ BUG 5 (all three fields): a placeholder isn't a label. It disappears as soon as you type. */}
        <input placeholder="Name" value={form.name}
          onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} />
        {/* ❌ BUG 6: value without onChange. You can't type here, and the console warns. */}
        <input placeholder="Support worker" value={form.worker} />
        <textarea placeholder="Notes" value={form.notes} onChange={handleNotes} />
        <button type="submit">Book</button>
      </form>
      <ul>
        {bookings.map(b => <li key={b.id}>{b.name}</li>)}
      </ul>
    </>
  );
}

export default function L08() {
  return (
    <Compare
      title="8. Forms"
      good={<Working />}
      bad={<Broken />}
      whatToNotice="in the broken version, try typing in all 3 fields, then click Book 3 times quickly. Two fields ignore your typing, and you get 3 bookings. Keep the console open for the warnings."
    />
  );
}
