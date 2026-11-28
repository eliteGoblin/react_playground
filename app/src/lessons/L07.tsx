// Lesson 7: Conditional rendering (fast-track version)
// Every data screen needs 4 states: loading, error, empty and success.
import { useState } from 'react';
import { Compare } from '../shared/Compare';

// A union type: status can only be one of these four strings.
const statuses = ['loading', 'error', 'empty', 'success'] as const;
type Status = (typeof statuses)[number];

const sampleBookings = ['Physio, Monday 9am', 'Cleaning, Tuesday 2pm'];

function StatusButtons({ status, onSelect }: { status: Status; onSelect: (status: Status) => void }) {
  return (
    <p>
      {statuses.map(s => (
        <button key={s} type="button" aria-pressed={s === status} onClick={() => onSelect(s)}>{s}</button>
      ))}
    </p>
  );
}

function BookingList({ bookings }: { bookings: string[] }) {
  return <ul>{bookings.map(b => <li key={b}>{b}</li>)}</ul>;
}

function GoodBookings({ status, bookings }: { status: Status; bookings: string[] }) {
  // Early returns: one state per line, and no nested ternaries.
  if (status === 'loading') return <p role="status">Loading…</p>;
  if (status === 'error') return <p role="alert">Error: we could not load your bookings. Please try again.</p>;
  if (bookings.length === 0) return <p>No bookings yet.</p>;

  return (
    <>
      {/* Ternary: choose one of two. */}
      <p>{bookings.length === 1 ? '1 booking' : `${bookings.length} bookings`}</p>
      {/* &&: show it or show nothing. The left side is a real boolean. */}
      {bookings.length > 1 && <p>You have more than one booking.</p>}
      <BookingList bookings={bookings} />
    </>
  );
}

function BadBookings({ bookings }: { bookings: string[] }) {
  // ❌ No loading, error or empty state: the user can't tell "still loading" from "failed" or "no bookings".
  // ❌ 0 && <X /> evaluates to 0, and React renders the number 0. (false, null and undefined render nothing.)
  return <div>{bookings.length && <BookingList bookings={bookings} />}</div>;
}

function Working() {
  const [status, setStatus] = useState<Status>('loading');
  const bookings = status === 'success' ? sampleBookings : [];
  return (
    <>
      <StatusButtons status={status} onSelect={setStatus} />
      <GoodBookings status={status} bookings={bookings} />
    </>
  );
}

function Broken() {
  const [status, setStatus] = useState<Status>('loading');
  const bookings = status === 'success' ? sampleBookings : [];
  return (
    <>
      <StatusButtons status={status} onSelect={setStatus} />
      <BadBookings bookings={bookings} />
    </>
  );
}

export default function L07() {
  return (
    <Compare
      title="7. Conditional rendering"
      good={<Working />}
      bad={<Broken />}
      whatToNotice="click all 4 buttons. In the broken version, loading, error and empty all show the same '0'."
    />
  );
}
