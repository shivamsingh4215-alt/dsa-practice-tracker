# Contributing

Thanks for improving DSA Practice Tracker.

## Before opening a change

1. Keep the app dependency-light and compatible with modern browsers.
2. Keep reusable logic in small JavaScript modules that work in both browsers and Node.js.
3. Avoid sending practice records to external services. User data is local by default.
4. Add or update tests for validation, import/export, scheduling, and data transformations.

## Run checks

Use Node.js 18 or newer:

```bash
npm test
```

For a browser check, open `tracker.html`, add a sample problem, mark it solved, refresh, and verify the record remains available.

## Pull request checklist

- [ ] Explain the user problem being solved.
- [ ] Include focused tests.
- [ ] Check mobile layout and keyboard access when changing the UI.
- [ ] Do not commit personal practice data or exported backups.
