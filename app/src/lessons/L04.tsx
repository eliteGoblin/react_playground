// Lesson 4: Updating arrays and objects immutably (fast-track version)
// THE #1 bug interviewers plant.
import { useState } from 'react';
import { Compare } from '../shared/Compare';

type Support = { id: number; service: string; booked: boolean };
const initial: Support[] = [
  { id: 1, service: 'Physio', booked: false },
  { id: 2, service: 'Cleaning', booked: true },
  { id: 3, service: 'Occupational therapy', booked: false },
];

function SupportList({ items, onToggle, onRemove }: {
  items: Support[];
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}) {
  return (
    <ul>
      {items.map(s => (
        <li key={s.id}>
          {s.service}: {s.booked ? 'booked ✅' : 'not booked'}{' '}
          <button onClick={() => onToggle(s.id)}>Toggle</button>{' '}
          <button onClick={() => onRemove(s.id)}>Remove</button>
        </li>
      ))}
    </ul>
  );
}

function Working() {
  const [items, setItems] = useState(initial);

  // Every update builds a NEW array or object, so React sees a new reference and re-renders.
  const add = () => setItems(prev => [...prev, { id: Date.now(), service: 'Transport', booked: false }]);
  const remove = (id: number) => setItems(prev => prev.filter(s => s.id !== id));
  const toggle = (id: number) =>
    setItems(prev => prev.map(s => (s.id === id ? { ...s, booked: !s.booked } : s)));
  const sort = () => setItems(prev => prev.toSorted((a, b) => a.service.localeCompare(b.service)));

  return (
    <>
      <button onClick={add}>Add</button> <button onClick={sort}>Sort A–Z</button>
      <SupportList items={items} onToggle={toggle} onRemove={remove} />
    </>
  );
}

function Broken() {
  const [items, setItems] = useState(() => initial.map(s => ({ ...s })));

  // ❌ push mutates the SAME array and passes the same reference back. React: "no change", so no re-render.
  const add = () => {
    items.push({ id: Date.now(), service: 'Transport', booked: false });
    setItems(items);
  };
  // ❌ mutates the object inside state, same thing
  const toggle = (id: number) => {
    const s = items.find(s => s.id === id)!;
    s.booked = !s.booked;
    setItems(items);
  };
  // ❌ sort() sorts IN PLACE and returns the same array
  const sort = () => setItems(items.sort((a, b) => a.service.localeCompare(b.service)));
  // ✅ filter returns a new array, so this one actually works (spot the difference!)
  const remove = (id: number) => setItems(items.filter(s => s.id !== id));

  return (
    <>
      <button onClick={add}>Add</button> <button onClick={sort}>Sort A–Z</button>
      <SupportList items={items} onToggle={toggle} onRemove={remove} />
      <p><small>Click Add/Toggle/Sort: nothing changes. Then click Remove: the hidden changes suddenly appear, because the re-render finally happens.</small></p>
    </>
  );
}

export default function L04() {
  return (
    <Compare
      title="4. Immutable updates"
      good={<Working />}
      bad={<Broken />}
      whatToNotice="in the broken version Add/Toggle/Sort seem dead. Data changed, but the reference didn't, so React never re-rendered."
    />
  );
}
