// SPOILERS: answer key for practice 14.
// 1. The interval is created once, so it always saves the first note (empty). Keep the newest note in a ref.
//    Using [note] as the dependencies also works, but each letter then restarts the wait.
// 2. saveCount is stale too, so it stops at 1. Use setSaveCount(count => count + 1).
// 3. handleAddTask uses tasks from before the await. If you add two tasks quickly, only the second one stays.
//    Use setTasks(prev => [...prev, task]).
// 4. useCallback has [] as its dependencies, so Send always sends the first message (empty). Add message to
//    the array, or remove useCallback: nothing here needs a stable function.
// 5. Privacy: the visit note is saved in localStorage, where it stays after the page is closed. Other people
//    who use this computer and any script on this site can read it. Don't store participant notes there.
import { useEffect, useRef, useState } from 'react';

const AUTOSAVE_MS = 2000;
const SAVE_DELAY_MS = 1000;
const fakeSave = () => new Promise<void>(resolve => setTimeout(resolve, SAVE_DELAY_MS));

export default function P14() {
  const [note, setNote] = useState('');
  const [savedNote, setSavedNote] = useState('');
  const [saveCount, setSaveCount] = useState(0);
  const [message, setMessage] = useState('');
  const [sentMessage, setSentMessage] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);

  const latestNote = useRef(note);
  useEffect(() => {
    latestNote.current = note;
  }, [note]);

  useEffect(() => {
    const id = setInterval(() => {
      setSavedNote(latestNote.current);
      setSaveCount(count => count + 1);
    }, AUTOSAVE_MS);
    return () => clearInterval(id);
  }, []);

  async function handleAddTask(task: string) {
    await fakeSave();
    setTasks(prev => [...prev, task]);
  }

  return (
    <>
      <label>Visit note <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>Saves: {saveCount}</p>
      <p>Saved note: {savedNote}</p>

      <label>Message <input value={message} onChange={e => setMessage(e.target.value)} /></label>
      <button type="button" onClick={() => setSentMessage(message)}>Send</button>
      <p>Last message sent: {sentMessage}</p>

      <button type="button" onClick={() => handleAddTask('Book transport')}>Add transport task</button>
      <button type="button" onClick={() => handleAddTask('Call family')}>Add family task</button>
      <ul>{tasks.map((task, index) => <li key={index}>{task}</li>)}</ul>
    </>
  );
}
