// @ts-nocheck
// Practice 1: participant page. Review it out loud first, then fix it to match the target.

function participantCard() {
  const isActive = true;
  return (
    <article class="card">
      <strong>Ann Lee</strong>
      <p>Plan year: new Date().getFullYear()</p>
      <p>Active: {isActive}</p>
    </article>
  );
}

export default function P01() {
  return (
    <>
      <div style={{ fontSize: 20, fontWeight: 'bold' }}>Participant portal</div>
      <participantCard />
      <small>Need help? Call 1800 800 110</small>
    </>
  );
}
