// SPOILERS: answer key for practice 11.
// 1. TextField always uses id="field", so both labels point to the first box. Use useId.
// 2. TextField's props type accepts every input prop, but the component ignores most of them. type="email"
//    and autoComplete never reach the input. Pass them on with ...rest.
// 3. Accessibility: the error isn't linked to its input. Add aria-invalid and aria-describedby.
// 4. TextSizePanel creates PlanReport itself, so each text size change renders the report again. Pass the
//    report as children.
// 5. Money is formatted in two ways ("$52,000" and "$12000"). Write one formatMoney function and reuse it.
// Also worth raising: in a real app, put TextField and formatMoney in their own files, with their own tests.
import { useId, useState } from 'react';
import { RenderCount } from '../../shared/RenderCount';

const formatMoney = (amount: number) => `$${amount.toLocaleString('en-AU')}`;

type TextFieldProps = React.ComponentProps<'input'> & { label: string; error?: string };

function TextField({ label, error, ...rest }: TextFieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input {...rest} id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
      {error && <p id={`${id}-error`}>{error}</p>}
    </div>
  );
}

function PlanReport({ total, used }: { total: number; used: number }) {
  return (
    <div>
      <p>Plan total: {formatMoney(total)}</p>
      <p>Used so far: {formatMoney(used)}</p>
      <RenderCount name="Report" />
    </div>
  );
}

function TextSizePanel({ children }: { children: React.ReactNode }) {
  const [size, setSize] = useState(16);
  return (
    <div style={{ fontSize: size }}>
      <button type="button" onClick={() => setSize(size + 2)}>Bigger text</button>
      {children}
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
      <TextSizePanel>
        <PlanReport total={52000} used={12000} />
      </TextSizePanel>
    </>
  );
}
