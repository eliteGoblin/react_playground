// SPOILERS: answer key for practice 20. These are all accessibility bugs (WCAG 2.2 AA).
// 1. The input only has a placeholder. Add a label that stays visible while you type.
// 2. Add request is a div and there's no form, so you can't reach it with Tab, and Enter does nothing.
//    Use a form with a submit button.
// 3. The error isn't announced or linked to the input, and the focus doesn't move to the input. Use
//    role="alert", aria-invalid and aria-describedby, and focus the input.
// 4. The hint (#999 on white) has a contrast of about 2.8:1. Normal text needs at least 4.5:1.
// 5. Every remove button is just called "✕". Include the request's name.
// 6. After you remove a request, its button disappears, so the keyboard focus is lost. Move the focus
//    somewhere useful, such as the heading.
// Also worth raising: announce when a request is added or removed, with role="status". Test the page with a
// keyboard and a screen reader too, because automated tools don't find every problem.
import { useRef, useState } from 'react';

type SupportRequest = { id: number; text: string };
const initialRequests: SupportRequest[] = [
  { id: 1, text: 'Wheelchair ramp' },
  { id: 2, text: 'Shower rail' },
];

export default function P20() {
  const [requests, setRequests] = useState(initialRequests);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!text.trim()) {
      setError('Enter the support you need');
      input.current?.focus();
      return;
    }
    setError('');
    setRequests(prev => [...prev, { id: Math.max(0, ...prev.map(r => r.id)) + 1, text }]);
    setText('');
  }

  function handleRemove(id: number) {
    setRequests(prev => prev.filter(r => r.id !== id));
    heading.current?.focus();
  }

  return (
    <>
      <h3 ref={heading} tabIndex={-1}>Support requests</h3>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="p20-request">New request</label>
        <input ref={input} id="p20-request" value={text} onChange={e => setText(e.target.value)}
          aria-invalid={!!error} aria-describedby={error ? 'p20-hint p20-error' : 'p20-hint'} />
        <p id="p20-hint" style={{ color: '#595959', background: '#ffffff' }}>For example: grab rail</p>
        {error && <p id="p20-error" role="alert">Error: {error}</p>}
        <button type="submit">Add request</button>
      </form>
      <ul>
        {requests.map(r => (
          <li key={r.id}>
            {r.text}{' '}
            <button type="button" aria-label={`Remove ${r.text}`} onClick={() => handleRemove(r.id)}>✕</button>
          </li>
        ))}
      </ul>
    </>
  );
}
