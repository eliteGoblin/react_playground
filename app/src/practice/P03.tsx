// Practice 3: support hours. Review it out loud first, then fix it to match the target.
import { useState } from 'react';

const HOURLY_RATE = 60;

function Total(props: any) {
  return <p>Total cost: ${props.cost}</p>;
}

export default function P03() {
  const [hours, setHours] = useState(0);
  const [cost, setCost] = useState(0);
  let changes = 0;

  function changeHours(amount: number) {
    changes++;
    setHours(hours + amount);
    setCost(hours * HOURLY_RATE);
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
      <button type="button" onClick={() => changeHours(-1)}>−</button>
      <button type="button" onClick={() => changeHours(1)}>+</button>
      <button type="button" onClick={addFullDay}>Add full day</button>
    </>
  );
}
