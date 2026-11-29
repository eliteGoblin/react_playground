import { ErrorBoundary } from './ErrorBoundary';

type Modules = Record<string, { default: React.ComponentType }>;
// Loads the practice files the same way App.tsx loads the lessons.
const exercises: Modules = import.meta.glob('../practice/P*.tsx', { eager: true });
const solutions: Modules = import.meta.glob('../practice/solutions/P*.tsx', { eager: true });

// Shows your practice code next to the working target.
export function Practice({ id }: { id: string }) {
  const Exercise = exercises[`../practice/P${id}.tsx`]?.default;
  const Target = solutions[`../practice/solutions/P${id}.tsx`]?.default;
  if (!Exercise || !Target) return null;

  const boxStyle = { border: '1px solid #8884', borderRadius: 8, padding: 12 };
  return (
    <section aria-labelledby="practice-title">
      <h2 id="practice-title">Practice: make your code work like the target</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div style={boxStyle}>
          <p><strong>🛠 Your code</strong>: src/practice/P{id}.tsx</p>
          <ErrorBoundary><Exercise /></ErrorBoundary>
        </div>
        <div style={boxStyle}>
          <p><strong>🎯 Target</strong></p>
          <ErrorBoundary><Target /></ErrorBoundary>
        </div>
      </div>
    </section>
  );
}
