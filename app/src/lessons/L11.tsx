// Lesson 11: Splitting components (fast-track version)
// Small components with one job are easier to reuse. Two common tools: shared fields, and children.
import { useId, useState } from 'react';
import { Compare } from '../shared/Compare';
import { RenderCount } from '../shared/RenderCount';

// ...rest passes on every other input prop, such as type and autoComplete.
type TextFieldProps = React.ComponentProps<'input'> & { label: string; error?: string };

function TextField({ label, error, ...rest }: TextFieldProps) {
  const id = useId(); // a different id for each copy of TextField
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input {...rest} id={id} aria-invalid={!!error} aria-describedby={error ? errorId : undefined} />
      {error && <p id={errorId}>{error}</p>}
    </div>
  );
}

function BrokenTextField({ label, error, defaultValue }: TextFieldProps) {
  return (
    <div>
      {/* ❌ BUG 1: every copy uses the same id, so every label points to the first input. */}
      <label htmlFor="field">{label}</label>
      {/* ❌ BUG 2: the type accepts all input props, but type="email" is never passed on. */}
      <input id="field" defaultValue={defaultValue} />
      {/* ❌ BUG 3: nothing links this error to the input, so it isn't part of the input's description. */}
      {error && <p>{error}</p>}
    </div>
  );
}

function ContactFields({ Field }: { Field: React.ComponentType<TextFieldProps> }) {
  return (
    <>
      <Field label="Name" defaultValue="Ann Lee" />
      <Field label="Email" type="email" defaultValue="ann" error="Enter a full email address" />
    </>
  );
}

function Report() {
  return <p>Ann has used $12,000 of $52,000. <RenderCount name="Report" /></p>;
}

// Composition: L11 creates <Report />, so this panel's own state changes don't render Report again.
function TextSizePanel({ children }: { children: React.ReactNode }) {
  const [isLarge, setIsLarge] = useState(false);
  return (
    <div style={{ fontSize: isLarge ? '1.5rem' : '1rem' }}>
      <button type="button" aria-pressed={isLarge} onClick={() => setIsLarge(!isLarge)}>Large text</button>
      {children}
    </div>
  );
}

function BrokenTextSizePanel() {
  const [isLarge, setIsLarge] = useState(false);
  return (
    <div style={{ fontSize: isLarge ? '1.5rem' : '1rem' }}>
      <button type="button" aria-pressed={isLarge} onClick={() => setIsLarge(!isLarge)}>Large text</button>
      {/* ❌ The panel creates Report, so each click renders it again. The panel can't show anything else, either. */}
      <Report />
    </div>
  );
}

export default function L11() {
  return (
    <>
      <Compare
        title="11a. A reusable text field"
        good={<ContactFields Field={TextField} />}
        bad={<ContactFields Field={BrokenTextField} />}
        whatToNotice="click the word Email. The broken version puts the cursor in the Name box."
      />
      <Compare
        title="11b. Composition with children"
        good={<TextSizePanel><Report /></TextSizePanel>}
        bad={<BrokenTextSizePanel />}
        whatToNotice="click Large text a few times. The Report number only goes up in the broken version."
      />
    </>
  );
}
