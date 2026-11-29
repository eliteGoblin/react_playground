// Practice 7: bookings screen. Review it out loud first, then fix it to match the target.
import { useState } from 'react';

const statuses = ['loading', 'error', 'empty', 'success'];
const sampleBookings = ['Physio, Monday 9am', 'Cleaning, Tuesday 2pm'];

function SearchBox({ label }: { label: string }) {
  const [text, setText] = useState('');
  return <label>{label} <input value={text} onChange={e => setText(e.target.value)} /></label>;
}

function Bookings({ status, bookings }: { status: string; bookings: string[] }) {
  return (
    <div>
      {bookings.length && <ul>{bookings.map(b => <li key={b}>{b}</li>)}</ul>}
      {status === 'failed' ? <p style={{ color: 'red' }}>Could not load bookings.</p>
        : bookings.length === 0 ? <p>No bookings yet.</p> : null}
    </div>
  );
}

export default function P07() {
  const [status, setStatus] = useState('loading');
  const [isByNumber, setIsByNumber] = useState(false);
  const bookings = status === 'success' ? sampleBookings : [];

  return (
    <>
      <button type="button" onClick={() => setIsByNumber(!isByNumber)}>Switch search</button>
      {isByNumber ? <SearchBox label="NDIS number" /> : <SearchBox label="Participant name" />}
      <p>
        {statuses.map(s => <button key={s} type="button" onClick={() => setStatus(s)}>{s}</button>)}
      </p>
      <Bookings status={status} bookings={bookings} />
    </>
  );
}
