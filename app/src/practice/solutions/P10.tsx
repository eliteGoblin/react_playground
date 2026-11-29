// SPOILERS: answer key for practice 10.
// 1. selected is a copy of the shift, so the details still say "pending" after you approve it. Store the
//    id and find the shift while rendering.
// 2. pendingCount is state that can be calculated. Approve updates it, but Undo doesn't, so it's wrong.
// 3. visible is also copied into state. With the Pending filter on, an approved shift stays in the list.
//    Store only the filter, and calculate the list.
// 4. Privacy: ShiftDetails copies the phone prop into state, so it shows the first worker's phone number
//    next to the next worker's name. Use the prop directly.
// 5. Accessibility: only bold text shows which filter is on. Add aria-pressed to the filter buttons.
import { useState } from 'react';

type Shift = { id: number; worker: string; phone: string; approved: boolean };
type Filter = 'All' | 'Pending';

const filters: Filter[] = ['All', 'Pending'];
const initialShifts: Shift[] = [
  { id: 1, worker: 'Sam Hill', phone: '0400 000 001', approved: false },
  { id: 2, worker: 'Priya Rao', phone: '0400 000 002', approved: false },
];

type DetailsProps = { shift: Shift; onChange: (id: number, approved: boolean) => void };

function ShiftDetails({ shift, onChange }: DetailsProps) {
  return (
    <section aria-label="Shift details">
      <p>{shift.worker}, {shift.phone}: {shift.approved ? 'approved' : 'pending'}</p>
      <button type="button" onClick={() => onChange(shift.id, true)}>Approve</button>
      <button type="button" onClick={() => onChange(shift.id, false)}>Undo</button>
    </section>
  );
}

export default function P10() {
  const [shifts, setShifts] = useState(initialShifts);
  const [filter, setFilter] = useState<Filter>('All');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const visible = filter === 'All' ? shifts : shifts.filter(s => !s.approved);
  const selected = shifts.find(s => s.id === selectedId);
  const pendingCount = shifts.filter(s => !s.approved).length;

  function handleChange(id: number, approved: boolean) {
    setShifts(prev => prev.map(s => (s.id === id ? { ...s, approved } : s)));
  }

  return (
    <>
      <p>Pending shifts: {pendingCount}</p>
      {filters.map(f => (
        <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
          style={{ fontWeight: filter === f ? 'bold' : 'normal' }}>{f}</button>
      ))}
      <ul>
        {visible.map(s => (
          <li key={s.id}><button type="button" onClick={() => setSelectedId(s.id)}>{s.worker}</button></li>
        ))}
      </ul>
      {selected && <ShiftDetails shift={selected} onChange={handleChange} />}
    </>
  );
}
