# React Playground

Learn React by doing: 21 hands-on lessons that build up to reviewing React code in an interview.

## Links
- ChatGPT session (study notes): https://chatgpt.com/share/6b0b3bb2-ba24-83ec-943e-ff5ccd8b1fdb
- StackBlitz online playground (no install needed): https://stackblitz.com/edit/vitejs-vite-jmvbyvyj?file=src%2Fassets%2Freact.svg,src%2FApp.css&terminal=dev
- Book: Fluent React (Tejas Kumar): https://www.amazon.com/dp/B0CVMX363M
- Book: Advanced React: https://www.advanced-react.com/

## Setup (once, on any machine)
```bash
git clone https://github.com/eliteGoblin/react_playground.git
cd react_playground/app
npm install
```

## Every study session
```bash
# tmux pane 1: the app (leave it running, it auto-reloads when you save)
cd react_playground/app && npm run dev        # open http://localhost:5173

# tmux pane 2: your editor / Claude Code
open ../index.html                            # the course, in the browser
```
Screen layout: **course on the left, editor in the middle, app in the browser on the right.**

## How to do one lesson (30 to 60 min)
1. **Learn**: in `index.html`, read the lesson's LEARN box (5 min).
2. **Pick it**: in the app's dropdown, choose the same lesson number.
3. **Build**: open `app/src/lessons/LXX.tsx` and **type** the BUILD tasks yourself. Save, then watch the browser update. Don't copy-paste; typing is how it sticks.
4. **Break it**: do the BREAK IT step and read the error (browser console: Cmd+Opt+J).
5. **Review drill**: read the buggy code **out loud**, as in the interview. Set a 5-min timer, list every issue, *then* open the answers. Count how many you got.
6. **Check**: answer the questions without looking. If you can, tick "done" (progress shows in the sidebar).
7. **Commit**: `git add -A && git commit -m "L03 done" && git push`.

## Practice: find and fix the bugs
1. Pick a lesson in the app. **Practice**, below the demo, shows your code next to the working target.
2. Read `app/src/practice/PXX.tsx` and say each issue out loud: what's wrong, why it matters and how to fix it. Send Claude your list to score.
3. Fix the file, then run `npm run check P02` in `app` (change the number for other lessons). Run `npx tsc -b` too.

Don't open `practice/solutions/` or any `practice/specs*.tsx` file until your review is scored. They contain the answers.

## Working with Claude in this repo
- `check my L05`: Claude reviews your code like a senior reviewer.
- `quiz me on lessons 1-8`: rapid-fire questions.
- `give me a new review drill on useEffect`: fresh buggy code to find issues in.
- `mock interview`: a 45-min code review mock, scored against the checklist.

## Suggested pace
| Day | Lessons | Goal |
|---|---|---|
| 1 | 1–6 | Write components, props, state, lists without looking |
| 2 | 7–11 | Forms, re-renders, where state lives |
| 3 | 12–17 | Hooks: where most interview bugs are |
| 4 | 18–21 | Context, performance, accessibility, tests |
| 5 | Checklist + mocks | Redo all review drills out loud, then mock interviews |

## Layout
```
index.html                    the course (open in browser)
app/src/App.tsx               lesson picker
app/src/lessons/L01-L21.tsx   your exercise files
app/src/api/participants.ts   fake API (random delay + errors) for lessons 13-16
app/public/participants.json  real JSON for fetch()
app/src/example.test.tsx      sample test (npm test)
```
