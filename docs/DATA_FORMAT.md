# Local data format

The browser app stores an array of problem records under the localStorage key
`dsa-practice-tracker.problems.v1`.

## Problem record

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Stable unique record identifier |
| `title` | string | Problem name |
| `topic` | string | DSA topic |
| `difficulty` | string | Easy, Medium, or Hard |
| `url` | string | Optional HTTP(S) problem URL |
| `notes` | string | Optional approach or revision notes |
| `solved` | boolean | Whether the problem is solved |
| `attempts` | number | Number of logged attempts |
| `created` | YYYY-MM-DD | Date the record was created |
| `nextReview` | YYYY-MM-DD or empty | Next scheduled review |
| `reviewLevel` | number | Current spaced-repetition level |

Additional optional fields such as `lastAttempt` and `activity` support progress
analytics. Consumers should ignore fields they do not understand so future versions
can extend the record without breaking older backups.

## Backup compatibility

A version 1 JSON backup contains `app`, `version`, `exportedAt`, and `problems`.
Import should validate the envelope and merge by record ID. Existing IDs must not
be overwritten silently.
