# React Playground

Learn React by doing: 21 hands-on lessons, building up to reviewing React code in an interview.

## Start
1. Open `index.html` in your browser. It's the course: concept, build task, break-it, review drill and check questions for each lesson.
2. Run the practice app:
   ```bash
   cd app
   npm install
   npm run dev     # http://localhost:5173, pick a lesson from the dropdown
   npm test        # Vitest + React Testing Library
   ```
3. Write each lesson's code in `app/src/lessons/LXX.tsx`.

## Lessons
| # | Topic | # | Topic |
|---|---|---|---|
| 1 | Components and JSX | 12 | useEffect |
| 2 | Props | 13 | Fetching data |
| 3 | State (useState) | 14 | Stale closures |
| 4 | Immutable updates | 15 | useRef |
| 5 | Events | 16 | Custom hooks |
| 6 | Lists and key | 17 | Rules of hooks |
| 7 | Conditional rendering | 18 | Context |
| 8 | Forms | 19 | Performance |
| 9 | Re-renders | 20 | Accessibility |
| 10 | Where state lives | 21 | Testing |
| 11 | Splitting components | ✓ | Code review checklist |

## Layout
```
index.html                 the course
app/src/App.tsx            lesson picker
app/src/lessons/L01-L21    your exercise files
app/src/api/participants.ts  fake API (random delay + errors) for lessons 13-16
app/public/participants.json real JSON for fetch()
```
