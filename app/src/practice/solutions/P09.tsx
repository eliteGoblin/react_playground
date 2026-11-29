// SPOILERS: answer key for practice 9.
// 1. PersonRow is defined inside P09, so each search letter creates a new component type. React rebuilds
//    the rows, and their notes are lost. Move it to the top level.
// 2. Rendering changes rowNumber, a variable outside the component, so the numbers go up on every render.
//    Rendering must be pure: use the position in the list (index + 1).
// 3. The message state is too high. Every letter renders BudgetSummary again, even though it doesn't use
//    the message. Move the state down into a MessageBox component.
// 4. The search is case-sensitive, so "ann" doesn't find Ann Lee.
// 5. Accessibility: the search box only has a placeholder, not a label.
// Good code to mention: visible is calculated while rendering. It doesn't need its own state.
import { useState } from 'react';
import { RenderCount } from '../../shared/RenderCount';

type Person = { id: number; name: string };

const people: Person[] = [
  { id: 1, name: 'Ann Lee' },
  { id: 2, name: 'Bob Nguyen' },
  { id: 3, name: 'Joanne Park' },
];

function BudgetSummary() {
  return <p>Total budget: $161,000 <RenderCount name="Budget" /></p>;
}

function PersonRow({ person, position }: { person: Person; position: number }) {
  return <li>{position}. {person.name} <input aria-label={`Note for ${person.name}`} /></li>;
}

function MessageBox() {
  const [message, setMessage] = useState('');
  return (
    <label>
      Message to the team <textarea value={message} onChange={e => setMessage(e.target.value)} />
    </label>
  );
}

export default function P09() {
  const [query, setQuery] = useState('');
  const visible = people.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <MessageBox />
      <BudgetSummary />
      <input aria-label="Search by name" placeholder="Search by name" value={query}
        onChange={e => setQuery(e.target.value)} />
      <ul>
        {visible.map((p, index) => <PersonRow key={p.id} person={p} position={index + 1} />)}
      </ul>
    </>
  );
}
