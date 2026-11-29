// Lesson 17: Rules of hooks (fast-track version)
// React matches each hook to its state by call order, so every render must call the same hooks in the same order.
import { useState } from 'react';
import { Compare } from '../shared/Compare';

type ProfileProps = { name: string | null };

function Profile({ name }: ProfileProps) {
  // All hooks come before any return.
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState('');

  if (!name) return <p>Please log in.</p>;
  return (
    <>
      <button type="button" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>{name}'s plan</button>
      {isOpen && <p>Your plan ends in June.</p>}
      <label>Note <input value={note} onChange={e => setNote(e.target.value)} /></label>
    </>
  );
}

function BrokenProfile({ name }: ProfileProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!name) return <p>Please log in.</p>;

  // ❌ This hook comes after a return. Logged out, React sees 1 hook. After you log in, it sees 2.
  // (With no hooks above the return, React doesn't crash here, but it still breaks the rules. Lint reports it.)
  const [note, setNote] = useState('');
  return (
    <>
      <button type="button" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>{name}'s plan</button>
      {isOpen && <p>Your plan ends in June.</p>}
      <label>Note <input value={note} onChange={e => setNote(e.target.value)} /></label>
    </>
  );
}

function LoginPage({ ProfileType }: { ProfileType: React.ComponentType<ProfileProps> }) {
  const [name, setName] = useState<string | null>(null);
  return (
    <>
      <button type="button" onClick={() => setName('Ann Lee')}>Log in</button>
      <ProfileType name={name} />
    </>
  );
}

// Each Goal calls useState once. The list can have any number of Goals.
function Goal({ name }: { name: string }) {
  const [isDone, setIsDone] = useState(false);
  return (
    <li>
      <label><input type="checkbox" checked={isDone} onChange={e => setIsDone(e.target.checked)} /> {name}</label>
    </li>
  );
}

function WorkingGoals({ goals }: { goals: string[] }) {
  return <ul>{goals.map(goal => <Goal key={goal} name={goal} />)}</ul>;
}

function BrokenGoals({ goals }: { goals: string[] }) {
  return (
    <ul>
      {goals.map(goal => {
        // ❌ This hook is in a loop, so adding a goal changes the number of hooks.
        const [isDone, setIsDone] = useState(false);
        return (
          <li key={goal}>
            <label><input type="checkbox" checked={isDone} onChange={e => setIsDone(e.target.checked)} /> {goal}</label>
          </li>
        );
      })}
    </ul>
  );
}

function GoalsPage({ List }: { List: React.ComponentType<{ goals: string[] }> }) {
  const [goals, setGoals] = useState(['Join a club', 'Cook at home']);
  return (
    <>
      <button type="button" onClick={() => setGoals(prev => [...prev, `Goal ${prev.length + 1}`])}>Add a goal</button>
      <List goals={goals} />
    </>
  );
}

export default function L17() {
  return (
    <>
      <Compare
        title="17a. No hooks after a return"
        good={<LoginPage ProfileType={Profile} />}
        bad={<LoginPage ProfileType={BrokenProfile} />}
        whatToNotice="click Log in. The broken version crashes: 'Rendered more hooks than during the previous render.'"
      />
      <Compare
        title="17b. No hooks in loops"
        good={<GoalsPage List={WorkingGoals} />}
        bad={<GoalsPage List={BrokenGoals} />}
        whatToNotice="tick a goal, then click Add a goal. The broken version crashes with the same error."
      />
    </>
  );
}
