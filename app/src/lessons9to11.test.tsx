import { configure, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import L09 from './lessons/L09';
import L10 from './lessons/L10';
import L11 from './lessons/L11';
import { click, renderCount } from './practice/specHelpers';

// Use StrictMode, like main.tsx does, so the tests see what you see in the browser.
configure({ reactStrictMode: true });
const showBroken = (index = 0) => userEvent.click(screen.getAllByLabelText('Show broken version')[index]);

test('lesson 9: typing renders the budget again only when the state is too high', async () => {
  render(<L09 />);
  const extraRenders = async () => {
    const before = renderCount('Budget');
    await userEvent.type(screen.getByLabelText('Message'), 'abc');
    return renderCount('Budget') - before;
  };
  expect(await extraRenders()).toBe(0);
  await showBroken();
  expect(await extraRenders()).toBe(3);
});

test('lesson 9: only the broken rows lose the note, and their numbers go up', async () => {
  render(<L09 />);
  const rowNumber = () => parseInt(screen.getByText(/Ann Lee/).textContent!);
  const typeNoteThenSearch = async () => {
    const before = rowNumber();
    await userEvent.type(screen.getByLabelText('Note for Ann Lee'), 'hello');
    await userEvent.type(screen.getByLabelText('Search'), 'a');
    const note = screen.getByLabelText<HTMLInputElement>('Note for Ann Lee').value;
    return { note, numberWentUp: rowNumber() > before };
  };
  expect(await typeNoteThenSearch()).toEqual({ note: 'hello', numberWentUp: false });
  await showBroken(1);
  expect(await typeNoteThenSearch()).toEqual({ note: '', numberWentUp: true });
});

test('lesson 10: only the working version stays up to date', async () => {
  render(<L10 />);
  const changeEverything = async () => {
    await click('Ann Lee');
    await click('Change status');
    await click('Add Chen Wei');
  };
  await changeEverything();
  expect(screen.getByText(/Ann Lee is inactive/)).toBeInTheDocument();
  expect(screen.getByText('3 participants, 0 active')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Chen Wei' })).toBeInTheDocument();

  await showBroken();
  await changeEverything();
  expect(screen.getByText(/Ann Lee is active/)).toBeInTheDocument();
  expect(screen.getByText('3 participants, 1 active')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Chen Wei' })).not.toBeInTheDocument();
});

test('lesson 11: only the working field has its own label, type and error', async () => {
  render(<L11 />);
  await userEvent.click(screen.getByText('Email'));
  expect(document.activeElement).toHaveValue('ann');
  expect(document.activeElement).toHaveAttribute('type', 'email');
  expect(document.activeElement).toHaveAccessibleDescription('Enter a full email address');

  await showBroken();
  await userEvent.click(screen.getByText('Email'));
  expect(document.activeElement).toHaveValue('Ann Lee');
  expect(screen.getByDisplayValue('ann')).not.toHaveAttribute('type');
  expect(screen.getByDisplayValue('ann')).not.toHaveAccessibleDescription();
});

test('lesson 11: a click renders the report again only when the panel creates it', async () => {
  render(<L11 />);
  const extraRenders = async () => {
    const before = renderCount('Report');
    await click('Large text');
    await click('Large text');
    return renderCount('Report') - before;
  };
  expect(await extraRenders()).toBe(0);
  await showBroken(1);
  expect(await extraRenders()).toBe(2);
});
