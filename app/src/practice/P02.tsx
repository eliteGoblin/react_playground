// Practice 2: participant list. Review it out loud first, then fix it to match the target.
import type { ReactNode } from 'react';

type Participant = { id: number; name: string; budget: number; isActive?: boolean };

const participants: Participant[] = [
  { id: 1, name: 'Ann Lee', budget: 52000 },
  { id: 2, name: 'Bob Nguyen', budget: 31000, isActive: false },
];

// HINT 1: Card gets two props: title and children.
// children is everything between <Card> and </Card> (here, the <ul>).
// The { } before the colon only takes out title. Take out children too, separated by a comma.
function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
      {/* HINT 2: show children here, the same way {title} is shown above. */}
      {children}
    </section>
  );
}

function ParticipantRow(props: any) {
  console.log("ParticipantRow", props)
  const { participant } = props;
  participant.name = participant.name.toUpperCase();
  return (
    <li>
      {participant.name}: ${participant.budget} ({participant.isActive ? 'Active' : 'Inactive'})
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
          {/* HINT 3: ParticipantRow needs a prop called participant. Change {...p} to participant={p}. */}
          {participants.map(p => (
            <ParticipantRow key={p.id} participant = {p} />
          ))}
        </ul>
      </Card>
      <Summary people={participants} />
    </>
  );
}
