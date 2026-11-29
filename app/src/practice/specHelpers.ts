// Helpers shared by the specs files.
import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentType } from 'react';

export type Check = [name: string, run: (Component: ComponentType) => Promise<void> | void];

export const click = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }));

// Reads the number shown by <RenderCount name="..." />.
export const renderCount = (name: string) =>
  Number(screen.getByText(new RegExp(`^\\(${name} renders:`)).querySelector('span')!.textContent);

// Moves fake time forward. Call vi.useFakeTimers() first.
// Inside one act(), React waits until the end to update and run effects. Small steps let a timer start an
// effect that starts another timer, as in the browser.
const STEP_MS = 100;
export async function advance(ms: number) {
  for (let left = ms; left > 0; left -= STEP_MS) {
    await act(async () => { await vi.advanceTimersByTimeAsync(Math.min(STEP_MS, left)); });
  }
}
