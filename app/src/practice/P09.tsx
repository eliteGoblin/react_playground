// Practice 9: team page. Review it out loud first, then fix it to match the target.
import { useState } from 'react';
import { RenderCount } from '../shared/RenderCount';

type Person = { id: number; name: string };

const people: Person[] = [
  { id: 1, name: 'Ann Lee' },
  { id: 2, name: 'Bob Nguyen' },
  { id: 3, name: 'Joanne Park' },
];

let rowNumber = 0;

function BudgetSummary() {
  return <p>Total budget: $161,000 <RenderCount name="Budget" /></p>;
}

export default function P09() {
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');

  function PersonRow({ person }: { person: Person }) {
    rowNumber = rowNumber + 1;
    return <li>{rowNumber}. {person.name} <input aria-label={`Note for ${person.name}`} /></li>;
  }

  const visible = people.filter(p => p.name.includes(query));

  return (
    <>
      <label>
        Message to the team <textarea value={message} onChange={e => setMessage(e.target.value)} />
      </label>
      <BudgetSummary />
      <input placeholder="Search by name" value={query} onChange={e => setQuery(e.target.value)} />
      <ul>
        {visible.map(p => <PersonRow key={p.id} person={p} />)}
      </ul>
    </>
  );
}
