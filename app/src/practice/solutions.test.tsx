// Runs the same checks on the working versions, so we know the checks themselves are right.
import { describePractice } from './specs';

describePractice(import.meta.glob('./solutions/P*.tsx', { eager: true }));
