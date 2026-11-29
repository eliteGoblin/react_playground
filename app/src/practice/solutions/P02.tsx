// SPOILERS: answer key for practice 2.
// 1. Card never renders children, so the list is missing.
// 2. ParticipantRow changes a nested prop object. React only freezes the outer props object, so there's
//    no error, but the shared data changes and Summary shows capital letters too (once bug 1 is fixed).
// 3. props: any turns off type checking for the row.
// 4. The list has no key.
// 5. isActive is optional but has no default, so Ann shows as Inactive. The target treats missing as active.
import type { ReactNode } from 'react';

type Participant = { id: number; name: string; budget: number; isActive?: boolean };

const participants: Participant[] = [
  { id: 1, name: 'Ann Lee', budget: 52000 },
  { id: 2, name: 'Bob Nguyen', budget: 31000, isActive: false },
];

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function ParticipantRow({ participant }: { participant: Participant }) {
  const { name, budget, isActive = true } = participant;
  return (
    <li>
      {name.toUpperCase()}: ${budget} ({isActive ? 'Active' : 'Inactive'})
    </li>
  );
}

function Summary({ people }: { people: Participant[] }) {
  return <p>Letters go to: {people.map(p => p.name).join(', ')}</p>;
}

export default function P02() {
  return (
    <>
      <Card title="Participants">
        <ul>
          {participants.map(p => <ParticipantRow key={p.id} participant={p} />)}
        </ul>
      </Card>
      <Summary people={participants} />
    </>
  );
}
