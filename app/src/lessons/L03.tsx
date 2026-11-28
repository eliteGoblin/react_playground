// Lesson 3: State with useState (fast-track version)
import { useState } from 'react';
import { Compare } from '../shared/Compare';

function Working() {
  // useState: React REMEMBERS this value between renders; calling the setter re-renders.
  const [count, setCount] = useState(0);

  function addThree() {
    // Updater function: each call gets the LATEST value, so this really adds 3.
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>{' '}
      <button onClick={addThree}>+3</button>{' '}
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

function Broken() {
  // ❌ BUG 1: a plain variable. It resets to 0 on every render, and changing it doesn't re-render.
  let clicks = 0;
  const [count, setCount] = useState(0);

  function addThree() {
    clicks++;
    // ❌ BUG 2: `count` is a SNAPSHOT of this render (say 0). All three lines run setCount(0 + 1).
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    // ❌ BUG 3: logs the OLD value. State updates on the next render.
    console.log('count right after setCount:', count);
  }

  return (
    <div>
      <p>Count: {count} · clicks (plain variable): {clicks}</p>
      <button onClick={addThree}>+3 (really only +1)</button>
    </div>
  );
}

export default function L03() {
  return (
    <Compare
      title="3. State"
      good={<Working />}
      bad={<Broken />}
      whatToNotice="the broken '+3' only adds 1 (stale snapshot), 'clicks' stays 0 (a plain variable isn't state), and the console logs the old value."
    />
  );
}
