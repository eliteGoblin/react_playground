// Lesson 19: Performance with memo, useMemo and useCallback (fast-track version)
// Measure first. Most renders are fast, so only add these tools where they help.
import { memo, useCallback, useMemo, useState } from 'react';
import { Compare } from '../shared/Compare';
import { RenderCount } from '../shared/RenderCount';

type Person = { id: number; name: string };
const people: Person[] = [
  { id: 1, name: 'Chen Wei' },
  { id: 2, name: 'Ann Lee' },
  { id: 3, name: 'Bob Nguyen' },
];

type RowProps = { person: Person; style: React.CSSProperties; onSelect: (id: number) => void };

// memo skips a render when every prop is the same as last time.
const Row = memo(function Row({ person, style, onSelect }: RowProps) {
  return (
    <li style={style}>
      <button type="button" onClick={() => onSelect(person.id)}>{person.name}</button>{' '}
      <RenderCount name={person.name} />
    </li>
  );
});

const rowStyle = { padding: 4 }; // created once, so it's always the same object

function WorkingRows() {
  const [note, setNote] = useState('');
  const [selectedId, setSelectedId] = useState(0);
  const handleSelect = useCallback((id: number) => setSelectedId(id), []); // the same function each time

  return (
    <>
      <label>Note <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>Selected: {selectedId || 'nobody'}</p>
      <ul>{people.map(p => <Row key={p.id} person={p} style={rowStyle} onSelect={handleSelect} />)}</ul>
    </>
  );
}

function BrokenRows() {
  const [note, setNote] = useState('');
  const [selectedId, setSelectedId] = useState(0);

  return (
    <>
      <label>Note <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>Selected: {selectedId || 'nobody'}</p>
      {/* ❌ style and onSelect are both new on every render, so memo never skips. */}
      <ul>{people.map(p => <Row key={p.id} person={p} style={{ padding: 4 }} onSelect={id => setSelectedId(id)} />)}</ul>
    </>
  );
}

// Takes about 150 ms, like sorting a very long list.
const SLOW_MS = 150;
function slowSort(list: Person[]) {
  const end = Date.now() + SLOW_MS;
  while (Date.now() < end); // keep the browser busy
  return [...list].sort((a, b) => a.name.localeCompare(b.name));
}

const filterByName = (list: Person[], query: string) =>
  list.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

function WorkingSort() {
  const [note, setNote] = useState('');
  const [query, setQuery] = useState('');
  const sorted = useMemo(() => slowSort(people), []); // people never changes, so sort it once
  const visible = filterByName(sorted, query); // fast, so it doesn't need useMemo

  return (
    <>
      <label>Plan note <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <label>Filter <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{visible.map(p => <li key={p.id}>{p.name}</li>)}</ul>
    </>
  );
}

function BrokenSort() {
  const [note, setNote] = useState('');
  const [query, setQuery] = useState('');
  const sorted = slowSort(people); // ❌ BUG 1: this slow sort runs again for every letter, even in Plan note
  // ❌ BUG 2: query is missing from the dependencies, so the filter never changes the list.
  const visible = useMemo(() => filterByName(sorted, query), []);

  return (
    <>
      <label>Plan note <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <label>Filter <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{visible.map(p => <li key={p.id}>{p.name}</li>)}</ul>
    </>
  );
}

export default function L19() {
  return (
    <>
      <Compare
        title="19a. Props that stop memo from working"
        good={<WorkingRows />}
        bad={<BrokenRows />}
        whatToNotice="type a note. In the broken version, every row's number goes up with each letter."
      />
      <Compare
        title="19b. useMemo for slow work"
        good={<WorkingSort />}
        bad={<BrokenSort />}
        whatToNotice="type quickly in Plan note, then type 'ann' in Filter. In the broken version, each letter waits for the slow sort, and the filter does nothing."
      />
    </>
  );
}
