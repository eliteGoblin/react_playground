// Practice 16: participant search with custom hooks. Review it out loud first, then fix it to match the target.
import { useEffect, useState } from 'react';
import { searchParticipants, type Participant } from '../api/participants';

type Options = { query: string; activeOnly: boolean };
type Status = 'loading' | 'error' | 'success';
const SIZE_KEY = 'p16-text-size';

function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    setTimeout(() => setDebounced(value), delay);
  }, [value, delay]);
  return debounced;
}

function getParticipants(options: Options) {
  const [people, setPeople] = useState<Participant[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    setStatus('loading');
    searchParticipants(options.query)
      .then(result => {
        setPeople(options.activeOnly ? result.filter(p => p.active) : result);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, [options]);

  return { people, status };
}

function useSavedSize() {
  const [size, setSize] = useState<number>(() => JSON.parse(localStorage.getItem(SIZE_KEY) ?? '16'));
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
  const { people, status } = getParticipants({ query: debouncedQuery, activeOnly });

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
