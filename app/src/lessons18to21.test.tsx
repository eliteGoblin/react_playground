import { cleanup, configure, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import L18 from './lessons/L18';
import L19 from './lessons/L19';
import L20 from './lessons/L20';
import L21, { GoalForm, strongResults, strongTest, weakResults, weakTest } from './lessons/L21';
import { click, contrast, renderCount } from './practice/specHelpers';

// Use StrictMode, like main.tsx does, so the tests see what you see in the browser.
configure({ reactStrictMode: true });
const showBroken = (index = 0) => userEvent.click(screen.getAllByLabelText('Show broken version')[index]);

afterEach(() => {
  vi.restoreAllMocks();
});

test('lesson 18: Help renders the greeting again only when the context value is new each time', async () => {
  render(<L18 />);
  const extraRenders = async () => {
    const before = renderCount('Greeting');
    await click('Help');
    await click('Help');
    return renderCount('Greeting') - before;
  };
  expect(await extraRenders()).toBe(0);
  await click('Switch to Bob');
  expect(screen.getByText(/Hello, Bob Nguyen/)).toBeInTheDocument();
  await showBroken();
  expect(await extraRenders()).toBe(2);
});

test('lesson 18: the text grows in both versions, but only the broken one renders the card again', async () => {
  render(<L18 />);
  const extraRenders = async () => {
    const before = renderCount('Card');
    await click('Bigger text');
    expect(screen.getByText('Your plan ends in June.')).toHaveStyle({ fontSize: '18px' });
    return renderCount('Card') - before;
  };
  expect(await extraRenders()).toBe(0);
  await showBroken(1);
  expect(await extraRenders()).toBe(1);
});

test('lesson 19: typing a note renders the rows again only when their props are new', async () => {
  render(<L19 />);
  const names = ['Ann Lee', 'Bob Nguyen', 'Chen Wei'];
  const extraRenders = async () => {
    const before = names.map(renderCount);
    await userEvent.type(screen.getByLabelText('Note'), 'abc');
    return names.map((name, index) => renderCount(name) - before[index]);
  };
  expect(await extraRenders()).toEqual([0, 0, 0]);
  await showBroken();
  expect(await extraRenders()).toEqual([3, 3, 3]);
});

test('lesson 19: only the broken version sorts again for a note, and ignores the filter', async () => {
  const compare = vi.spyOn(String.prototype, 'localeCompare');
  render(<L19 />);
  const visibleNames = () => {
    const list = screen.getByLabelText('Filter').closest('section')!.querySelectorAll('li');
    return [...list].map(li => li.textContent);
  };
  const typeNoteThenFilter = () => {
    compare.mockClear();
    fireEvent.change(screen.getByLabelText('Plan note'), { target: { value: 'a' } });
    const sortsAgain = compare.mock.calls.length > 0;
    fireEvent.change(screen.getByLabelText('Filter'), { target: { value: 'ann' } });
    return { sortsAgain, visible: visibleNames() };
  };
  expect(typeNoteThenFilter()).toEqual({ sortsAgain: false, visible: ['Ann Lee'] });
  await showBroken(1);
  expect(typeNoteThenFilter()).toEqual({ sortsAgain: true, visible: ['Ann Lee', 'Bob Nguyen', 'Chen Wei'] });
});

test('lesson 20: the working form works with a keyboard and explains its error', async () => {
  render(<L20 />);
  expect(screen.getByRole('heading', { name: 'Check your number' })).toBeInTheDocument();
  const input = screen.getByRole('textbox', { name: 'NDIS number' });
  await userEvent.type(input, '123{Enter}');
  expect(screen.getByRole('alert')).toHaveTextContent('must have 9 digits');
  expect(input).toHaveAccessibleDescription(/must have 9 digits/);

  await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(input).toHaveFocus();

  await userEvent.type(input, '456789{Enter}');
  expect(screen.getByText('Number saved.')).toHaveAttribute('role', 'status');
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(contrast('rgb(89, 89, 89)', 'rgb(255, 255, 255)')).toBeGreaterThanOrEqual(4.5);
});

test('lesson 20 broken: no keyboard submit, label, heading, outline, contrast or announcements', async () => {
  render(<L20 />);
  await showBroken();
  expect(screen.queryByRole('heading', { name: 'Check your number' })).not.toBeInTheDocument();
  const input = screen.getByPlaceholderText('NDIS number');
  expect(input).not.toHaveAttribute('aria-label');
  expect(input.closest('label')).toBeNull();
  expect(input.style.outline).toContain('none');

  const hint = screen.getByText("It's on your NDIS letters.");
  expect(contrast(hint.style.color, hint.style.backgroundColor)).toBeCloseTo(2.3, 1);

  await userEvent.type(input, '123{Enter}');
  expect(screen.queryByText('Invalid')).not.toBeInTheDocument(); // Enter did nothing
  await userEvent.tab();
  expect(screen.getByText('Save')).not.toHaveFocus();

  await userEvent.click(screen.getByText('Save'));
  expect(screen.getByText('Invalid')).not.toHaveAttribute('role');
  expect(input).not.toHaveAccessibleDescription();
  await userEvent.type(input, '456789');
  await userEvent.click(screen.getByText('Save'));
  expect(screen.getByText('Number saved.').closest('[role="status"]')).toBeNull();
});

test('lesson 20: only the working list names its buttons and keeps the focus', async () => {
  render(<L20 />);
  screen.getByRole('button', { name: 'Remove Sam Hill' }).focus();
  await userEvent.keyboard('{Enter}');
  expect(screen.getByRole('heading', { name: 'Support workers' })).toHaveFocus();
  expect(screen.getByText('Sam Hill was removed.')).toHaveAttribute('role', 'status');

  await showBroken(1);
  screen.getAllByRole('button', { name: '✕' })[0].focus();
  await userEvent.keyboard('{Enter}');
  expect(screen.queryByText(/Sam Hill/)).not.toBeInTheDocument();
  expect(document.body).toHaveFocus();
});

test('lesson 21: the strong and weak tests give the results the lesson shows', async () => {
  const resultOf = async (runTest: typeof strongTest, form: React.ReactElement) => {
    try {
      await runTest(form);
      return 'passes';
    } catch {
      return 'fails';
    } finally {
      cleanup();
    }
  };
  const allResults = async (runTest: typeof strongTest) => ({
    working: await resultOf(runTest, <GoalForm />),
    renamed: await resultOf(runTest, <GoalForm buttonClass="primary-btn" />),
    buggy: await resultOf(runTest, <GoalForm hasBug />),
  });
  expect(await allResults(strongTest)).toEqual(strongResults);
  expect(await allResults(weakTest)).toEqual(weakResults);
});

test('lesson 21: the page shows the results for both tests', async () => {
  render(<L21 />);
  expect(screen.getByText(/^Form that accepts an empty goal/)).toHaveTextContent('the test fails');
  await showBroken();
  expect(screen.getByText(/^Form that accepts an empty goal/)).toHaveTextContent('the test passes');
});
