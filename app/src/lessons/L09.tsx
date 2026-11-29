// Lesson 9: What a re-render is (fast-track version)
// When state changes, its component renders again, and so do the components it creates.
import { useState } from 'react';
import { Compare } from '../shared/Compare';
import { RenderCount } from '../shared/RenderCount';

const people = [
  { id: 1, name: 'Ann Lee' },
  { id: 2, name: 'Bob Nguyen' },
];

function BudgetSummary() {
  return <p>Total budget: $83,000 <RenderCount name="Budget" /></p>;
}

// "Moving state down": only MessageBox needs the text, so the state lives here.
function MessageBox() {
  const [text, setText] = useState('');
  return <label>Message <input value={text} onChange={e => setText(e.target.value)} /></label>;
}

function WorkingState() {
  return (
    <>
      <MessageBox />
      <BudgetSummary />
    </>
  );
}

function BrokenState() {
  // ❌ The state is too high. Each letter renders this component again, and BudgetSummary with it.
  const [text, setText] = useState('');
  return (
    <>
      <label>Message <input value={text} onChange={e => setText(e.target.value)} /></label>
      <BudgetSummary />
    </>
  );
}

// Defined once, at the top level, so it's the same component type on every render.
function Row({ name, position }: { name: string; position: number }) {
  return <li>{position}. {name} <input aria-label={`Note for ${name}`} /></li>;
}

function WorkingRows() {
  const [query, setQuery] = useState('');
  const visible = people.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <label>Search <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      {/* The position comes from this render's data, so rendering changes nothing outside. */}
      <ul>{visible.map((p, index) => <Row key={p.id} name={p.name} position={index + 1} />)}</ul>
    </>
  );
}

let nextPosition = 1;

function BrokenRows() {
  const [query, setQuery] = useState('');

  // ❌ BUG 1: each render creates a new InnerRow type. React removes the old rows, and their notes are lost.
  function InnerRow({ name }: { name: string }) {
    // ❌ BUG 2: rendering changes a variable outside the component, so the numbers keep going up.
    const position = nextPosition++;
    return <li>{position}. {name} <input aria-label={`Note for ${name}`} /></li>;
  }

  const visible = people.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <label>Search <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{visible.map(p => <InnerRow key={p.id} name={p.name} />)}</ul>
    </>
  );
}

export default function L09() {
  return (
    <>
      <Compare
        title="9a. Moving state down"
        good={<WorkingState />}
        bad={<BrokenState />}
        whatToNotice="type a message and watch the Budget number. It stays the same in the working version. In the broken version it goes up with every letter."
      />
      <Compare
        title="9b. Stable components and pure rendering"
        good={<WorkingRows />}
        bad={<BrokenRows />}
        whatToNotice="type a note for Ann, then type 'a' in Search. The broken version loses the note, and the row numbers go up."
      />
    </>
  );
}
