# Shared lessons

- **Run a bug before you describe its symptom.** The lesson 5 drill answer claimed an infinite loop; a test showed that the rows delete themselves and rendering then stops. Check each "what happens" claim in a lesson or drill answer with a test first.
- **Git identity may not be set on a machine.** `git config user.email` was empty on the WSL machine. Commit with `git -c user.name=eliteGoblin -c user.email=<the no-reply address in CLAUDE.md>`, so no personal address is published.
- **A hook after an early return doesn't always crash.** In React 19.3.1, a component that called no hooks before its early return didn't crash when a later render called `useState` after it (tested both ways, with and without StrictMode). With one hook above the return, it crashed. Put a hook above the return in rules-of-hooks demos.
- **Move fake time forward in small steps.** One long `act(() => vi.advanceTimersByTimeAsync(ms))` combined separate debounce updates, so a broken debounce looked correct and a debounced request never started. Use `advance()` from `practice/specHelpers.ts`, which uses 100 ms steps.
- **Vite's dev server returns its HTML page with status 200 for missing files.** `curl localhost:PORT/nope.json` returned `200 text/html`, so it can't show a `res.ok` failure. Use `api/providers.ts`, which returns a real 500.
- **`userEvent.click(null)` silently does nothing.** A test that clicked a missing `querySelector` result still passed. `fireEvent.click(null)` throws. Use `getByRole` so a missing element fails the test.
- **Don't put test files in `app/src/lessons/`.** The app's `L*.tsx` glob bundles them too (a marker in `lessons/L08.test.tsx` appeared in the production build), and `test()` doesn't exist in the browser. Put tests directly in `app/src/`.
