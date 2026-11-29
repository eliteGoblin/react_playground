// Lesson 13: Fetching data (fast-track version)
// Two common bugs: an old answer replaces a newer one, and a server error is treated as data.
import { useEffect, useState } from 'react';
import { searchParticipants, type Participant } from '../api/participants';
import { fetchProviders, type Provider } from '../api/providers';
import { Compare } from '../shared/Compare';

type Status = 'loading' | 'error' | 'success';
type SearchProps = { query: string; people: Participant[]; status: Status; onChange: (query: string) => void };

// Both versions show their results with this component. Every status has its own screen.
function SearchView({ query, people, status, onChange }: SearchProps) {
  return (
    <>
      <label>Search by name <input value={query} onChange={e => onChange(e.target.value)} /></label>
      {status === 'loading' && <p role="status">Loading…</p>}
      {status === 'error' && <p role="alert">Error: Could not load participants.</p>}
      {status === 'success' && people.length === 0 && <p>No participants found.</p>}
      {status === 'success' && <ul>{people.map(p => <li key={p.id}>{p.name}</li>)}</ul>}
    </>
  );
}

function WorkingSearch() {
  const [query, setQuery] = useState('');
  const [people, setPeople] = useState<Participant[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    searchParticipants(query, controller.signal)
      .then(result => { setPeople(result); setStatus('success'); })
      .catch(error => {
        if (error.name !== 'AbortError') setStatus('error'); // a cancelled request isn't a failure
      });
    return () => controller.abort(); // cancel the old request when the query changes
  }, [query]);

  return <SearchView query={query} people={people} status={status} onChange={setQuery} />;
}

function BrokenSearch() {
  const [query, setQuery] = useState('');
  const [people, setPeople] = useState<Participant[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    setStatus('loading');
    // ❌ BUG 1: old requests aren't cancelled. If an old answer arrives last, it replaces the newer one.
    searchParticipants(query)
      .then(result => { setPeople(result); setStatus('success'); })
      .catch(() => {}); // ❌ BUG 2: this hides the error, so the page can keep saying "Loading…"
  }, [query]);

  return <SearchView query={query} people={people} status={status} onChange={setQuery} />;
}

async function loadProviders(query: string): Promise<Provider[]> {
  const res = await fetchProviders(`/api/providers?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`); // fetch doesn't reject for a 404 or a 500
  return res.json();
}

async function brokenLoadProviders(query: string): Promise<Provider[]> {
  // ❌ BUG 1: the query isn't encoded, so the server only gets the part before "&".
  const res = await fetchProviders(`/api/providers?q=${query}`);
  // ❌ BUG 2: there's no res.ok check, so a 500 error message is returned as if it were the list.
  return res.json();
}

function ProviderSearch({ load }: { load: (query: string) => Promise<Provider[]> }) {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [error, setError] = useState('');

  async function handleClick(query: string) {
    setError('');
    try {
      setProviders(await load(query));
    } catch {
      setError('Error: Could not load providers.');
    }
  }

  return (
    <>
      <button type="button" onClick={() => handleClick('care & co')}>Find “care & co”</button>
      <button type="button" onClick={() => handleClick('error')}>Get a server error</button>
      {error && <p role="alert">{error}</p>}
      <ul>{providers.map(p => <li key={p.id}>{p.name}</li>)}</ul>
    </>
  );
}

export default function L13() {
  return (
    <>
      <Compare
        title="13a. Race conditions"
        good={<WorkingSearch />}
        bad={<BrokenSearch />}
        whatToNotice="type 'ann' quickly, clear it, and try again several times. The delays are random, so the broken version sometimes shows the wrong people. When a request fails, it can also stay on Loading…"
      />
      <Compare
        title="13b. Check res.ok and encode the query"
        good={<ProviderSearch load={loadProviders} />}
        bad={<ProviderSearch load={brokenLoadProviders} />}
        whatToNotice="click both buttons. The broken version finds an extra provider, and the server error crashes the list."
      />
    </>
  );
}
