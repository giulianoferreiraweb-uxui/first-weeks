# First Two Weeks

[![CI](https://github.com/giulianoferreiraweb-uxui/first-weeks/actions/workflows/ci.yml/badge.svg)](https://github.com/giulianoferreiraweb-uxui/first-weeks/actions/workflows/ci.yml)

Registering your address in Germany (Anmeldung) in the two weeks after moving in. It works out if you can do it online, what is still missing, and whether an appointment you already booked counts as on time.

[Case study on Behance](https://www.behance.net/gallery/260280675/First-Two-Weeks-Registering-in-Germany-UXUI)

## How it is built

**The rules live outside React.** `src/rules.ts` answers four questions: the deadline, online or in person, which steps are still open, and whether the person is on time. The screen only shows the answers.

**Online or in person is one function.** Online needs an adult, German or EU citizenship, a move within Germany (arriving from abroad means going in person) and an ID card with the online function plus a BundID account. `path()` takes exactly those fields (`Pick<Person, ...>`), so nothing else can sneak into the decision.

**An appointment booked in time counts.** In Berlin the visit can be after the two weeks, as long as it was booked before. That is a separate rule, `onTime()`, with its own test, because it is the part people get wrong.

**Dates are read at noon,** so the two weeks don't change with the time zone of the phone.

**Two languages, one shape.** German and English strings share a type (`Words`). A missing German line is a compile error, not a blank space.

**The demo has a fixed today,** 21 December 2026, so its dates and deadlines stay the same whenever it is opened.

## What the tests caught

axe flagged the missing `main` landmark, no `h1` and skipped heading levels. Fixed, and covered by both the component and the browser tests.

## Tests

- `src/rules.test.ts` — the rules, with real cases.
- `src/App.test.tsx` — the screen: language switch, the main flow, and an axe check.
- `e2e/flow.spec.ts` — in Chromium, desktop and phone: the main flow with the keyboard only, axe including colour contrast, and nothing overflowing sideways.

## Run it

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # rules and components
npm run test:e2e   # browser tests, desktop and phone
```

The browser tests need Chromium once: `npx playwright install chromium`.

## Stack

React 19, TypeScript (strict), Vite. Vitest and Testing Library for unit and component tests, Playwright for the browser, axe-core for accessibility. GitHub Actions runs type check, tests, build and the browser tests on every push.
