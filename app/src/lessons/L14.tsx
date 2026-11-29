// Lesson 14: Stale closures (fast-track version)
// A function keeps the values from the render that created it. Later, those values can be out of date ("stale").
import { useEffect, useRef, useState } from 'react';
import { Compare } from '../shared/Compare';

const AUTOSAVE_MS = 2000;
const SAVE_DELAY_MS = 1000;
const fakeSave = () => new Promise<void>(resolve => setTimeout(resolve, SAVE_DELAY_MS));

function WorkingAutosave() {
  const [note, setNote] = useState('');
  const [savedNote, setSavedNote] = useState('');
  const [saveCount, setSaveCount] = useState(0);

  // This ref always holds the newest note. Update it in an effect, not while rendering.
  const latestNote = useRef(note);
  useEffect(() => {
    latestNote.current = note;
  }, [note]);

  useEffect(() => {
    const id = setInterval(() => {
      setSavedNote(latestNote.current); // reads the newest note
      setSaveCount(count => count + 1); // React passes in the newest count
    }, AUTOSAVE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <label>Visit note <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>Saves: {saveCount}. Saved note: {savedNote || '(empty)'}</p>
    </>
  );
}

function BrokenAutosave() {
  const [note, setNote] = useState('');
  const [savedNote, setSavedNote] = useState('');
  const [saveCount, setSaveCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSavedNote(note); // ❌ BUG 1: note is always '' here, so your typing is never saved
      setSaveCount(saveCount + 1); // ❌ BUG 2: saveCount is always 0 here, so the count stops at 1
    }, AUTOSAVE_MS);
    return () => clearInterval(id);
  }, []); // the interval is created once, with the first render's values

  return (
    <>
      <label>Visit note <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>Saves: {saveCount}. Saved note: {savedNote || '(empty)'}</p>
    </>
  );
}

function WorkingTasks() {
  const [tasks, setTasks] = useState<string[]>([]);

  async function handleAdd(task: string) {
    await fakeSave();
    setTasks(prev => [...prev, task]); // prev is the newest list, even after the wait
  }

  return (
    <>
      <button type="button" onClick={() => handleAdd('Call Ann')}>Add “Call Ann”</button>
      <button type="button" onClick={() => handleAdd('Email Bob')}>Add “Email Bob”</button>
      <ul>{tasks.map((task, index) => <li key={index}>{task}</li>)}</ul>
    </>
  );
}

function BrokenTasks() {
  const [tasks, setTasks] = useState<string[]>([]);

  async function handleAdd(task: string) {
    await fakeSave();
    // ❌ tasks is the list from before the wait, so this can remove a task that was added during it.
    setTasks([...tasks, task]);
  }

  return (
    <>
      <button type="button" onClick={() => handleAdd('Call Ann')}>Add “Call Ann”</button>
      <button type="button" onClick={() => handleAdd('Email Bob')}>Add “Email Bob”</button>
      <ul>{tasks.map((task, index) => <li key={index}>{task}</li>)}</ul>
    </>
  );
}

export default function L14() {
  return (
    <>
      <Compare
        title="14a. Autosave with an interval"
        good={<WorkingAutosave />}
        bad={<BrokenAutosave />}
        whatToNotice="type a note and wait 5 seconds. In the broken version, the saved note stays empty and the count stops at 1."
      />
      <Compare
        title="14b. State after await"
        good={<WorkingTasks />}
        bad={<BrokenTasks />}
        whatToNotice="click both buttons within 1 second. The broken version only keeps the second task."
      />
    </>
  );
}
