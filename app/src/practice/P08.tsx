// Practice 8: contact form. Review it out loud first, then fix it to match the target.
import { useState } from 'react';

const SAVE_DELAY_MS = 500;
const fakeSave = () => new Promise<void>(resolve => setTimeout(resolve, SAVE_DELAY_MS));

export default function P08() {
  const [form, setForm] = useState<any>({});
  const [saved, setSaved] = useState<string[]>([]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev: any) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log('Saving contact', form);
    await fakeSave();
    setSaved(prev => [...prev, `${form.name}, ${form.email}, SMS: ${form.sms ? 'yes' : 'no'}`]);
  }

  function NameField() {
    return <label>Name <input name="name" value={form.name} onChange={handleChange} /></label>;
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
        <NameField />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <label><input type="checkbox" name="sms" value={form.sms} onChange={handleChange} /> Send SMS reminders</label>
        <button type="submit">Save</button>
      </form>
      <ul>{saved.map((s, i) => <li key={i}>{s}</li>)}</ul>
    </>
  );
}
