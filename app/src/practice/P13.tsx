// Practice 13: find a provider. Review it out loud first, then fix it to match the target.
import { useEffect, useState } from 'react';
import { fetchProviders, type Provider } from '../api/providers';

type Status = 'loading' | 'error' | 'success';

function Results({ status, providers }: { status: Status; providers: Provider[] }) {
  if (status === 'loading') return <p>Loading…</p>;
  if (status === 'error') return <p role="alert">Error: Could not load providers.</p>;
  return <ul>{providers.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

export default function P13() {
  const [query, setQuery] = useState('');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    async function load() {
      setStatus('loading');
      try {
        const res = await fetchProviders(`/api/providers?q=${query}`);
        const data: Provider[] = await res.json();
        setProviders(data);
        setStatus('success');
      } catch (error) {
        console.error('Could not load providers', error);
      }
    }

    load();
  }, [query]);

  return (
    <>
      <label>Find a provider <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <p>Try: c, care, care & co, zzz, error (a server error) and offline (no connection).</p>
      <Results status={status} providers={providers} />
    </>
  );
}
