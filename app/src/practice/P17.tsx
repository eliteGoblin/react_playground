// Practice 17: participant profile. Review it out loud first, then fix it to match the target.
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

function GoalList({ goals }: { goals: string[] }) {
  return (
    <ul>
      {goals.map(goal => {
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

function Profile({ name }: { name: string | null }) {
  const [goals, setGoals] = useState(['Join a club', 'Cook at home']);

  if (!name) return <p>Please log in.</p>;

  const [tab, setTab] = useState<Tab>('Plan');

  if (tab === 'Goals') {
    useEffect(() => {
      document.title = 'Your goals';
    }, []);
  }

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

  function handleCheck() {
    const isOnline = useOnline();
    setMessage(isOnline ? 'You are online.' : 'You are offline.');
  }

  return (
    <>
      <button type="button" onClick={handleCheck}>Check connection</button>
      {message && <p>{message}</p>}
      <button type="button" onClick={() => setName('Ann Lee')}>Log in</button>
      <Profile name={name} />
    </>
  );
}
