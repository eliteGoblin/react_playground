import { useEffect, useRef } from 'react';

// A learning tool: put it inside a component to see how many times that component renders.
// It writes to the page directly, because using state here would cause more renders.
// In dev, StrictMode runs the first effect twice, so the count starts at 2. Watch how it changes.
export function RenderCount({ name }: { name: string }) {
  const count = useRef(0);
  const output = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    count.current += 1;
    output.current!.textContent = String(count.current);
  });

  return <small>({name} renders: <span ref={output} />)</small>;
}
