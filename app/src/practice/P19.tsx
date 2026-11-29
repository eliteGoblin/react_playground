// Practice 19: provider list. Review it out loud first, then fix it to match the target.
import { memo, useMemo, useState } from 'react';
import { RenderCount } from '../shared/RenderCount';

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

export default function P19() {
  const [filter, setFilter] = useState('');
  const [message, setMessage] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const sorted = slowSort(providers);
  const visible = useMemo(() => sorted.filter(p => p.name.toLowerCase().includes(filter.toLowerCase())), []);
  const selected = providers.find(p => p.id === selectedId);
  const label = useMemo(() => `Selected: ${selected ? selected.name : 'none'}`, [selected]);

  return (
    <>
      <label>Message <input value={message} onChange={e => setMessage(e.target.value)} /></label>
      <label>Filter <input value={filter} onChange={e => setFilter(e.target.value)} /></label>
      <p>{label}</p>
      <InfoBox>
        <p>Prices are for this year.</p>
      </InfoBox>
      <ul>
        {visible.map(p => (
          <Row key={p.id} provider={p} style={{ padding: 4 }} onSelect={id => setSelectedId(id)} />
        ))}
      </ul>
    </>
  );
}
