// Lesson 16: Custom hooks (fast-track version)
// A custom hook is a function that uses other hooks. Its name starts with "use".
import { useEffect, useState } from 'react';
import { Compare } from '../shared/Compare';

const DELAY_MS = 500;

// Returns the value after it stops changing for a short time.
function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // a new letter cancels the last timer
  }, [value, delay]);

  return debounced;
}

function useBrokenDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // ❌ The old timers aren't cancelled, so every letter is still sent. It's only sent later.
    setTimeout(() => setDebounced(value), delay);
  }, [value, delay]);

  return debounced;
}

function SearchLog({ query }: { query: string }) {
  const [sent, setSent] = useState<string[]>([]);

  // This stands in for a real request, so you can see what would be sent.
  useEffect(() => {
    if (query) setSent(prev => [...prev, query]);
  }, [query]);

  return <p>Searches sent: {sent.join(', ')}</p>;
}

function WorkingSearch() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, DELAY_MS);
  return (
    <>
      <label>Search by name <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <SearchLog query={debouncedQuery} />
    </>
  );
}

function BrokenSearch() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useBrokenDebounce(query, DELAY_MS);
  return (
    <>
      <label>Search by name <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <SearchLog query={debouncedQuery} />
    </>
  );
}

function useHours() {
  const [hours, setHours] = useState(0);
  return { hours, addHour: () => setHours(h => h + 1) };
}

function WorkingHours() {
  // Call the hook once, in the parent, then pass the same value to both parts.
  const { hours, addHour } = useHours();
  return (
    <>
      <button type="button" onClick={addHour}>Add 1 hour (now {hours})</button>
      <p>Total hours: {hours}</p>
    </>
  );
}

function BrokenAddButton() {
  const { hours, addHour } = useHours();
  return <button type="button" onClick={addHour}>Add 1 hour (now {hours})</button>;
}

function BrokenTotal() {
  // ❌ Each component that calls the hook gets its own state. This one isn't connected to the button.
  const { hours } = useHours();
  return <p>Total hours: {hours}</p>;
}

export default function L16() {
  return (
    <>
      <Compare
        title="16a. useDebounce"
        good={<WorkingSearch />}
        bad={<BrokenSearch />}
        whatToNotice="type 'Ann' quickly, then wait. The working version sends 1 search. The broken version sends 3."
      />
      <Compare
        title="16b. Hooks share logic, not state"
        good={<WorkingHours />}
        bad={<><BrokenAddButton /><BrokenTotal /></>}
        whatToNotice="click Add 1 hour. In the broken version, the button changes, but the total stays at 0."
      />
    </>
  );
}
