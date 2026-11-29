// SPOILERS: answer key for practice 4.
// 1. handleAdd uses push and sets the same array, so there's no re-render.
// 2. handleToggle copies the array but not the object inside it (a shallow copy). It looks fine,
//    but it changes initialSupports, so Reset doesn't work.
// 3. handleSort sorts in place and returns the same array. Use toSorted.
// 4. handleChangePhone replaces the nested details object, so the email is lost.
// 5. useState<any> hides bug 4. A proper type makes TypeScript report it.
// 6. The list has no key.
import { useState } from 'react';

type Support = { id: number; service: string; isBooked: boolean };
type Contact = { name: string; details: { phone: string; email: string } };

const initialSupports: Support[] = [
  { id: 1, service: 'Physio', isBooked: false },
  { id: 2, service: 'Cleaning', isBooked: false },
];

export default function P04() {
  const [supports, setSupports] = useState(initialSupports);
  const [contact, setContact] = useState<Contact>({
    name: 'Ann Lee',
    details: { phone: '0400 000 000', email: 'ann@example.com' },
  });

  function handleAdd() {
    setSupports(prev => [...prev, { id: prev.length + 1, service: 'Transport', isBooked: false }]);
  }

  function handleToggle(id: number) {
    setSupports(prev => prev.map(s => (s.id === id ? { ...s, isBooked: !s.isBooked } : s)));
  }

  function handleSort() {
    setSupports(prev => prev.toSorted((a, b) => a.service.localeCompare(b.service)));
  }

  function handleChangePhone() {
    setContact(prev => ({ ...prev, details: { ...prev.details, phone: '0499 999 999' } }));
  }

  return (
    <>
      <p>{contact.name}: {contact.details.phone}, {contact.details.email}</p>
      <button type="button" onClick={handleChangePhone}>Change phone</button>
      <ul>
        {supports.map(s => (
          <li key={s.id}>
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
