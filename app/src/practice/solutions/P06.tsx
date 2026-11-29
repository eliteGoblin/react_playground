// SPOILERS: answer key for practice 6.
// 1. Index keys: after Add or Remove, visit notes end up next to the wrong person.
// 2. Random keys: every render rebuilds the goals, so their ticks are lost.
// 3. Privacy: PrivateNote has no key, so Ann's note shows under Bob. Use key={selected.id} to reset it.
// 4. Duplicate IDs: people.length + 1 can reuse an ID that's still in the list. Remove Ann, then add
//    someone: both people have id 2, so Remove deletes both (and p.id keys would clash).
// 5. Accessibility: the visit note only has a placeholder, not a label.
import { useState } from 'react';

type Person = { id: number; name: string };

const initialPeople: Person[] = [
  { id: 1, name: 'Ann Lee' },
  { id: 2, name: 'Bob Nguyen' },
];
const goals = ['Join a club', 'Cook at home'];

function PrivateNote({ person }: { person: Person }) {
  const [note, setNote] = useState('');
  return (
    <label>
      Private note for {person.name} <input value={note} onChange={e => setNote(e.target.value)} />
    </label>
  );
}

export default function P06() {
  const [people, setPeople] = useState(initialPeople);
  const [selected, setSelected] = useState(initialPeople[0]);

  function handleAdd() {
    const id = Math.max(0, ...people.map(p => p.id)) + 1;
    setPeople([{ id, name: `New person ${id}` }, ...people]);
  }

  return (
    <>
      <button type="button" onClick={handleAdd}>Add to top</button>
      <ul>
        {people.map(p => (
          <li key={p.id}>
            {p.name} <input aria-label={`Visit note for ${p.name}`} placeholder="Visit note" />
            <button type="button" aria-label={`Select ${p.name}`} onClick={() => setSelected(p)}>Select</button>
            <button type="button" aria-label={`Remove ${p.name}`}
              onClick={() => setPeople(people.filter(x => x.id !== p.id))}>Remove</button>
          </li>
        ))}
      </ul>
      <PrivateNote key={selected.id} person={selected} />
      <ul>
        {goals.map(goal => (
          <li key={goal}>
            <label><input type="checkbox" /> {goal}</label>
          </li>
        ))}
      </ul>
    </>
  );
}
