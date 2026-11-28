import { render, screen } from '@testing-library/react';
import L01 from './lessons/L01';

test('lesson 1 renders', () => {
  render(<L01 />);
  expect(screen.getByText(/lesson 1/i)).toBeInTheDocument();
});
