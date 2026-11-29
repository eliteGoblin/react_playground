import { useState } from 'react';
import { titles } from './lessons/titles';
import { Practice } from './shared/Practice';

// Loads every lessons/LXX.tsx file automatically.
const modules = import.meta.glob<{ default: React.ComponentType }>('./lessons/L*.tsx', { eager: true });
const lessons = Object.entries(modules)
  .filter(([path]) => !path.includes('.test.'))
  .map(([path, mod]) => ({ id: path.match(/L(\d+)/)![1], Component: mod.default }))
  .sort((a, b) => a.id.localeCompare(b.id));

export default function App() {
  // remember the chosen lesson in the URL hash (#L03)
  const [id, setId] = useState(() => window.location.hash.replace('#L', '') || '01');
  const current = lessons.find(l => l.id === id) ?? lessons[0];

  function choose(e: React.ChangeEvent<HTMLSelectElement>) {
    setId(e.target.value);
    window.location.hash = 'L' + e.target.value;
  }

  return (
    <>
      <header style={{ padding: 12, borderBottom: '1px solid #ccc' }}>
        <label htmlFor="lesson">Lesson: </label>
        <select id="lesson" value={current.id} onChange={choose}>
          {lessons.map(l => (
            <option key={l.id} value={l.id}>
              {l.id}. {titles[Number(l.id) - 1]}
            </option>
          ))}
        </select>
      </header>
      <main style={{ padding: 16 }}>
        {/* key resets the lesson's state when you switch (lesson 6!) */}
        <current.Component key={current.id} />
        <Practice key={`practice-${current.id}`} id={current.id} />
      </main>
    </>
  );
}
