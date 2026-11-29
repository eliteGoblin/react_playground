# CLAUDE.md: context for Claude Code in this repo

## Who and why
- The user is preparing for a **Senior (EL1) React Developer interview at NDIA** (Australian Government, National Disability Insurance Agency).
- **Interview format:** about 45 min on MS Teams with a 2-person panel. They **share React code and the candidate reviews it out loud**: what's wrong, why it matters, how to fix it. Expect questions about the candidate's selection-criteria claims too (React/Next.js work, Vitest/Playwright, accessibility checks, AI-assisted dev with guardrails).
- The JD stresses React plus TypeScript, **accessibility (WCAG 2.2 AA)**, security, code reviews, testing, reusable components and design systems, and AI-assisted development while staying accountable for quality.
- **The user's background:** strong backend (Go, Node, TypeScript, Python, cloud). **New to hands-on React** (has only read part of *The Road to React*).

## How the user wants to learn
- **Hands-on, fast track.** Claude writes working and broken versions of each lesson. The user reads the code, runs it and flips the toggle. Concepts come second, through doing.
- **The user keeps the review drills.** Reading buggy code out loud and finding issues is the interview skill, so don't do it for them; quiz and score them instead.
- **Focus on React familiarity.** The user asked to drop the "AI chat UI" part of the prep.
- **Keep chat replies short, high-level and spoken in style.** No long plans, no tool tutorials (the user already knows tmux and similar tools).
- **Stay on task.** Don't explore unrelated folders or repos.
- The user chats in Claude Code; Claude makes the changes.

## Repo workflow
- **Commit and push after every milestone** (a lesson finished, a fix done) without being asked.
- The repo is **public**: commit with the GitHub no-reply email `4377212+eliteGoblin@users.noreply.github.com`. Never put personal details (email, phone, rates, recruiter names, meeting links) in committed files.
- Before finishing, run `npx tsc -b` and `npx vitest run` from `app/`.

## Layout
- `index.html`: the 21-lesson course. Each lesson has LEARN, BUILD, BREAK IT, REVIEW DRILL (answers hidden) and CHECK, followed by an interview-day **code review checklist**.
- `app/`: Vite, React 19, TypeScript, Vitest and React Testing Library. Run `npm run dev` (port 5173) and `npm test`.
- `app/src/App.tsx`: a lesson picker that auto-loads `lessons/L*.tsx` through `import.meta.glob`.
- `app/src/lessons/LXX.tsx`: one file per lesson.
- `app/src/shared/Compare.tsx`: a working/broken toggle, wrapped in `ErrorBoundary.tsx` so crashes show inline.
- `app/src/api/participants.ts`: a fake API with random 200–1500 ms delay and about 10% failures (race conditions and error states for lessons 13–16). `app/public/participants.json` is real JSON for `fetch()`.

## Progress (update this as lessons are done)
- [x] Course page with all 21 lessons and the checklist
- [x] Fast-track lessons **1–4** done (Components/JSX, Props, State, Immutable updates), using the Compare toggle
- [x] Fast-track lessons **5–8** built (Events, Lists/keys, Conditional rendering, Forms); tests in `app/src/lessons5to8.test.tsx`. review drills not scored yet
- [x] User worked through lesson **1** hands-on (props, conditional values before `return`); its review drill is still to do in the mixed review after lesson 4. User is now on lesson **2**
- [ ] Lessons 9–11 (re-renders, where state lives, splitting components): **next**
- [ ] Lessons 12–17 (hooks: useEffect, fetching, stale closures, useRef, custom hooks, rules of hooks)
- [ ] Lessons 18–21 (context, performance, accessibility, testing)
- [ ] Mock interviews: 45-min code review, scored against the checklist

## Lesson file pattern (fast track)
Each `LXX.tsx` holds a `Working` component, a `Broken` component with `// ❌` comments explaining each bug, and a default export rendering `<Compare title good bad whatToNotice />`. Keep it type-safe: use `// @ts-expect-error` where a bug is deliberately type-invalid. Add a test in `src/*.test.tsx` when it's useful.

## Commands the user may type
- "next": build the next fast-track lessons, update Progress above, push
- "check my LXX": review their code like a senior reviewer
- "quiz me on X" / "new review drill on X" / "mock interview"

## Agent self-learning
Read `.claude/agents/memory/_shared.md` before substantive work, and add short, evidence-backed lessons there afterwards.

## Links
- ChatGPT study session: https://chatgpt.com/share/6b0b3bb2-ba24-83ec-943e-ff5ccd8b1fdb
- StackBlitz playground: https://stackblitz.com/edit/vitejs-vite-jmvbyvyj?file=src%2Fassets%2Freact.svg,src%2FApp.css&terminal=dev
- Amazon resource (saved by user): https://www.amazon.com/dp/B0CVMX363M
- Book: Advanced React: https://www.advanced-react.com/
