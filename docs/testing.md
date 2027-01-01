# Testing

The project uses Node.js' built-in test runner and does not need a third-party
test framework.

Run the complete suite from the repository root:

```sh
npm test
```

Run a single test file while iterating:

```sh
node --test tests/review-schedule.test.cjs
```

Tests should cover normal behavior, invalid input, empty collections, boundary
dates, duplicate backup records, and browser storage failures. Utility modules
are written so they can be required from Node.js without a DOM.
