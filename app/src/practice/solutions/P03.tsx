// SPOILERS: answer key for practice 3.
// 1. Old state value: both changeHours calls in addFullDay use the same `hours`, so a full day adds 4, not 7.
//    Use an updater function.
// 2. cost is derived state, and it's calculated from the old hours, so it's always one step behind.
//    Calculate it while rendering.
// 3. changes is a plain variable, so it goes back to 0 on every render and the page always shows 0.
// 4. Hours can go below 0.
// 5. props: any turns off type checking for Total.
// 6. Accessibility: the − and + buttons need clear names.
// (A full day counts as 2 changes because it's 2 visits. Clicking − at 0 counts as a change too.)
import { useState } from 'react';

const HOURLY_RATE = 60;

function Total({ cost }: { cost: number }) {
  return <p>Total cost: ${cost}</p>;
}

export default function P03() {
  const [hours, setHours] = useState(0);
  const [changes, setChanges] = useState(0);
  const cost = hours * HOURLY_RATE;

  function changeHours(amount: number) {
    setChanges(prev => prev + 1);
    setHours(prev => Math.max(0, prev + amount));
  }

  // A full day is a 3-hour morning visit and a 4-hour afternoon visit.
  function addFullDay() {
    changeHours(3);
    changeHours(4);
  }

  return (
    <>
      <p>Hours: {hours}</p>
      <Total cost={cost} />
      <p>Changes made: {changes}</p>
      <button type="button" aria-label="Remove 1 hour" onClick={() => changeHours(-1)}>−</button>
      <button type="button" aria-label="Add 1 hour" onClick={() => changeHours(1)}>+</button>
      <button type="button" onClick={addFullDay}>Add full day</button>
    </>
  );
}
