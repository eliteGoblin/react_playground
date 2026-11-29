import { configure, fireEvent, render, screen } from '@testing-library/react';
import L12 from './lessons/L12';
import L13 from './lessons/L13';
import L14 from './lessons/L14';
import L15 from './lessons/L15';
import L16 from './lessons/L16';
import L17 from './lessons/L17';
import { advance, renderCount } from './practice/specHelpers';

// Use StrictMode, like main.tsx does, so the tests see what you see in the browser.
configure({ reactStrictMode: true });
// userEvent waits for real timers, so these tests use fireEvent with fake timers.
const showBroken = (index = 0) => fireEvent.click(screen.getAllByLabelText('Show broken version')[index]);
const clickButton = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const change = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const listItems = () => screen.queryAllByRole('listitem').map(li => li.textContent);

beforeEach(() => {
  vi.useFakeTimers();
  // The broken versions log React errors on purpose.
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

test('lesson 12: the clock runs once a second and stops when hidden', async () => {
  render(<L12 />);
  await advance(3000);
  expect(screen.getByText('Clock: 3')).toBeInTheDocument();
  clickButton('Hide clock');
  await advance(3000);
  expect(screen.getByText('Interval ran: 3 times')).toBeInTheDocument();
});

test('lesson 12 broken: the clock stops at 1, and 2 intervals keep running when it is hidden', async () => {
  render(<L12 />);
  showBroken();
  await advance(3000);
  expect(screen.getByText('Clock: 1')).toBeInTheDocument();
  clickButton('Hide clock');
  await advance(3000);
  expect(screen.getByText('Interval ran: 12 times')).toBeInTheDocument();
});

test('lesson 12: only the working cost, title and render count are right', () => {
  render(<L12 />);
  const addHourAndWeekend = () => {
    const before = renderCount('Cost');
    clickButton('Add 1 hour');
    const extraRenders = renderCount('Cost') - before;
    fireEvent.click(screen.getByLabelText('Weekend'));
    return { extraRenders, title: document.title, cost: screen.getByText(/^Cost:/).textContent!.split(' (')[0].trim() };
  };
  expect(addHourAndWeekend()).toEqual({ extraRenders: 1, title: 'Hours: 2', cost: 'Cost: $180' });
  showBroken(1);
  expect(addHourAndWeekend()).toEqual({ extraRenders: 2, title: 'Hours: 1', cost: 'Cost: $130' });
});

test('lesson 13: only the working search ignores an old answer', async () => {
  // The fake API uses Math.random for its delay and to decide whether to fail (below 0.1).
  const random = vi.spyOn(Math, 'random');
  const typeAThenAnn = async () => {
    random.mockReturnValue(0.5);
    await advance(2000);
    random.mockReturnValue(0.9); // slow
    change('Search by name', 'a');
    random.mockReturnValue(0.2); // fast
    change('Search by name', 'ann');
    await advance(2000);
    return listItems();
  };
  render(<L13 />);
  expect(await typeAThenAnn()).toEqual(['Ann Lee', 'Annabel Cho']);
  showBroken();
  expect(await typeAThenAnn()).toContain('Dana Smith');
});

test('lesson 13: only the working search shows an error', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0.05); // every request fails
  render(<L13 />);
  await advance(2000);
  expect(screen.getByRole('alert')).toHaveTextContent('Could not load participants');
  showBroken();
  await advance(2000);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.getByText('Loading…')).toBeInTheDocument();
});

test('lesson 13: only the working version encodes the query and checks res.ok', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0.05); // 13a shows no list items
  render(<L13 />);
  clickButton(/care & co/);
  await advance(2000);
  expect(listItems()).toEqual(['Care & Co']);
  clickButton('Get a server error');
  await advance(2000);
  expect(screen.getByText('Error: Could not load providers.')).toBeInTheDocument();

  showBroken(1);
  clickButton(/care & co/);
  await advance(2000);
  expect(listItems()).toEqual(['Care & Co', 'Care Connect']);
  clickButton('Get a server error');
  await advance(2000);
  expect(screen.getByText(/Crashed: .*map is not a function/)).toBeInTheDocument();
});

test('lesson 14: only the working autosave saves what you type', async () => {
  render(<L14 />);
  change('Visit note', 'ramp');
  await advance(5000);
  expect(screen.getByText('Saves: 2. Saved note: ramp')).toBeInTheDocument();
  showBroken();
  change('Visit note', 'ramp');
  await advance(5000);
  expect(screen.getByText('Saves: 1. Saved note: (empty)')).toBeInTheDocument();
});

test('lesson 14: only the working version keeps both tasks', async () => {
  render(<L14 />);
  const addBoth = async () => {
    clickButton(/Call Ann/);
    await advance(500);
    clickButton(/Email Bob/);
    await advance(2000);
    return listItems();
  };
  expect(await addBoth()).toEqual(['Call Ann', 'Email Bob']);
  showBroken(1);
  expect(await addBoth()).toEqual(['Email Bob']);
});

test('lesson 15: only the working timer stops', async () => {
  render(<L15 />);
  const startAndStop = async () => {
    clickButton('Start');
    await advance(2000);
    clickButton('Stop');
    await advance(3000);
    return screen.getByText(/^Seconds:/).textContent;
  };
  expect(await startAndStop()).toBe('Seconds: 2');
  showBroken();
  expect(await startAndStop()).toBe('Seconds: 5');
});

test('lesson 15: only the broken timer keeps its interval after it is removed', async () => {
  const timersLeft = async (isBroken: boolean) => {
    const before = vi.getTimerCount();
    const { unmount } = render(<L15 />);
    if (isBroken) showBroken();
    clickButton('Start');
    await advance(1000);
    unmount();
    return vi.getTimerCount() - before;
  };
  expect(await timersLeft(false)).toBe(0);
  expect(await timersLeft(true)).toBe(1);
});

test('lesson 15: only the working box gets focus and updates its count', () => {
  render(<L15 />);
  clickButton('Search Providers');
  expect(screen.getByLabelText('Providers')).toHaveFocus();
  expect(screen.getByText('Providers searches: 1')).toBeInTheDocument();
  showBroken(1);
  clickButton('Search Providers');
  expect(screen.getByLabelText('People')).toHaveFocus();
  expect(screen.getByText('Providers searches: 0')).toBeInTheDocument();
});

test('lesson 16: only the working debounce waits until you stop typing', async () => {
  render(<L16 />);
  const typeAnn = async () => {
    for (const text of ['A', 'An', 'Ann']) {
      change('Search by name', text);
      await advance(100);
    }
    await advance(1000);
    return screen.getByText(/^Searches sent:/).textContent;
  };
  expect(await typeAnn()).toBe('Searches sent: Ann');
  showBroken();
  expect(await typeAnn()).toBe('Searches sent: A, An, Ann');
});

test('lesson 16: only the working total changes with the button', () => {
  render(<L16 />);
  clickButton('Add 1 hour (now 0)');
  expect(screen.getByText('Total hours: 1')).toBeInTheDocument();
  showBroken(1);
  clickButton('Add 1 hour (now 0)');
  expect(screen.getByRole('button', { name: 'Add 1 hour (now 1)' })).toBeInTheDocument();
  expect(screen.getByText('Total hours: 0')).toBeInTheDocument();
});

test('lesson 17: only the broken profile crashes when you log in', () => {
  render(<L17 />);
  clickButton('Log in');
  expect(screen.getByRole('button', { name: "Ann Lee's plan" })).toBeInTheDocument();
  showBroken();
  clickButton('Log in');
  expect(screen.getByText(/Crashed: Rendered more hooks than during the previous render/)).toBeInTheDocument();
});

test('lesson 17: only the broken list crashes when you add a goal', () => {
  render(<L17 />);
  fireEvent.click(screen.getByLabelText('Join a club'));
  clickButton('Add a goal');
  expect(screen.getByLabelText('Join a club')).toBeChecked();
  expect(screen.getByLabelText('Goal 3')).not.toBeChecked();
  showBroken(1);
  fireEvent.click(screen.getByLabelText('Join a club'));
  clickButton('Add a goal');
  expect(screen.getByText(/Crashed: Rendered more hooks than during the previous render/)).toBeInTheDocument();
});
