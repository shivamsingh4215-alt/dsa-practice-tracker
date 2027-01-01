# Data model

The tracker is a local-first browser application. Its primary records are stored in
localStorage under `dsa-practice-tracker.problems.v1`.

## Problem record

A problem record includes a stable `id`, a required `title`, `topic`, and
`difficulty`, plus optional `url` and `notes`. Progress fields include
`solved`, `attempts`, `created`, `lastAttempt`, `activity`, `nextReview`,
and `reviewLevel`.

Dates use the ISO calendar form `YYYY-MM-DD`. This avoids locale-specific
parsing in exports and makes due-date comparisons straightforward.

## Backup format

A JSON backup contains an application label, a numeric format `version`,
an `exportedAt` timestamp, and a `problems` array. Imports validate the
format and merge by record ID. Existing entries are retained when an incoming
backup contains a duplicate ID.

## Privacy

Records remain in the current browser profile. The application does not require
an account or send problem records to a server. Users should export a backup
before clearing browser data or changing devices.
