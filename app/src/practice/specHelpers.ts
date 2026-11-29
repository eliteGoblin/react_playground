// Helpers shared by the specs files.
import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentType } from 'react';

// Most checks only need the component. P21's checks also use the tests that its file exports.
export type Check = [
  name: string,
  run: (Component: ComponentType, module: Record<string, unknown>) => Promise<void> | void,
];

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

// WCAG contrast between two colours, such as contrast('rgb(0, 0, 0)', 'rgb(255, 255, 255)'). Text needs 4.5.
function luminance(color: string) {
  const [r, g, b] = color.match(/\d+/g)!.map(value => {
    const part = Number(value) / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(colorA: string, colorB: string) {
  const [darker, lighter] = [luminance(colorA), luminance(colorB)].sort((a, b) => a - b);
  return (lighter + 0.05) / (darker + 0.05);
}
