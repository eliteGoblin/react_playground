// Practice 20: support requests. Review it out loud first, then fix it to match the target.
import { useState } from 'react';

type SupportRequest = { id: number; text: string };
const initialRequests: SupportRequest[] = [
  { id: 1, text: 'Wheelchair ramp' },
  { id: 2, text: 'Shower rail' },
];

export default function P20() {
  const [requests, setRequests] = useState(initialRequests);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function handleAdd() {
    if (!text.trim()) {
      setError('Enter the support you need');
      return;
    }
    setError('');
    setRequests(prev => [...prev, { id: Math.max(0, ...prev.map(r => r.id)) + 1, text }]);
    setText('');
  }

  function handleRemove(id: number) {
    setRequests(prev => prev.filter(r => r.id !== id));
  }

  return (
    <>
      <h3>Support requests</h3>
      <div>
        <input placeholder="New request" value={text} onChange={e => setText(e.target.value)} />
        <p style={{ color: '#999999', background: '#ffffff' }}>For example: grab rail</p>
        {error && <p>Error: {error}</p>}
        <div onClick={handleAdd} style={{ cursor: 'pointer' }}>Add request</div>
      </div>
      <ul>
        {requests.map(r => (
          <li key={r.id}>
            {r.text} <button type="button" onClick={() => handleRemove(r.id)}>✕</button>
          </li>
        ))}
      </ul>
    </>
  );
}
