// A fake fetch() for lesson 13, with no randomness. Use it like this: fetchProviders('/api/providers?q=care')
// - It returns a real Response. Like the real fetch(), it doesn't reject for a 500.
// - Short searches are slower, so an old answer can arrive after a newer one.
// - Search for "error" to get a 500, or "offline" to lose the connection.

export type Provider = { id: number; name: string };

const providers: Provider[] = [
  { id: 1, name: 'Care & Co' },
  { id: 2, name: 'Care Connect' },
  { id: 3, name: 'City Rehab' },
];

export function fetchProviders(url: string, options: { signal?: AbortSignal } = {}): Promise<Response> {
  const query = (new URL(url, 'http://localhost').searchParams.get('q') ?? '').toLowerCase();
  const delay = Math.max(200, 1500 - query.length * 300);

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (query === 'offline') return reject(new TypeError('Failed to fetch'));
      if (query === 'error') return resolve(Response.json({ message: 'Server error' }, { status: 500 }));
      resolve(Response.json(providers.filter(p => p.name.toLowerCase().includes(query))));
    }, delay);
    options.signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}
