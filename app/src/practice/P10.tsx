// Practice 10: approve shifts. Review it out loud first, then fix it to match the target.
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
  const [phone] = useState(shift.phone);
  return (
    <section aria-label="Shift details">
      <p>{shift.worker}, {phone}: {shift.approved ? 'approved' : 'pending'}</p>
      <button type="button" onClick={() => onChange(shift.id, true)}>Approve</button>
      <button type="button" onClick={() => onChange(shift.id, false)}>Undo</button>
    </section>
  );
}

export default function P10() {
  const [shifts, setShifts] = useState(initialShifts);
  const [filter, setFilter] = useState<Filter>('All');
  const [visible, setVisible] = useState(initialShifts);
  const [selected, setSelected] = useState<Shift | null>(null);
  const [pendingCount, setPendingCount] = useState(initialShifts.length);

  function handleFilter(next: Filter) {
    setFilter(next);
    setVisible(next === 'All' ? shifts : shifts.filter(s => !s.approved));
  }

  function handleChange(id: number, approved: boolean) {
    setShifts(prev => prev.map(s => (s.id === id ? { ...s, approved } : s)));
    if (approved) setPendingCount(prev => prev - 1);
  }

  return (
    <>
      <p>Pending shifts: {pendingCount}</p>
      {filters.map(f => (
        <button key={f} type="button" onClick={() => handleFilter(f)}
          style={{ fontWeight: filter === f ? 'bold' : 'normal' }}>{f}</button>
      ))}
      <ul>
        {visible.map(s => (
          <li key={s.id}><button type="button" onClick={() => setSelected(s)}>{s.worker}</button></li>
        ))}
      </ul>
      {selected && <ShiftDetails shift={selected} onChange={handleChange} />}
    </>
  );
}
