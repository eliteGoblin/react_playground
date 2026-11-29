// SPOILERS: answer key for practice 1.
// 1. @ts-nocheck turns off type checking for the whole file, which hides bugs 2 and 3.
// 2. Lowercase component name: React treats it as an HTML tag, so the card never renders.
// 3. class should be className.
// 4. The plan year has no { }, so the code shows as text.
// 5. React renders nothing for true or false, so "Active:" is blank.
// 6. Accessibility: the heading is a styled div, so screen readers don't treat it as a heading.

function ParticipantCard() {
  const isActive = true;
  return (
    <article className="card">
      <strong>Ann Lee</strong>
      <p>Plan year: {new Date().getFullYear()}</p>
      <p>Active: {isActive ? 'Yes' : 'No'}</p>
    </article>
  );
}

export default function P01() {
  return (
    <>
      <h3>Participant portal</h3>
      <ParticipantCard />
      <small>Need help? Call 1800 800 110</small>
    </>
  );
}
