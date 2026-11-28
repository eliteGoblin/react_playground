import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import L05 from './lessons/L05';
import L06 from './lessons/L06';
import L07 from './lessons/L07';
import L08 from './lessons/L08';

// Each test checks that the working version works, or that the broken one fails the way the lesson says.
const showBroken = (index = 0) => userEvent.click(screen.getAllByLabelText('Show broken version')[index]);

beforeEach(() => {
  // The broken versions log React warnings on purpose.
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
});

test('lesson 5: Delete removes only the clicked row', async () => {
  render(<L05 />);
  await userEvent.click(screen.getByRole('button', { name: 'Delete Bob Nguyen' }));
  expect(screen.queryByText(/Bob Nguyen/)).not.toBeInTheDocument();
  expect(screen.getByText('Rows left: 2')).toBeInTheDocument();
});

test('lesson 5 broken: the rows delete themselves without a click', async () => {
  render(<L05 />);
  await showBroken();
  expect(screen.getByText('Rows left: 0')).toBeInTheDocument();
  expect(screen.queryByText(/Crashed/)).not.toBeInTheDocument();
});

test('lesson 5: submit shows the search', async () => {
  render(<L05 />);
  await userEvent.type(screen.getByLabelText('Search'), 'Ann{Enter}');
  expect(screen.getByText('You searched: Ann')).toBeInTheDocument();
});

test('lesson 5: only the working form prevents the page load', async () => {
  render(<L05 />);
  const submit = () => {
    const form = screen.getByLabelText('Search').closest('form')!;
    const event = createEvent.submit(form);
    fireEvent(form, event);
    return event.defaultPrevented;
  };
  expect(submit()).toBe(true);
  await showBroken(1);
  expect(submit()).toBe(false);
});

test('lesson 6: the note stays with its person', async () => {
  render(<L06 />);
  await userEvent.type(screen.getByLabelText('Note for Ann Lee'), 'hello');
  await userEvent.click(screen.getByRole('button', { name: 'Add to top' }));
  expect(screen.getByLabelText('Note for Ann Lee')).toHaveValue('hello');
});

test('lesson 6 broken: an index key moves the note, a random key loses it', async () => {
  render(<L06 />);
  await showBroken();
  const [indexNote, randomNote] = screen.getAllByLabelText('Note for Ann Lee');
  await userEvent.type(indexNote, 'hello');
  await userEvent.type(randomNote, 'hello');
  await userEvent.click(screen.getByRole('button', { name: 'Add to top' }));
  const values = (label: string) => screen.getAllByLabelText<HTMLInputElement>(label).map(i => i.value);
  expect(values('Note for New person 4')).toEqual(['hello', '']);
  expect(values('Note for Ann Lee')).toEqual(['', '']);
});

test('lesson 6: only the version with a key resets the note', async () => {
  render(<L06 />);
  const noteAfterSwitch = async () => {
    await userEvent.type(screen.getByLabelText(/Private note for Ann Lee/), 'secret');
    await userEvent.click(screen.getByRole('button', { name: 'Bob Nguyen' }));
    return screen.getByLabelText<HTMLInputElement>(/Private note for Bob Nguyen/).value;
  };
  expect(await noteAfterSwitch()).toBe('');
  await showBroken(1);
  expect(await noteAfterSwitch()).toBe('secret');
});

test('lesson 7: each status has its own screen', async () => {
  render(<L07 />);
  expect(screen.getByRole('status')).toHaveTextContent('Loading');
  await userEvent.click(screen.getByRole('button', { name: 'error' }));
  expect(screen.getByRole('alert')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'empty' }));
  expect(screen.getByText('No bookings yet.')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'success' }));
  expect(screen.getByText('2 bookings')).toBeInTheDocument();
});

test('lesson 7 broken: loading, error and empty all show 0', async () => {
  render(<L07 />);
  await showBroken();
  for (const name of ['loading', 'error', 'empty']) {
    await userEvent.click(screen.getByRole('button', { name }));
    expect(screen.getByText('0')).toBeInTheDocument();
  }
});

test('lesson 8: needs a name, blocks a double submit, then saves and clears', async () => {
  render(<L08 />);
  await userEvent.click(screen.getByRole('button', { name: 'Book' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Name is required');

  const name = screen.getByLabelText(/Participant name/);
  expect(name).toHaveAccessibleDescription('Name is required');
  await userEvent.type(name, 'Ann');
  await userEvent.type(screen.getByLabelText('Notes'), 'ramp');
  await userEvent.click(screen.getByLabelText('Send me a reminder'));
  await userEvent.dblClick(screen.getByRole('button', { name: 'Book' }));
  expect(screen.getByRole('button', { name: 'Saving…' })).toBeDisabled();

  expect(await screen.findByText('Ann: Physio (ramp), reminder on', {}, { timeout: 2000 })).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
  expect(name).toHaveValue('');
});

test('lesson 8 broken: two fields ignore typing, and every click books', async () => {
  render(<L08 />);
  await showBroken();
  await userEvent.type(screen.getByPlaceholderText('Support worker'), 'Sam');
  expect(screen.getByPlaceholderText('Support worker')).toHaveValue('');
  await userEvent.type(screen.getByPlaceholderText('Notes'), 'ramp');
  expect(screen.getByPlaceholderText('Notes')).toHaveValue('');

  const warnings = () => vi.mocked(console.error).mock.calls.flat().join(' ');
  expect(warnings()).toMatch(/without an `onChange` handler/);
  await userEvent.type(screen.getByPlaceholderText('Name'), 'A');
  expect(warnings()).toMatch(/uncontrolled input to be controlled/);

  await userEvent.tripleClick(screen.getByRole('button', { name: 'Book' }));
  await vi.waitFor(() => expect(screen.getAllByRole('listitem')).toHaveLength(3), { timeout: 2000 });
});
