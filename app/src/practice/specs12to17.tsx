// SPOILERS: these are the checks for practice 12 to 17. Do your review before you read them.
import { fireEvent, render, screen, within } from '@testing-library/react';
import { advance, type Check } from './specHelpers';

// Most of these checks use fake timers. userEvent waits for real timers, so they use fireEvent instead.
const clickButton = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const change = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const listItems = () => screen.queryAllByRole('listitem').map(li => li.textContent);

const session = (name: string) => within(screen.getByRole('region', { name }));
const clickIn = (name: string, button: string) =>
  fireEvent.click(session(name).getByRole('button', { name: button }));

// The fake participants API calls Math.random once when a request starts (for its delay), then again when
// it answers (below 0.1 means it fails). A higher number means a longer delay.
const setRandom = (value: number) => vi.spyOn(Math, 'random').mockReturnValue(value);

export const checks12to17: Record<string, Check[]> = {
  P12: [
    ['counts every second', async C => {
      vi.useFakeTimers();
      render(<C />);
      await advance(3000);
      expect(screen.getByText('Seconds: 3')).toBeInTheDocument();
    }],
    ['leaves no timer running when you hide it', async C => {
      vi.useFakeTimers();
      const before = vi.getTimerCount();
      render(<C />);
      await advance(1000);
      clickButton('Hide timer');
      expect(vi.getTimerCount()).toBe(before);
    }],
    ['stops listening to the connection when you hide the timer', C => {
      const added = vi.spyOn(window, 'addEventListener');
      const removed = vi.spyOn(window, 'removeEventListener');
      render(<C />);
      clickButton('Hide timer');
      const listeners = added.mock.calls.filter(([type]) => type === 'online' || type === 'offline');
      expect(listeners.length).toBeGreaterThan(0);
      for (const [type, listener] of listeners) {
        expect(removed.mock.calls.some(call => call[0] === type && call[1] === listener)).toBe(true);
      }
    }],
    ['shows the right cost for the hours and the day', C => {
      render(<C />);
      expect(screen.getByText('Planned cost: $65')).toBeInTheDocument();
      fireEvent.click(screen.getByLabelText('Weekend'));
      expect(screen.getByText('Planned cost: $90')).toBeInTheDocument();
      clickButton('Add 1 hour');
      expect(screen.getByText('Planned cost: $180')).toBeInTheDocument();
    }],
    ['does not interrupt screen reader users', C => {
      render(<C />);
      const liveArea = '[role="status"], [role="alert"], [aria-live="polite"], [aria-live="assertive"]';
      expect(screen.getByText(/^Seconds:/).closest(liveArea)).toBeNull();
    }],
  ],
  P13: [
    ['shows the results for your latest search', async C => {
      vi.useFakeTimers();
      render(<C />);
      await advance(3000);
      change('Find a provider', 'c');
      change('Find a provider', 'care');
      await advance(3000);
      expect(listItems()).toEqual(['Care & Co', 'Care Connect']);
    }],
    ['tells you when the server has a problem', async C => {
      vi.useFakeTimers();
      render(<C />);
      change('Find a provider', 'error');
      await advance(3000);
      expect(screen.getByRole('alert')).toHaveTextContent(/could not load providers/i);
    }],
    ['tells you when there is no connection', async C => {
      vi.useFakeTimers();
      render(<C />);
      change('Find a provider', 'offline');
      await advance(3000);
      expect(screen.getByRole('alert')).toHaveTextContent(/could not load providers/i);
    }],
    ['finds a provider by its full name', async C => {
      vi.useFakeTimers();
      render(<C />);
      change('Find a provider', 'care & co');
      await advance(3000);
      expect(listItems()).toEqual(['Care & Co']);
    }],
    ['tells you when there are no results', async C => {
      vi.useFakeTimers();
      render(<C />);
      change('Find a provider', 'zzz');
      await advance(3000);
      expect(screen.getByText(/no providers found/i)).toBeInTheDocument();
    }],
    ['tells screen reader users that the list is loading', C => {
      vi.useFakeTimers();
      render(<C />);
      expect(screen.getByRole('status')).toHaveTextContent(/loading/i);
    }],
  ],
  P14: [
    ['saves what you typed', async C => {
      vi.useFakeTimers();
      render(<C />);
      change('Visit note', 'needs a ramp');
      await advance(2500);
      expect(screen.getByText('Saved note: needs a ramp')).toBeInTheDocument();
    }],
    ['counts every save', async C => {
      vi.useFakeTimers();
      render(<C />);
      await advance(6000);
      expect(screen.getByText('Saves: 3')).toBeInTheDocument();
    }],
    ['sends the message you typed', C => {
      render(<C />);
      change('Message', 'Running late');
      clickButton('Send');
      expect(screen.getByText('Last message sent: Running late')).toBeInTheDocument();
    }],
    ['keeps both tasks when you add them quickly', async C => {
      vi.useFakeTimers();
      render(<C />);
      clickButton('Add transport task');
      await advance(500);
      clickButton('Add family task');
      await advance(2000);
      expect(listItems()).toEqual(['Book transport', 'Call family']);
    }],
    ['keeps visit notes private on a shared computer', async C => {
      localStorage.clear();
      sessionStorage.clear();
      vi.useFakeTimers();
      render(<C />);
      change('Visit note', 'needs a ramp');
      await advance(2500);
      expect(JSON.stringify([{ ...localStorage }, { ...sessionStorage }])).not.toContain('needs a ramp');
    }],
  ],
  P15: [
    ['stops counting when you click Stop', async C => {
      vi.useFakeTimers();
      render(<C />);
      clickIn('Ann Lee', 'Start');
      await advance(2000);
      clickIn('Ann Lee', 'Stop');
      await advance(3000);
      expect(session('Ann Lee').getByText('Seconds: 2')).toBeInTheDocument();
    }],
    ['counts once a second, even if you click Start twice', async C => {
      vi.useFakeTimers();
      render(<C />);
      clickIn('Ann Lee', 'Start');
      clickIn('Ann Lee', 'Start');
      await advance(3000);
      expect(session('Ann Lee').getByText('Seconds: 3')).toBeInTheDocument();
    }],
    ['leaves no timer running when you close the sessions', async C => {
      vi.useFakeTimers();
      const before = vi.getTimerCount();
      render(<C />);
      clickIn('Ann Lee', 'Start');
      await advance(1000);
      clickButton('Close sessions');
      expect(vi.getTimerCount()).toBe(before);
    }],
    ['shows each break straight away', C => {
      render(<C />);
      clickIn('Ann Lee', 'Add break');
      expect(session('Ann Lee').getByText('Breaks: 1')).toBeInTheDocument();
    }],
    ["moves to the right person's note", C => {
      render(<C />);
      clickIn('Bob Nguyen', 'Write note');
      expect(screen.getByLabelText('Note for Bob Nguyen')).toHaveFocus();
    }],
  ],
  P16: [
    ['sends one request after you stop typing', async C => {
      localStorage.clear();
      vi.useFakeTimers();
      const random = setRandom(0.5);
      render(<C />);
      await advance(2000);
      const before = random.mock.calls.length;
      for (const text of ['a', 'an', 'ann']) {
        change('Search by name', text);
        await advance(100);
      }
      // Stop before any answer arrives, so each call to Math.random is one new request.
      await advance(400);
      expect(random.mock.calls.length - before).toBe(1);
    }],
    ['sends no more requests once the results are here', async C => {
      localStorage.clear();
      vi.useFakeTimers();
      const random = setRandom(0.5);
      render(<C />);
      await advance(10_000);
      expect(listItems()).toHaveLength(7);
      expect(random.mock.calls.length).toBe(2); // 1 request and 1 answer
    }],
    ['shows the results for your latest search', async C => {
      localStorage.clear();
      vi.useFakeTimers();
      setRandom(0.5);
      render(<C />);
      await advance(2000);
      setRandom(0.9);
      change('Search by name', 'a');
      await advance(400);
      setRandom(0.2);
      change('Search by name', 'ann');
      await advance(3000);
      expect(listItems()).toEqual(['Ann Lee', 'Annabel Cho']);
    }],
    ['still opens when the saved text size is damaged', C => {
      localStorage.setItem('p16-text-size', 'big{');
      vi.useFakeTimers();
      render(<C />);
      expect(screen.getByLabelText('Search by name')).toBeInTheDocument();
      localStorage.clear();
    }],
    ['shows only active participants when you ask for them', async C => {
      localStorage.clear();
      vi.useFakeTimers();
      setRandom(0.5);
      render(<C />);
      fireEvent.click(screen.getByLabelText('Active only'));
      await advance(2000);
      expect(listItems()).toEqual(['Ann Lee', 'Bob Nguyen', 'Dana Smith', 'Fatima Khan', 'Annabel Cho']);
    }],
  ],
  P17: [
    ['lets you log in', C => {
      render(<C />);
      clickButton('Log in');
      expect(screen.getByRole('heading', { name: 'Ann Lee' })).toBeInTheDocument();
    }],
    ['lets you change the tab, and updates the page title', C => {
      document.title = '';
      render(<C />);
      clickButton('Log in');
      clickButton('Goals');
      expect(screen.queryByText('Your plan ends in June.')).not.toBeInTheDocument();
      expect(document.title).toBe('Your goals');
      clickButton('Plan');
      expect(screen.getByText('Your plan ends in June.')).toBeInTheDocument();
    }],
    ['keeps your ticks when you add a goal', C => {
      render(<C />);
      clickButton('Log in');
      fireEvent.click(screen.getByLabelText('Join a club'));
      clickButton('Add a goal');
      expect(screen.getByLabelText('Join a club')).toBeChecked();
      expect(screen.getByLabelText('Goal 3')).not.toBeChecked();
    }],
    ['shows whether you are online', C => {
      render(<C />);
      clickButton('Check connection');
      expect(screen.getByText('You are online.')).toBeInTheDocument();
    }],
    ['tells screen reader users about the connection', C => {
      render(<C />);
      expect(screen.getByRole('status')).toBeEmptyDOMElement();
      clickButton('Check connection');
      expect(screen.getByRole('status')).toHaveTextContent('You are online.');
    }],
  ],
};
