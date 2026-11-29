// SPOILERS: answer key for practice 8.
// 1. NameField is defined inside P08, so every render creates a new component type. React rebuilds the
//    input, and you lose focus after each letter. Move it outside, or write the input directly in the form.
// 2. The form state is any and starts as {}, so the email input starts uncontrolled, and React warns when
//    you type in it. Use a proper type and starting values.
// 3. The checkbox uses value instead of checked, so after its first change, SMS is always "yes".
// 4. There's no saving state, so clicking twice saves twice.
// 5. There's no validation, so an empty name is accepted.
// 6. Privacy: console.log writes the participant's personal details to the console.
// 7. Accessibility: the email input has no label, and it should use type="email".
// Also worth raising: a real save can fail, so use try/catch/finally and show an error. An error
// boundary won't catch errors from an async event handler like this one.
// (The index key is OK here: the list only grows at the end, and its rows have no state.)
import { useState } from 'react';

type ContactForm = { name: string; email: string; sms: boolean };
const emptyForm: ContactForm = { name: '', email: '', sms: false };

const SAVE_DELAY_MS = 500;
const fakeSave = () => new Promise<void>(resolve => setTimeout(resolve, SAVE_DELAY_MS));

export default function P08() {
  const [form, setForm] = useState(emptyForm);
  const [saved, setSaved] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Name is required');
      return;
    }
    setError('');
    setIsSaving(true);
    await fakeSave();
    setSaved(prev => [...prev, `${form.name}, ${form.email}, SMS: ${form.sms ? 'yes' : 'no'}`]);
    setIsSaving(false);
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Name{' '}
          <input name="name" value={form.name} onChange={handleChange}
            aria-invalid={!!error} aria-describedby={error ? 'p08-name-error' : undefined} />
        </label>
        {error && <p id="p08-name-error" role="alert">{error}</p>}
        <label>Email <input type="email" name="email" value={form.email} onChange={handleChange} /></label>
        <label><input type="checkbox" name="sms" checked={form.sms} onChange={handleChange} /> Send SMS reminders</label>
        <button type="submit" disabled={isSaving}>{isSaving ? 'Saving…' : 'Save'}</button>
      </form>
      <ul>{saved.map((s, i) => <li key={i}>{s}</li>)}</ul>
    </>
  );
}
