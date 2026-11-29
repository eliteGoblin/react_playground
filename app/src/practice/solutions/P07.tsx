// SPOILERS: answer key for practice 7.
// 1. bookings.length && ... shows "0" when there are no bookings.
// 2. There's no loading state, so the page says "No bookings yet." while it's still loading.
// 3. The code checks for 'failed', but the status is 'error', so the error never shows.
// 4. status: string hides bug 3. Use a union type so TypeScript reports it.
// 5. Accessibility: the error has no role="alert", so screen readers may not announce it. Red is the only
//    visual cue, so also start the text with "Error:".
// 6. Both SearchBoxes are the same component in the same place, so React keeps the state: a typed
//    name stays in the NDIS number box. Give each one its own key.
// Also worth raising: the nested ternary is hard to read. Use early returns.
import { useState } from 'react';

const statuses = ['loading', 'error', 'empty', 'success'] as const;
type Status = (typeof statuses)[number];
const sampleBookings = ['Physio, Monday 9am', 'Cleaning, Tuesday 2pm'];

function SearchBox({ label }: { label: string }) {
  const [text, setText] = useState('');
  return <label>{label} <input value={text} onChange={e => setText(e.target.value)} /></label>;
}

function Bookings({ status, bookings }: { status: Status; bookings: string[] }) {
  if (status === 'loading') return <p role="status">Loading…</p>;
  if (status === 'error') return <p role="alert">Error: Could not load bookings.</p>;
  if (bookings.length === 0) return <p>No bookings yet.</p>;
  return <ul>{bookings.map(b => <li key={b}>{b}</li>)}</ul>;
}

export default function P07() {
  const [status, setStatus] = useState<Status>('loading');
  const [isByNumber, setIsByNumber] = useState(false);
  const bookings = status === 'success' ? sampleBookings : [];

  return (
    <>
      <button type="button" onClick={() => setIsByNumber(!isByNumber)}>Switch search</button>
      {isByNumber
        ? <SearchBox key="number" label="NDIS number" />
        : <SearchBox key="name" label="Participant name" />}
      <p>
        {statuses.map(s => <button key={s} type="button" onClick={() => setStatus(s)}>{s}</button>)}
      </p>
      <Bookings status={status} bookings={bookings} />
    </>
  );
}
