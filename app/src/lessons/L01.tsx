// Lesson 1: Components and JSX (fast-track version)
// Read top to bottom. Then flip "Show broken version" in the app.
import { Compare } from '../shared/Compare';

// A component is just a function that returns JSX. The name MUST start with a capital letter.
function Header() {
  return <h3>NDIA Participant Portal</h3>;
}

function ParticipantCard({isActive}: {isActive?: boolean}) {
  // {...} holds any JS expression (a value). Here it's a calculation.
  let message;
  if (isActive) {
    message = <strong>Active</strong>
  } else {
    message = <em>Inactive</em>
  }
  return (
    <article className="card"> {/* className, not class */}
      <strong>Ann Lee</strong> · NDIS #430000001 · plan year {new Date().getFullYear()} {message}
    </article>
  );
}

function Footer() {
  return <small>Need help? Call 1800 800 110</small>;
}

function Working() {
  // One root element. <>...</> is a "fragment": it groups without adding a div.
  return (
    <>
      <Header />
      <ParticipantCard isActive = {true}/>
      <ParticipantCard />
      <ParticipantCard />
      <Footer />
    </>
  );
}

// ❌ Same component, lowercase name.
function participantCard() {
  return <article>Ann Lee</article>;
}
void participantCard; // (keeps the linter quiet; it's never actually used)

function Broken() {
  return (
    <>
      <Header />
      {/* Lowercase means React thinks this is an HTML tag called <participantcard>.
          Nothing renders, and the console warns "The tag <participantCard> is unrecognized". */}
      {/* @ts-expect-error: TypeScript also rejects it; we force it to show the runtime result */}
      <participantCard />
      <p>(👆 nothing showed up. Open the console with Cmd+Opt+J)</p>
      <Footer />
    </>
  );
}

export default function L01() {
  return (
    <Compare
      title="1. Components and JSX"
      good={<Working />}
      bad={<Broken />}
      whatToNotice="the card renders 3 times when it's working; with a lowercase name it disappears and the console warns."
    />
  );
}
