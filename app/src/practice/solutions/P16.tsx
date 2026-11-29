// SPOILERS: answer key for practice 16.
// 1. useDebounce doesn't clear its old timers, so every letter still sends a request, only later. Return a
//    cleanup that calls clearTimeout.
// 2. options is a new object on every render, so [options] runs the effect again after each answer, and the
//    requests never stop. Use the values inside it: [query, activeOnly].
// 3. Race condition: old requests aren't cancelled, so a slow old answer replaces a newer one. Abort the old
//    request in the cleanup, and ignore the error from the cancelled request.
// 4. useSavedSize trusts what's in localStorage. If the saved value isn't valid JSON, JSON.parse throws and
//    the page crashes. Use try/catch and check the value.
// 5. (Review only, not checked) getParticipants is a hook, but its name doesn't start with "use". Lint reports
//    the hooks inside it, but doesn't check where it's called. Rename it useParticipants.
import { useEffect, useState } from 'react';
import { searchParticipants, type Participant } from '../../api/participants';

type Options = { query: string; activeOnly: boolean };
type Status = 'loading' | 'error' | 'success';
const SIZE_KEY = 'p16-text-size';
const DEFAULT_SIZE = 16;

function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function useParticipants({ query, activeOnly }: Options) {
  const [people, setPeople] = useState<Participant[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    searchParticipants(query, controller.signal)
      .then(result => {
        setPeople(activeOnly ? result.filter(p => p.active) : result);
        setStatus('success');
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus('error');
      });
    return () => controller.abort();
  }, [query, activeOnly]);

  return { people, status };
}

function readSavedSize(): number {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(SIZE_KEY) ?? String(DEFAULT_SIZE));
    return typeof saved === 'number' ? saved : DEFAULT_SIZE;
  } catch {
    return DEFAULT_SIZE;
  }
}

function useSavedSize() {
  const [size, setSize] = useState(readSavedSize);
  function saveSize(next: number) {
    setSize(next);
    localStorage.setItem(SIZE_KEY, JSON.stringify(next));
  }
  return [size, saveSize] as const;
}

export default function P16() {
  const [query, setQuery] = useState('');
  const [activeOnly, setActiveOnly] = useState(false);
  const [size, saveSize] = useSavedSize();
  const debouncedQuery = useDebounce(query, 300);
  const { people, status } = useParticipants({ query: debouncedQuery, activeOnly });

  return (
    <div style={{ fontSize: size }}>
      <button type="button" onClick={() => saveSize(size === 16 ? 20 : 16)}>Change text size</button>
      <label>Search by name <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <label>
        <input type="checkbox" checked={activeOnly} onChange={e => setActiveOnly(e.target.checked)} /> Active only
      </label>
      {status === 'loading' && <p role="status">Loading…</p>}
      {status === 'error' && <p role="alert">Error: Could not load participants.</p>}
      {status === 'success' && people.length === 0 && <p>No participants found.</p>}
      {status === 'success' && <ul>{people.map(p => <li key={p.id}>{p.name}</li>)}</ul>}
    </div>
  );
}
