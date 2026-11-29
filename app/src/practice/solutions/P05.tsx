// SPOILERS: answer key for practice 5.
// 1. onClick={onDelete(person.id)} runs while rendering, so the rows delete themselves.
// 2. PersonRow's props are any, which hides bug 1. With proper types, TypeScript reports it.
// 3. There's no e.preventDefault(), so the page reloads on submit.
// 4. handleSubmit changes state with push. It looks fine because setName('') causes the re-render,
//    but it changes the array in state (at first, that's initialPeople itself).
// 5. Accessibility: Clear is a div, so you can't use it with a keyboard. Use a button with type="button".
// 6. Accessibility: every delete button is just called "Delete". Include the person's name.
import { useState } from 'react';

type Person = { id: number; name: string };

const initialPeople: Person[] = [
  { id: 1, name: 'Ann Lee' },
  { id: 2, name: 'Bob Nguyen' },
];

function PersonRow({ person, onDelete }: { person: Person; onDelete: (id: number) => void }) {
  return (
    <li>
      {person.name}{' '}
      <button type="button" aria-label={`Delete ${person.name}`} onClick={() => onDelete(person.id)}>Delete</button>
    </li>
  );
}

export default function P05() {
  const [people, setPeople] = useState(initialPeople);
  const [name, setName] = useState('');

  function handleDelete(id: number) {
    setPeople(prev => prev.filter(p => p.id !== id));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPeople(prev => [...prev, { id: Math.max(0, ...prev.map(p => p.id)) + 1, name }]);
    setName('');
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>New participant <input value={name} onChange={e => setName(e.target.value)} /></label>
        <button type="submit">Add</button>
        <button type="button" onClick={() => setName('')}>Clear</button>
      </form>
      <ul>
        {people.map(p => <PersonRow key={p.id} person={p} onDelete={handleDelete} />)}
      </ul>
    </>
  );
}
