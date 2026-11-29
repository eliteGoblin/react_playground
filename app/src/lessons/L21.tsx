// Lesson 21: Testing (fast-track version)
// This lesson compares two tests of the same feature. A good test fails when users would have a problem,
// and still passes when only the code or the design changes.
// lessons18to21.test.tsx runs both tests on all three forms, to prove the results shown below.
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Compare } from '../shared/Compare';

type GoalFormProps = { buttonClass?: string; hasBug?: boolean };

export function GoalForm({ buttonClass = 'save-btn', hasBug = false }: GoalFormProps) {
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(goal.trim() || hasBug ? '' : 'Enter a goal');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Goal <input value={goal} onChange={e => setGoal(e.target.value)} /></label>
      <button type="submit" className={buttonClass}>Save goal</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

// In a real test file, each of these would be: test('shows an error when the goal is empty', async () => { ... })
export async function strongTest(form: React.ReactElement) {
  render(form);
  // Finds the button like a user does: by its role and name.
  await userEvent.click(screen.getByRole('button', { name: 'Save goal' }));
  // getByRole fails if there's no alert. Then this checks what the user can read.
  expect(screen.getByRole('alert')).toHaveTextContent('Enter a goal');
}

export async function weakTest(form: React.ReactElement) {
  const { container } = render(form);
  // ❌ BUG 1: users can't see class names. If someone renames this class, the test breaks, but the form doesn't.
  fireEvent.click(container.querySelector('.save-btn')!);
  // ❌ BUG 2: this always passes. When there's no alert, queryByRole returns null, and null isn't undefined.
  expect(screen.queryByRole('alert')).toBeDefined();
}

type Result = 'passes' | 'fails';
type Results = { working: Result; renamed: Result; buggy: Result };

// These results are proved by lessons18to21.test.tsx.
export const strongResults: Results = { working: 'passes', renamed: 'passes', buggy: 'fails' };
export const weakResults: Results = { working: 'passes', renamed: 'fails', buggy: 'passes' };

function TestResults({ results }: { results: Results }) {
  return (
    <>
      <ul>
        <li>Working form: the test {results.working}. (It should pass.)</li>
        <li>Same form with a new class name: the test {results.renamed}. (It should pass.)</li>
        <li>Form that accepts an empty goal: the test {results.buggy}. (It should fail.)</li>
      </ul>
      <p>Try the form with the bug. Leave Goal empty, then click Save goal:</p>
      <GoalForm hasBug />
    </>
  );
}

export default function L21() {
  return (
    <Compare
      title="21. Strong and weak tests"
      good={<TestResults results={strongResults} />}
      bad={<TestResults results={weakResults} />}
      whatToNotice="read strongTest and weakTest in L21.tsx, then compare the results. The weak test misses the real bug, and fails when only a class name changes."
    />
  );
}
