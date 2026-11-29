# Glossary

Domain terms for Brine & Shine. Code, tests and architecture discussions use these names.

**Jar**: one batch the user set up in the Builder: an ingredient (custom or ready-made), brine type, spices, batch size and start date. Stored in localStorage (`hooks/useJars.ts`).

**Jar status**: the *user's intent* for a Jar, stored on it: `draft` (not started yet), `fermenting` (started), `eaten`. It never records ready-ness. Older saved jars with `ready` are read back as `fermenting`.

**Jar state**: everything worked out from a Jar and the current time: its Phase, elapsed and remaining days, percent, ready date, and which Milestones have been reached. Never stored. Produced only by `getJarState(jar, now)` in `domain/fermentation.ts`.

**Phase**: where a Jar is in its ferment: `draft | fermenting | ready | eaten`. `ready` is worked out from the dates (elapsed ≥ Ferment days max). The other phases come from the Jar status.

**Ferment days**: the `{ min, max }` range, in days (fractions allowed for hour-scale ferments), over which an ingredient + brine, a ready-made recipe, or a drink becomes ready. Stored as data (`days` on brine variants, ready-made recipes and drinks). Card duration tags are generated from it. A Jar is ready at `max`.

**Milestone**: a day-numbered note for a Jar's ferment: a `fact` (what's happening), an `action` (something to do) or `ready`. A Milestone is reached once the elapsed days pass its `day`. Shown in the Fermentation Journal and raised as Notifications.

**Notification**: a reached Milestone for a specific Jar, surfaced in the navbar bell. `triggeredAt` is the date the Milestone was reached.
