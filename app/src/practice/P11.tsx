// Practice 11: contact and plan page. Review it out loud first, then fix it to match the target.
import { useState } from 'react';
import { RenderCount } from '../shared/RenderCount';

type TextFieldProps = React.ComponentProps<'input'> & { label: string; error?: string };

function TextField({ label, error, value, onChange }: TextFieldProps) {
  return (
    <div>
      <label htmlFor="field">{label}</label>
      <input id="field" value={value} onChange={onChange} />
      {error && <p>{error}</p>}
    </div>
  );
}

function PlanReport({ total, used }: { total: number; used: number }) {
  return (
    <div>
      <p>Plan total: ${total.toLocaleString('en-AU')}</p>
      <p>Used so far: ${used}</p>
      <RenderCount name="Report" />
    </div>
  );
}

function TextSizePanel({ total, used }: { total: number; used: number }) {
  const [size, setSize] = useState(16);
  return (
    <div style={{ fontSize: size }}>
      <button type="button" onClick={() => setSize(size + 2)}>Bigger text</button>
      <PlanReport total={total} used={used} />
    </div>
  );
}

export default function P11() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const emailError = email && !email.includes('@') ? 'Enter a full email address' : undefined;

  return (
    <>
      <TextField label="Contact name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
      <TextField label="Contact email" type="email" autoComplete="email" error={emailError}
        value={email} onChange={e => setEmail(e.target.value)} />
      <TextSizePanel total={52000} used={12000} />
    </>
  );
}
