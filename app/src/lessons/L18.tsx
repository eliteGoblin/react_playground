// Lesson 18: Context (fast-track version)
// Context shares a value with the components below it. When the value changes, every component that reads
// it renders again.
import { createContext, useContext, useMemo, useState } from 'react';
import { Compare } from '../shared/Compare';
import { RenderCount } from '../shared/RenderCount';

type Session = { name: string; setName: (name: string) => void };
const SessionContext = createContext<Session | null>(null);

// A custom hook gives a clear error when someone forgets the provider.
function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionContext');
  return session;
}

function Greeting() {
  const { name, setName } = useSession();
  return (
    <p>
      Hello, {name}. <button type="button" onClick={() => setName('Bob Nguyen')}>Switch to Bob</button>{' '}
      <RenderCount name="Greeting" />
    </p>
  );
}

function WorkingProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState('Ann Lee');
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const value = useMemo(() => ({ name, setName }), [name]); // the same object until name changes

  return (
    <SessionContext value={value}>
      <button type="button" aria-expanded={isHelpOpen} onClick={() => setIsHelpOpen(!isHelpOpen)}>Help</button>
      {isHelpOpen && <p>Ask your support coordinator.</p>}
      {children}
    </SessionContext>
  );
}

function BrokenProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState('Ann Lee');
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    // ❌ This object is new on every render, so opening Help also renders everything that reads the context.
    <SessionContext value={{ name, setName }}>
      <button type="button" aria-expanded={isHelpOpen} onClick={() => setIsHelpOpen(!isHelpOpen)}>Help</button>
      {isHelpOpen && <p>Ask your support coordinator.</p>}
      {children}
    </SessionContext>
  );
}

// Two contexts: one for the name, and one for the text size.
const NameContext = createContext('');
const SizeContext = createContext(16);

function NameCard() {
  return <p>Plan for {useContext(NameContext)} <RenderCount name="Card" /></p>;
}

function PlanText() {
  return <p style={{ fontSize: useContext(SizeContext) }}>Your plan ends in June.</p>;
}

function SizePage({ children }: { children: React.ReactNode }) {
  const [size, setSize] = useState(16);
  return (
    <SizeContext value={size}>
      <button type="button" onClick={() => setSize(size + 2)}>Bigger text</button>
      {children}
    </SizeContext>
  );
}

// ❌ One context holds two unrelated values. A new text size also renders components that only need the name.
const EverythingContext = createContext({ name: '', size: 16 });

function BrokenNameCard() {
  return <p>Plan for {useContext(EverythingContext).name} <RenderCount name="Card" /></p>;
}

function BrokenPlanText() {
  return <p style={{ fontSize: useContext(EverythingContext).size }}>Your plan ends in June.</p>;
}

function BrokenSizePage({ children }: { children: React.ReactNode }) {
  const [size, setSize] = useState(16);
  const value = useMemo(() => ({ name: 'Ann Lee', size }), [size]); // useMemo can't help: size really changed
  return (
    <EverythingContext value={value}>
      <button type="button" onClick={() => setSize(size + 2)}>Bigger text</button>
      {children}
    </EverythingContext>
  );
}

export default function L18() {
  return (
    <>
      <Compare
        title="18a. Keep the context value the same"
        good={<WorkingProvider><Greeting /></WorkingProvider>}
        bad={<BrokenProvider><Greeting /></BrokenProvider>}
        whatToNotice="click Help a few times. The Greeting number only goes up in the broken version, even though Greeting doesn't use Help."
      />
      <Compare
        title="18b. Split unrelated values"
        good={<NameContext value="Ann Lee"><SizePage><NameCard /><PlanText /></SizePage></NameContext>}
        bad={<BrokenSizePage><BrokenNameCard /><BrokenPlanText /></BrokenSizePage>}
        whatToNotice="click Bigger text. The text grows in both versions, but the Card number only goes up in the broken one."
      />
    </>
  );
}
