// Practice 2: participant list. Review it out loud first, then fix it to match the target.
import type { ReactNode } from 'react';

type Participant = { id: number; name: string; budget: number; isActive?: boolean };

const participants: Participant[] = [
  { id: 1, name: 'Ann Lee', budget: 52000 },
  { id: 2, name: 'Bob Nguyen', budget: 31000, isActive: false },
];

function Card({ title }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
    </section>
  );
}

function ParticipantRow(props: any) {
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
          {participants.map(p => <ParticipantRow participant={p} />)}
        </ul>
      </Card>
      <Summary people={participants} />
    </>
  );
}
