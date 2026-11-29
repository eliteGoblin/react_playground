// Practice 4: support plan. Review it out loud first, then fix it to match the target.
import { useState } from 'react';

type Support = { id: number; service: string; isBooked: boolean };

const initialSupports: Support[] = [
  { id: 1, service: 'Physio', isBooked: false },
  { id: 2, service: 'Cleaning', isBooked: false },
];

export default function P04() {
  const [supports, setSupports] = useState(initialSupports);
  const [contact, setContact] = useState<any>({
    name: 'Ann Lee',
    details: { phone: '0400 000 000', email: 'ann@example.com' },
  });

  function handleAdd() {
    supports.push({ id: supports.length + 1, service: 'Transport', isBooked: false });
    setSupports(supports);
  }

  function handleToggle(id: number) {
    const next = [...supports];
    const support = next.find(s => s.id === id)!;
    support.isBooked = !support.isBooked;
    setSupports(next);
  }

  function handleSort() {
    setSupports(supports.sort((a, b) => a.service.localeCompare(b.service)));
  }

  function handleChangePhone() {
    setContact({ ...contact, details: { phone: '0499 999 999' } });
  }

  return (
    <>
      <p>{contact.name}: {contact.details.phone}, {contact.details.email}</p>
      <button type="button" onClick={handleChangePhone}>Change phone</button>
      <ul>
        {supports.map(s => (
          <li>
            {s.service}: {s.isBooked ? 'booked' : 'not booked'}{' '}
            <button type="button" aria-label={`Toggle ${s.service}`} onClick={() => handleToggle(s.id)}>Toggle</button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={handleAdd}>Add transport</button>
      <button type="button" onClick={handleSort}>Sort A–Z</button>
      <button type="button" onClick={() => setSupports(initialSupports)}>Reset</button>
    </>
  );
}
