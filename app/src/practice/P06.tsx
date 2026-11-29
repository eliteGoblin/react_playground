// Practice 6: participant notes. Review it out loud first, then fix it to match the target.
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
    const id = people.length + 1;
    setPeople([{ id, name: `New person ${id}` }, ...people]);
  }

  return (
    <>
      <button type="button" onClick={handleAdd}>Add to top</button>
      <ul>
        {people.map((p, index) => (
          <li key={index}>
            {p.name} <input placeholder="Visit note" />
            <button type="button" aria-label={`Select ${p.name}`} onClick={() => setSelected(p)}>Select</button>
            <button type="button" aria-label={`Remove ${p.name}`}
              onClick={() => setPeople(people.filter(x => x.id !== p.id))}>Remove</button>
          </li>
        ))}
      </ul>
      <PrivateNote person={selected} />
      <ul>
        {goals.map(goal => (
          <li key={Math.random()}>
            <label><input type="checkbox" /> {goal}</label>
          </li>
        ))}
      </ul>
    </>
  );
}
