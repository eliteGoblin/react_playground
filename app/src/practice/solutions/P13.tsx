// SPOILERS: answer key for practice 13.
// 1. Race condition: old requests aren't cancelled. Type "c", then quickly type "care": the slower answer
//    for "c" arrives last, so City Rehab appears. Abort the old request in the cleanup.
// 2. There's no res.ok check. For a 500, the error message is used as the list, and .map crashes.
// 3. The catch only logs the error, so the page keeps saying "Loading…" when the connection fails. Set an
//    error status. Once you use abort, ignore AbortError: a cancelled request isn't a failure.
// 4. The query isn't encoded, so "care & co" is cut off at "&", and Care Connect is found too. Use
//    encodeURIComponent.
// 5. There's no empty state, so a search with no results shows nothing.
// 6. Accessibility: the loading message isn't announced. Add role="status".
// Also worth raising: a library like TanStack Query handles caching, retries and cancelled requests.
import { useEffect, useState } from 'react';
import { fetchProviders, type Provider } from '../../api/providers';

type Status = 'loading' | 'error' | 'success';

function Results({ status, providers }: { status: Status; providers: Provider[] }) {
  if (status === 'loading') return <p role="status">Loading…</p>;
  if (status === 'error') return <p role="alert">Error: Could not load providers.</p>;
  if (providers.length === 0) return <p>No providers found.</p>;
  return <ul>{providers.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

export default function P13() {
  const [query, setQuery] = useState('');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus('loading');
      try {
        const res = await fetchProviders(`/api/providers?q=${encodeURIComponent(query)}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data: Provider[] = await res.json();
        if (controller.signal.aborted) return; // a newer search has started
        setProviders(data);
        setStatus('success');
      } catch {
        if (!controller.signal.aborted) setStatus('error');
      }
    }

    load();
    return () => controller.abort();
  }, [query]);

  return (
    <>
      <label>Find a provider <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <p>Try: c, care, care & co, zzz, error (a server error) and offline (no connection).</p>
      <Results status={status} providers={providers} />
    </>
  );
}
