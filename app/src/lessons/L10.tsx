// Lesson 10: Where state should live (fast-track version)
// Keep each fact in one place. Calculate everything else while rendering.
import { useState } from 'react';
import { Compare } from '../shared/Compare';

type Person = { id: number; name: string; active: boolean };

const initialPeople: Person[] = [
  { id: 1, name: 'Ann Lee', active: true },
  { id: 2, name: 'Bob Nguyen', active: false },
];
const newPerson: Person = { id: 3, name: 'Chen Wei', active: false };

const toggleActive = (people: Person[], id: number) =>
  people.map(p => (p.id === id ? { ...p, active: !p.active } : p));

type ListProps = { people: Person[]; onSelect: (person: Person) => void };

function PersonList({ people, onSelect }: ListProps) {
  return (
    <ul>
      {people.map(p => <li key={p.id}><button type="button" onClick={() => onSelect(p)}>{p.name}</button></li>)}
    </ul>
  );
}

function Details({ person, onToggle }: { person: Person; onToggle: (id: number) => void }) {
  return (
    <p>
      {person.name} is {person.active ? 'active' : 'inactive'}{' '}
      <button type="button" onClick={() => onToggle(person.id)}>Change status</button>
    </p>
  );
}

function Working() {
  // The list and the details both need these, so the state lives in their parent ("lifting state up").
  const [people, setPeople] = useState(initialPeople);
  const [selectedId, setSelectedId] = useState<number | null>(null); // the id, not a copy of the person

  const selected = people.find(p => p.id === selectedId);
  const activeCount = people.filter(p => p.active).length;

  return (
    <>
      <p>{people.length} participants, {activeCount} active</p>
      <button type="button" disabled={people.length > 2}
        onClick={() => setPeople(prev => [...prev, newPerson])}>Add Chen Wei</button>
      <PersonList people={people} onSelect={p => setSelectedId(p.id)} />
      {selected && <Details person={selected} onToggle={id => setPeople(prev => toggleActive(prev, id))} />}
    </>
  );
}

function CopiedList({ people, onSelect }: ListProps) {
  // ❌ BUG 1: useState only uses the prop on the first render, so this list never gets new people.
  const [list] = useState(people);
  return <PersonList people={list} onSelect={onSelect} />;
}

function Broken() {
  const [people, setPeople] = useState(initialPeople);
  // ❌ BUG 2: this is a copy of the person, so it doesn't change when the people array does.
  const [selected, setSelected] = useState<Person | null>(null);
  // ❌ BUG 3: this can be calculated. As state, it needs its own update, and nobody wrote one.
  const [activeCount] = useState(people.filter(p => p.active).length);

  return (
    <>
      <p>{people.length} participants, {activeCount} active</p>
      <button type="button" disabled={people.length > 2}
        onClick={() => setPeople(prev => [...prev, newPerson])}>Add Chen Wei</button>
      <CopiedList people={people} onSelect={setSelected} />
      {selected && <Details person={selected} onToggle={id => setPeople(prev => toggleActive(prev, id))} />}
    </>
  );
}

export default function L10() {
  return (
    <Compare
      title="10. Where state should live"
      good={<Working />}
      bad={<Broken />}
      whatToNotice="click Ann Lee, Change status, then Add Chen Wei. In the broken version, Ann still says active, the header still says 1 active, and Chen isn't in the list."
    />
  );
}
