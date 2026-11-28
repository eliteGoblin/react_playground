// Lesson 5: Events (fast-track version)
// Two demos: click handlers, then form submit.
import { useState } from 'react';
import { Compare } from '../shared/Compare';

type Person = { id: number; name: string };
const people: Person[] = [
  { id: 1, name: 'Ann Lee' },
  { id: 2, name: 'Bob Nguyen' },
  { id: 3, name: 'Chen Wei' },
];

// Child to parent: the parent passes a callback prop (onX), and the child calls it.
type RowProps = { person: Person; onDelete: (id: number) => void };

function Row({ person, onDelete }: RowProps) {
  return (
    <li>
      {person.name}{' '}
      {/* () => ... creates a function. React calls it later, on click. */}
      <button type="button" aria-label={`Delete ${person.name}`} onClick={() => onDelete(person.id)}>
        Delete
      </button>
    </li>
  );
}

function WorkingClick() {
  const [items, setItems] = useState(people);

  // The parent owns the state, so the parent decides how to change it (handleX).
  function handleDelete(id: number) {
    setItems(prev => prev.filter(p => p.id !== id));
  }

  return (
    <>
      <p>Rows left: {items.length}</p>
      <ul>
        {items.map(p => <Row key={p.id} person={p} onDelete={handleDelete} />)}
      </ul>
    </>
  );
}

function BrokenClick() {
  const [items, setItems] = useState(people);
  return (
    <>
      <p>Rows left: {items.length}</p>
      <ul>
        {items.map(p => (
          <li key={p.id}>
            {p.name}{' '}
            <button
              type="button"
              // ❌ This CALLS setItems during render. Nobody clicked anything.
              // Each render deletes a row and triggers another render, until the list is empty.
              // @ts-expect-error: TypeScript catches it too: onClick needs a function, but this gives it void
              onClick={setItems(items.filter(i => i.id !== p.id))}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function WorkingSubmit() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the browser's default action (a full page load)
    setSearched(query);
  }

  return (
    // onSubmit on the form handles both the button click AND the Enter key.
    <form onSubmit={handleSubmit}>
      <label htmlFor="q">Search</label>{' '}
      <input id="q" name="q" value={query} onChange={e => setQuery(e.target.value)} />{' '}
      <button type="submit">Go</button>
      {searched && <p>You searched: {searched}</p>}
    </form>
  );
}

function BrokenSubmit() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState('');

  // ❌ No e.preventDefault(). The browser submits the form and loads the page again, so all state is lost.
  function handleSubmit() {
    setSearched(query);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="q">Search</label>{' '}
      <input id="q" name="q" value={query} onChange={e => setQuery(e.target.value)} />{' '}
      <button type="submit">Go</button>
      {searched && <p>You searched: {searched}</p>}
    </form>
  );
}

export default function L05() {
  return (
    <>
      <Compare
        title="5a. Click handlers"
        good={<WorkingClick />}
        bad={<BrokenClick />}
        whatToNotice="the broken list is empty before you click anything. onClick={f()} runs during render; onClick={() => f()} runs on click."
      />
      <Compare
        title="5b. Form submit"
        good={<WorkingSubmit />}
        bad={<BrokenSubmit />}
        whatToNotice="type a name and press Enter. The broken version reloads the page (look for ?q= in the URL), and the toggle resets because all state is lost."
      />
    </>
  );
}
