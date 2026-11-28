// Lesson 6: Lists and key (fast-track version)
// key tells React which item is which between renders.
import { useState } from 'react';
import { Compare } from '../shared/Compare';

type Person = { id: number; name: string };
const people: Person[] = [
  { id: 1, name: 'Ann Lee' },
  { id: 2, name: 'Bob Nguyen' },
  { id: 3, name: 'Chen Wei' },
];

// The note is UNCONTROLLED: its text lives in the DOM, not in React state.
// That makes it easy to see which row React kept.
function Row({ person }: { person: Person }) {
  return (
    <li>
      {person.name} <input aria-label={`Note for ${person.name}`} placeholder="note" />
    </li>
  );
}

function addToTop(list: Person[]): Person[] {
  const id = list.length + 1; // safe here only because this demo never deletes rows
  return [{ id, name: `New person ${id}` }, ...list];
}

function WorkingList() {
  const [list, setList] = useState(people);
  return (
    <>
      <button type="button" onClick={() => setList(addToTop)}>Add to top</button>
      <ul>
        {/* A stable, unique id from the data. The note stays with its person. */}
        {list.map(p => <Row key={p.id} person={p} />)}
      </ul>
    </>
  );
}

function BrokenList() {
  const [list, setList] = useState(people);
  return (
    <>
      <button type="button" onClick={() => setList(addToTop)}>Add to top</button>
      <h3>key = index</h3>
      <ul>
        {/* ❌ Key 0 was Ann; after Add, key 0 is the new person. React keeps row 0's input, with Ann's note in it. */}
        {list.map((p, index) => <Row key={index} person={p} />)}
      </ul>
      <h3>key = Math.random()</h3>
      <ul>
        {/* ❌ New keys on every render, so React destroys and rebuilds every row. All notes are lost. */}
        {list.map(p => <Row key={Math.random()} person={p} />)}
      </ul>
    </>
  );
}

// The useful trick: change the key on purpose to RESET a component.
function NoteForm({ person }: { person: Person }) {
  const [note, setNote] = useState('');
  return (
    <label>
      Private note for {person.name}:{' '}
      <input value={note} onChange={e => setNote(e.target.value)} />
    </label>
  );
}

function PersonButtons({ onSelect }: { onSelect: (person: Person) => void }) {
  return (
    <p>
      {people.map(p => (
        <button key={p.id} type="button" onClick={() => onSelect(p)}>{p.name}</button>
      ))}
    </p>
  );
}

function WorkingReset() {
  const [person, setPerson] = useState(people[0]);
  return (
    <>
      <PersonButtons onSelect={setPerson} />
      {/* New person = new key = a new NoteForm with empty state. */}
      <NoteForm key={person.id} person={person} />
    </>
  );
}

function BrokenReset() {
  const [person, setPerson] = useState(people[0]);
  return (
    <>
      <PersonButtons onSelect={setPerson} />
      {/* ❌ Same component in the same position, so React keeps its state. Ann's note now shows under Bob. */}
      <NoteForm person={person} />
    </>
  );
}

export default function L06() {
  return (
    <>
      <Compare
        title="6a. Keys in a list"
        good={<WorkingList />}
        bad={<BrokenList />}
        whatToNotice="type a note next to Ann, then click Add to top. With an index key, the note moves to the wrong person. With a random key, it disappears."
      />
      <Compare
        title="6b. Resetting state with key"
        good={<WorkingReset />}
        bad={<BrokenReset />}
        whatToNotice="type a note for Ann, then select Bob. Without a key, Ann's private note shows under Bob's name: a privacy bug."
      />
    </>
  );
}
