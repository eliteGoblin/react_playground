// Lesson 20: Accessibility (fast-track version)
// Use the right HTML element first. Then check names, keyboard, focus, messages and colour.
import { useRef, useState } from 'react';
import { Compare } from '../shared/Compare';

const isValid = (value: string) => /^\d{9}$/.test(value);

function WorkingForm() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const input = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValid(value)) {
      setError('The NDIS number must have 9 digits.'); // says how to fix it
      setMessage('');
      input.current?.focus(); // move to the field that needs fixing
      return;
    }
    setError('');
    setMessage('Number saved.');
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h3>Check your number</h3>
      <label htmlFor="ndis-number">NDIS number</label>
      <input ref={input} id="ndis-number" inputMode="numeric" value={value} onChange={e => setValue(e.target.value)}
        aria-invalid={!!error} aria-describedby={error ? 'ndis-hint ndis-error' : 'ndis-hint'} />
      <p id="ndis-hint" style={{ color: '#595959', background: '#fff' }}>It's on your NDIS letters.</p>
      {error && <p id="ndis-error" role="alert">Error: {error}</p>}
      <button type="submit">Save</button>
      {/* This stays on the page, so screen readers can announce its new text. */}
      <p role="status">{message}</p>
    </form>
  );
}

function BrokenForm() {
  const [value, setValue] = useState('');
  const [isInvalid, setIsInvalid] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  function handleSave() {
    setIsInvalid(!isValid(value));
    setIsSaved(isValid(value));
  }

  return (
    // ❌ BUG 1: there's no form element, so Enter doesn't submit.
    <div>
      {/* ❌ BUG 2: this only looks like a heading. Screen reader users can't find it in the list of headings. */}
      <div style={{ fontWeight: 'bold' }}>Check your number</div>
      {/* ❌ BUG 3: no label. ❌ BUG 4: the outline is removed, so keyboard users can't see where they are. */}
      <input placeholder="NDIS number" style={{ outline: 'none' }} value={value}
        onChange={e => setValue(e.target.value)} />
      {/* ❌ BUG 5: #aaa text on white has a contrast of about 2.3:1. Normal text needs at least 4.5:1. */}
      <p style={{ color: '#aaa', background: '#fff' }}>It's on your NDIS letters.</p>
      {/* ❌ BUG 6: the error doesn't say how to fix the number. It isn't announced, or linked to the input. */}
      {isInvalid && <span style={{ color: 'red' }}>Invalid</span>}
      {/* ❌ BUG 7: you can't reach this with Tab, or use it with Enter or Space. Use a real button. */}
      <div onClick={handleSave}>Save</div>
      {/* ❌ BUG 8: this message isn't announced. */}
      {isSaved && <p>Number saved.</p>}
    </div>
  );
}

const initialWorkers = ['Sam Hill', 'Priya Rao', 'Leo Katz'];

function WorkingList() {
  const [workers, setWorkers] = useState(initialWorkers);
  const [message, setMessage] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);

  function handleRemove(name: string) {
    setWorkers(prev => prev.filter(w => w !== name));
    setMessage(`${name} was removed.`);
    heading.current?.focus(); // the clicked button is about to disappear, so choose where focus goes
  }

  return (
    <>
      {/* tabIndex={-1} lets our code focus the heading, but it isn't a Tab stop. */}
      <h3 ref={heading} tabIndex={-1}>Support workers</h3>
      <p role="status">{message}</p>
      <ul>
        {workers.map(w => (
          <li key={w}>{w} <button type="button" aria-label={`Remove ${w}`} onClick={() => handleRemove(w)}>✕</button></li>
        ))}
      </ul>
    </>
  );
}

function BrokenList() {
  const [workers, setWorkers] = useState(initialWorkers);
  return (
    <>
      <h3>Support workers</h3>
      <ul>
        {workers.map(w => (
          // ❌ BUG 1: every button's name is just "✕". It doesn't say what it does, or to whom.
          // ❌ BUG 2: the focused button disappears, so focus goes back to the page body.
          <li key={w}>{w} <button type="button" onClick={() => setWorkers(workers.filter(x => x !== w))}>✕</button></li>
        ))}
      </ul>
    </>
  );
}

export default function L20() {
  return (
    <>
      <Compare
        title="20a. An accessible form"
        good={<WorkingForm />}
        bad={<BrokenForm />}
        whatToNotice="don't use the mouse. Use Tab, type 123 and press Enter. In the broken version, nothing happens, and you can't reach Save."
      />
      <Compare
        title="20b. Keep the keyboard focus when something disappears"
        good={<WorkingList />}
        bad={<BrokenList />}
        whatToNotice="use Tab to reach the first ✕, then press Enter. The working version moves the focus to the heading. The broken version loses it."
      />
    </>
  );
}
