import { useState } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

// Shows a working and a broken version of the same idea, with a toggle.
// Fast-track mode: read both, flip the toggle, notice the difference.
type CompareProps = {
  title: string;
  good: React.ReactNode;
  bad: React.ReactNode;
  whatToNotice: string;
};

export function Compare({ title, good, bad, whatToNotice }: CompareProps) {
  const [showBad, setShowBad] = useState(false);
  return (
    <section style={{ border: '1px solid #8884', borderRadius: 8, padding: 12, marginBottom: 16 }}>
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input type="checkbox" checked={showBad} onChange={e => setShowBad(e.target.checked)} />
        Show broken version
      </label>
      <p><strong>{showBad ? '❌ Broken' : '✅ Working'}</strong>. What to notice: {whatToNotice}</p>
      {/* key forces a fresh start when switching (lesson 6 trick) */}
      <div key={String(showBad)}><ErrorBoundary>{showBad ? bad : good}</ErrorBoundary></div>
    </section>
  );
}
