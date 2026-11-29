// Practice 14: visit notes. Review it out loud first, then fix it to match the target.
import { useCallback, useEffect, useState } from 'react';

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

  useEffect(() => {
    const id = setInterval(() => {
      setSavedNote(note);
      setSaveCount(saveCount + 1);
    }, AUTOSAVE_MS);
    return () => clearInterval(id);
  }, []);

  function handleNoteChange(e: React.ChangeEvent<HTMLInputElement>) {
    setNote(e.target.value);
    localStorage.setItem('visit-note', e.target.value);
  }

  const handleSend = useCallback(() => {
    setSentMessage(message);
  }, []);

  async function handleAddTask(task: string) {
    await fakeSave();
    setTasks([...tasks, task]);
  }

  return (
    <>
      <label>Visit note <input value={note} onChange={handleNoteChange} /></label>
      <p>Saves: {saveCount}</p>
      <p>Saved note: {savedNote}</p>

      <label>Message <input value={message} onChange={e => setMessage(e.target.value)} /></label>
      <button type="button" onClick={handleSend}>Send</button>
      <p>Last message sent: {sentMessage}</p>

      <button type="button" onClick={() => handleAddTask('Book transport')}>Add transport task</button>
      <button type="button" onClick={() => handleAddTask('Call family')}>Add family task</button>
      <ul>{tasks.map((task, index) => <li key={index}>{task}</li>)}</ul>
    </>
  );
}
