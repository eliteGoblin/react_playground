// Lesson 2: Props (fast-track version)
import { Compare } from '../shared/Compare';

// Props = the component's function arguments. Type them.
type ParticipantCardProps = {
  name: string;
  ndisNumber: string;
  budget: number;
  isActive?: boolean; // optional, so give it a default below
};

function ParticipantCard({ name, ndisNumber, budget, isActive = true }: ParticipantCardProps) {
  // Derive new values; never change the props themselves.
  const money = budget.toLocaleString('en-AU', { style: 'currency', currency: 'AUD' });
  return (
    <li>
      <strong>{name}</strong> · #{ndisNumber} · {money} · {isActive ? 'Active' : 'Inactive'}
    </li>
  );
}

// `children` = whatever you put between the tags. This is how you build wrapper components.
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ border: '1px solid #8886', padding: 8, borderRadius: 6 }}>
      <h3 style={{ margin: 0 }}>{title}</h3>
      {children}
    </div>
  );
}

const data = [
  { id: 1, name: 'Ann Lee', ndisNumber: '430000001', budget: 52000 },
  { id: 2, name: 'Bob Nguyen', ndisNumber: '430000002', budget: 31000, isActive: false },
];

function Working() {
  // Data flows DOWN: the parent owns the data and passes it into each child as props.
  return (
    <Card title="Participants">
      <ul>
        {data.map(p => (
          <ParticipantCard key={p.id} {...p} />
        ))}
      </ul>
    </Card>
  );
}

// ❌ Untyped props, and it MUTATES them.
function BadBudget(props: {budget: number}) {
  //props.budget = props.budget * 1.1; // React freezes props in dev, so this throws
  return <p>{props.budget*1.1}</p>;
}

function Broken() {
  return <BadBudget budget={52000} />;
}

export default function L02() {
  return (
    <Compare
      title="2. Props"
      good={<Working />}
      bad={<Broken />}
      whatToNotice="props are read-only. Mutating them crashes in dev ('Cannot assign to read only property'). `any` also means TypeScript can't catch budget='lots'."
    />
  );
}
