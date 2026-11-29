// SPOILERS: answer key for practice 17.
// 1. In Profile, useState comes after a return, so logging in crashes the page. Call all hooks before the
//    first return.
// 2. useEffect is inside an if, so changing the tab crashes the page. Put the condition inside the effect.
// 3. GoalList calls useState in a loop, so adding a goal crashes the page. Give each goal its own component.
// 4. handleCheck calls the useOnline hook on a click. React throws an error, so no message appears. Call the
//    hook at the top level, and use its value in the handler.
// 5. Accessibility: the connection message isn't announced. Keep a role="status" element on the page, and
//    change the text inside it.
// Bugs 1 and 2 crash the same component, so fix them one at a time.
import { useEffect, useState } from 'react';

type Tab = 'Plan' | 'Goals';
const tabs: Tab[] = ['Plan', 'Goals'];

function useOnline() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return isOnline;
}

function Goal({ name }: { name: string }) {
  const [isDone, setIsDone] = useState(false);
  return (
    <li>
      <label><input type="checkbox" checked={isDone} onChange={e => setIsDone(e.target.checked)} /> {name}</label>
    </li>
  );
}

function GoalList({ goals }: { goals: string[] }) {
  return <ul>{goals.map(goal => <Goal key={goal} name={goal} />)}</ul>;
}

function Profile({ name }: { name: string | null }) {
  const [goals, setGoals] = useState(['Join a club', 'Cook at home']);
  const [tab, setTab] = useState<Tab>('Plan');

  useEffect(() => {
    if (tab === 'Goals') document.title = 'Your goals';
  }, [tab]);

  if (!name) return <p>Please log in.</p>;

  return (
    <>
      <h3>{name}</h3>
      {tabs.map(t => (
        <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>
      ))}
      {tab === 'Plan' && <p>Your plan ends in June.</p>}
      <button type="button" onClick={() => setGoals(prev => [...prev, `Goal ${prev.length + 1}`])}>Add a goal</button>
      <GoalList goals={goals} />
    </>
  );
}

export default function P17() {
  const [name, setName] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const isOnline = useOnline();

  function handleCheck() {
    setMessage(isOnline ? 'You are online.' : 'You are offline.');
  }

  return (
    <>
      <button type="button" onClick={handleCheck}>Check connection</button>
      <p role="status">{message}</p>
      <button type="button" onClick={() => setName('Ann Lee')}>Log in</button>
      <Profile name={name} />
    </>
  );
}
