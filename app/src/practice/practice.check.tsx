// Checks your practice code. Run one lesson with: npm run check P02
import { describePractice } from './specs';

describePractice(import.meta.glob('./P*.tsx', { eager: true }));
