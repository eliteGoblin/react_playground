// Practice 5: add and delete participants. Review it out loud first, then fix it to match the target.
import { useState } from 'react';

type Person = { id: number; name: string };

const initialPeople: Person[] = [
  { id: 1, name: 'Ann Lee' },
  { id: 2, name: 'Bob Nguyen' },
];

function PersonRow({ person, onDelete }: any) {
  return (
    <li>
      {person.name} <button type="button" onClick={onDelete(person.id)}>Delete</button>
    </li>
  );
}

export default function P05() {
  const [people, setPeople] = useState(initialPeople);
  const [name, setName] = useState('');

  function handleDelete(id: number) {
    setPeople(prev => prev.filter(p => p.id !== id));
  }

  function handleSubmit() {
    people.push({ id: Math.max(0, ...people.map(p => p.id)) + 1, name });
    setPeople(people);
    setName('');
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>New participant <input value={name} onChange={e => setName(e.target.value)} /></label>
        <button type="submit">Add</button>
        <div onClick={() => setName('')}>Clear</div>
      </form>
      <ul>
        {people.map(p => <PersonRow key={p.id} person={p} onDelete={handleDelete} />)}
      </ul>
    </>
  );
}
