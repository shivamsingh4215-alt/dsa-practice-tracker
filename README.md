# DSA Practice Tracker

A lightweight browser-based workspace for organizing DSA problem solving and review sessions.

## Run locally

Clone the repository and open `tracker.html` in a modern browser. No build step, account, server, or database is required.

## Features

- Add, edit, search, and filter problems by topic and difficulty.
- Save problem links, notes, attempts, and solved status.
- Track practice streaks, completion rate, attempts, and difficulty distribution.
- Sort the problem list and choose a random unsolved problem.
- Track LeetCode Problem of the Day entries by date, difficulty, and solved status.\n- Schedule reviews with spaced-repetition intervals.
- Export a versioned JSON backup and import it without overwriting existing records.
- Keep data in browser localStorage; no practice data is sent to a server.

## Backup and privacy

Use **Export data** to download a JSON backup. Import merges new problem IDs and skips duplicates. Data is stored in the current browser profile; clearing browser storage removes it.

## Tests

Run the pure JavaScript utility tests with Node.js:

```bash
node --test tests/*.test.cjs
```

## Main files

- `tracker.html` — app interface and local data workflow
- `enhancements.js` — dashboard insights, sorting, random practice, backup import
- `tracker-analytics.js` — reusable progress and filtering calculations
- `backup-utils.js` — backup validation, serialization, and safe merge
- `review-schedule.js` — spaced-repetition schedule calculations
