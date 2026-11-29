// Helpers shared by the specs files.
import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentType } from 'react';

export type Check = [name: string, run: (Component: ComponentType) => Promise<void> | void];

export const click = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }));

// Reads the number shown by <RenderCount name="..." />.
export const renderCount = (name: string) =>
  Number(screen.getByText(new RegExp(`^\\(${name} renders:`)).querySelector('span')!.textContent);

// Moves fake time forward and lets React update. Call vi.useFakeTimers() first.
export const advance = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
