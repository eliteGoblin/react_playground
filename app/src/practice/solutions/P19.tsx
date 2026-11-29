// SPOILERS: answer key for practice 19.
// 1. onSelect is a new function on every render, so memo(Row) never skips. Pass setSelectedId directly
//    (React keeps it the same), or use useCallback.
// 2. style is a new object on every render, which also stops memo(Row) from working. Move it out of the
//    component.
// 3. InfoBox uses memo, but its children are a new element on every render. Create that element once,
//    outside the component (or use useMemo), or remove memo if the box is cheap to render.
// 4. slowSort runs on every render, so typing a message is slow. Wrap it in useMemo.
// 5. The filter's useMemo has [] as its dependencies, so the list never changes. Filtering a short list is
//    fast, so calculate it normally. If you keep useMemo, add sorted and filter to the array.
// 6. (Review only, not checked) useMemo for the label adds code but saves nothing: it only joins some text.
// Also worth raising: measure with the React DevTools Profiler first. For thousands of rows, also consider
// virtualisation (only creating the rows you can see).
import { memo, useMemo, useState } from 'react';
import { RenderCount } from '../../shared/RenderCount';

type Provider = { id: number; name: string };
const providers: Provider[] = [
  { id: 1, name: 'Home Help' },
  { id: 2, name: 'Care Connect' },
  { id: 3, name: 'City Rehab' },
];

// Simulates sorting thousands of providers.
function slowSort(list: Provider[]) {
  const end = Date.now() + 100;
  while (Date.now() < end);
  return [...list].sort((a, b) => a.name.localeCompare(b.name));
}

type RowProps = { provider: Provider; style: React.CSSProperties; onSelect: (id: number) => void };

const Row = memo(function Row({ provider, style, onSelect }: RowProps) {
  return (
    <li style={style}>
      <button type="button" onClick={() => onSelect(provider.id)}>{provider.name}</button>{' '}
      <RenderCount name={provider.name} />
    </li>
  );
});

const InfoBox = memo(function InfoBox({ children }: { children: React.ReactNode }) {
  return <div>{children} <RenderCount name="Info" /></div>;
});

const rowStyle = { padding: 4 };
const priceInfo = <p>Prices are for this year.</p>;

export default function P19() {
  const [filter, setFilter] = useState('');
  const [message, setMessage] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const sorted = useMemo(() => slowSort(providers), []);
  const visible = sorted.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));
  const selected = providers.find(p => p.id === selectedId);
  const label = `Selected: ${selected ? selected.name : 'none'}`;

  return (
    <>
      <label>Message <input value={message} onChange={e => setMessage(e.target.value)} /></label>
      <label>Filter <input value={filter} onChange={e => setFilter(e.target.value)} /></label>
      <p>{label}</p>
      <InfoBox>{priceInfo}</InfoBox>
      <ul>{visible.map(p => <Row key={p.id} provider={p} style={rowStyle} onSelect={setSelectedId} />)}</ul>
    </>
  );
}
