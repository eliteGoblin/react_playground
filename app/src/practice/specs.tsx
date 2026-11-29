// SPOILERS: these are the checks for the practice files. Do your review before you read them.
// Tests can't check everything: types, naming and readability are checked in the review.
import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentType } from 'react';
import { click, type Check } from './specHelpers';
import { checks9to11 } from './specs9to11';
import { checks12to17 } from './specs12to17';
import { checks18to21 } from './specs18to21';

const reactWarnings = () => vi.mocked(console.error).mock.calls;
// React logs some warnings only once per test file, so each lesson's warnings check must run first.
const noWarnings: Check = ['shows no React warnings', Component => {
  render(<Component />);
  expect(reactWarnings()).toEqual([]);
}];

const checks: Record<string, Check[]> = {
  P01: [
    noWarnings,
    ['shows the participant card', C => {
      render(<C />);
      expect(screen.getByText('Ann Lee')).toBeInTheDocument();
    }],
    ['shows the plan year', C => {
      render(<C />);
      expect(screen.getByText(`Plan year: ${new Date().getFullYear()}`)).toBeInTheDocument();
    }],
    ['shows whether the participant is active', C => {
      render(<C />);
      expect(screen.getByText('Active: Yes')).toBeInTheDocument();
    }],
    ['has a title that screen readers can find', C => {
      render(<C />);
      expect(screen.getByRole('heading', { name: 'Participant portal' })).toBeInTheDocument();
    }],
  ],
  P02: [
    noWarnings,
    ['shows both participants with the right status', C => {
      render(<C />);
      expect(screen.getAllByRole('listitem').map(li => li.textContent)).toEqual([
        'ANN LEE: $52000 (Active)',
        'BOB NGUYEN: $31000 (Inactive)',
      ]);
    }],
    ['shows the list and the original names in the summary', C => {
      render(<C />);
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
      expect(screen.getByText('Letters go to: Ann Lee, Bob Nguyen')).toBeInTheDocument();
    }],
  ],
  P03: [
    ['adds 7 hours for a full day', async C => {
      render(<C />);
      await click('Add full day');
      expect(screen.getByText('Hours: 7')).toBeInTheDocument();
    }],
    ['shows the cost for the current hours', async C => {
      render(<C />);
      await click(/add 1 hour|^\+$/i);
      expect(screen.getByText('Total cost: $60')).toBeInTheDocument();
    }],
    ['counts each change', async C => {
      render(<C />);
      await click(/add 1 hour|^\+$/i);
      await click(/add 1 hour|^\+$/i);
      expect(screen.getByText('Changes made: 2')).toBeInTheDocument();
    }],
    ['does not go below 0 hours', async C => {
      render(<C />);
      await click(/remove 1 hour|^−$/i);
      expect(screen.getByText('Hours: 0')).toBeInTheDocument();
    }],
    ['gives every button a clear name', C => {
      render(<C />);
      for (const button of screen.getAllByRole('button')) expect(button).toHaveAccessibleName(/[a-z]/i);
    }],
  ],
  P04: [
    noWarnings,
    ['resets the bookings', async C => {
      render(<C />);
      await click('Toggle Physio');
      expect(screen.getByText(/Physio: booked/)).toBeInTheDocument();
      await click('Reset');
      expect(screen.getByText(/Physio: not booked/)).toBeInTheDocument();
    }],
    ['sorts the supports', async C => {
      render(<C />);
      await click('Sort A–Z');
      expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Cleaning');
    }],
    ['adds a support', async C => {
      render(<C />);
      await click('Add transport');
      expect(screen.getByText(/Transport/)).toBeInTheDocument();
    }],
    ['keeps the email when the phone changes', async C => {
      render(<C />);
      await click('Change phone');
      expect(screen.getByText('Ann Lee: 0499 999 999, ann@example.com')).toBeInTheDocument();
    }],
  ],
  P05: [
    noWarnings,
    ['deletes only the chosen participant', async C => {
      render(<C />);
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
      await userEvent.click(screen.getAllByRole('button', { name: /delete/i })[0]);
      expect(screen.getAllByRole('listitem')).toHaveLength(1);
      expect(screen.getByText(/Bob Nguyen/)).toBeInTheDocument();
    }],
    ['adds a participant without reloading the page', C => {
      render(<C />);
      const input = screen.getByLabelText('New participant');
      fireEvent.change(input, { target: { value: 'Chen Wei' } });
      const submit = createEvent.submit(input.closest('form')!);
      fireEvent(input.closest('form')!, submit);
      expect(submit.defaultPrevented).toBe(true);
      expect(screen.getByText(/Chen Wei/)).toBeInTheDocument();
    }],
    ['starts with the original list each time', C => {
      const first = render(<C />);
      const input = screen.getByLabelText('New participant');
      fireEvent.change(input, { target: { value: 'Dana Smith' } });
      fireEvent.submit(input.closest('form')!);
      first.unmount();
      render(<C />);
      expect(screen.queryByText(/Dana Smith/)).not.toBeInTheDocument();
    }],
    ['has a Clear button that works with a keyboard', async C => {
      render(<C />);
      const input = screen.getByLabelText('New participant');
      await userEvent.type(input, 'Chen');
      screen.getByRole('button', { name: 'Clear' }).focus();
      await userEvent.keyboard('{Enter}');
      expect(input).toHaveValue('');
    }],
    ['names the person on each delete button', C => {
      render(<C />);
      expect(screen.getByRole('button', { name: /delete ann lee/i })).toBeInTheDocument();
    }],
  ],
  P06: [
    ['keeps each visit note with its person', async C => {
      render(<C />);
      const noteFor = (name: string) =>
        screen.getByRole('button', { name: `Select ${name}` }).closest('li')!.querySelector('input')!;
      await userEvent.type(noteFor('Ann Lee'), 'call Monday');
      await click('Add to top');
      expect(noteFor('Ann Lee')).toHaveValue('call Monday');
    }],
    ['keeps the goals ticked when the list changes', async C => {
      render(<C />);
      await userEvent.click(screen.getByLabelText('Join a club'));
      await click('Add to top');
      expect(screen.getByLabelText('Join a club')).toBeChecked();
    }],
    ['never shows a private note to another person', async C => {
      render(<C />);
      await userEvent.type(screen.getByLabelText(/Private note for Ann Lee/), 'secret');
      await click('Select Bob Nguyen');
      expect(screen.getByLabelText(/Private note for Bob Nguyen/)).toHaveValue('');
    }],
    ['removes only one person, even after adding someone', async C => {
      render(<C />);
      await click('Remove Ann Lee');
      await click('Add to top');
      await click('Remove Bob Nguyen');
      expect(screen.getAllByRole('button', { name: /^Remove/ })).toHaveLength(1);
    }],
    ['gives each visit note a label', C => {
      render(<C />);
      expect(screen.getByRole('textbox', { name: /^(?!private).*ann lee/i })).toBeInTheDocument();
    }],
  ],
  P07: [
    ['shows loading, and nothing else', C => {
      render(<C />);
      expect(screen.getByText(/^Loading/)).toBeInTheDocument();
      expect(screen.queryByText('No bookings yet.')).not.toBeInTheDocument();
    }],
    ['announces the error', async C => {
      render(<C />);
      await click('error');
      expect(screen.getByRole('alert')).toHaveTextContent(/could not load bookings/i);
    }],
    ['shows only the empty message when there are no bookings', async C => {
      render(<C />);
      await click('empty');
      expect(screen.getByText('No bookings yet.')).toBeInTheDocument();
      expect(screen.queryByText(/^0/)).not.toBeInTheDocument();
    }],
    ['shows the bookings', async C => {
      render(<C />);
      await click('success');
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    }],
    ['starts with an empty box when you switch search', async C => {
      render(<C />);
      await userEvent.type(screen.getByLabelText('Participant name'), 'Ann');
      await click('Switch search');
      expect(screen.getByLabelText('NDIS number')).toHaveValue('');
    }],
  ],
  P08: [
    ['shows no React warnings while you type', async C => {
      render(<C />);
      await userEvent.type(screen.getByRole('textbox', { name: /email/i }), 'a');
      expect(reactWarnings()).toEqual([]);
    }],
    ['lets you type a full name', async C => {
      render(<C />);
      await userEvent.click(screen.getByLabelText('Name'));
      await userEvent.keyboard('Ann');
      expect(screen.getByLabelText('Name')).toHaveValue('Ann');
    }],
    ['saves the SMS choice correctly', async C => {
      render(<C />);
      fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ann' } });
      await userEvent.click(screen.getByLabelText('Send SMS reminders'));
      await userEvent.click(screen.getByLabelText('Send SMS reminders'));
      await click('Save');
      expect(await screen.findByText(/SMS: no/)).toBeInTheDocument();
    }],
    ['saves once when you double-click', async C => {
      render(<C />);
      fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ann' } });
      await userEvent.dblClick(screen.getByRole('button', { name: 'Save' }));
      await screen.findAllByRole('listitem');
      await new Promise(resolve => setTimeout(resolve, 200)); // time for a second save to appear
      expect(screen.getAllByRole('listitem')).toHaveLength(1);
    }],
    ['needs a name', async C => {
      render(<C />);
      await click('Save');
      expect(await screen.findByRole('alert')).toHaveTextContent(/name/i);
    }],
    ['keeps personal details out of the console', async C => {
      render(<C />);
      fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ann' } });
      await click('Save');
      expect(console.log).not.toHaveBeenCalled();
    }],
    ['gives the email box a label', C => {
      render(<C />);
      expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
    }],
  ],
  ...checks9to11,
  ...checks12to17,
  ...checks18to21,
};

export function describePractice(modules: Record<string, unknown>) {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  for (const [id, lessonChecks] of Object.entries(checks)) {
    const path = Object.keys(modules).find(p => p.endsWith(`/${id}.tsx`));
    if (!path) throw new Error(`${id}.tsx not found`);
    const module = modules[path] as Record<string, unknown> & { default: ComponentType };
    describe(id, () => {
      test.each(lessonChecks)('%s', async (_name, run) => {
        await run(module.default, module);
      });
    });
  }
}
