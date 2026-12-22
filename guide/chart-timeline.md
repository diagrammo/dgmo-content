```dgmo
timeline Pirate Campaigns 1717-1719

era 1717-01 -> 1717-12 Golden Age Peak
era 1718-01 -> 1718-12 Royal Navy Response
marker 1718-05 Rogers Arrives Nassau

[Blackbeard]
  1717-03 -> 1717-09 Blockade of Charles Town
  1717-11 Queen Anne's Revenge captured
  1718-01 -> 1718-06 Carolina Coast raids
  1718-11 Last stand at Ocracoke

[Bonnet]
  1717-06 -> 1717-10 First cruise
  1718-03 -> 1718-07 Revenge refitted
  1718-08 -> 1718-10 Cape Fear pursuit
  1718-12 Trial and hanging

[Royal Navy]
  1718-02 -> 1718-06 Fleet assembles
  1718-07 -> 1718-09 Nassau secured
  1718-10 -> 1719-03 Sweep operations
```

> **Dates** — timeline accepts any date format for events, eras, and markers (`1716`, `1/15`, `Jul 4`, `753 BCE`). A bare month-day inherits its year from a `year 2026` line or the surrounding rows. See [Writing Dates](writing-dates.md).

## Overview

A timeline places dated events along a real chronological axis, so the *spacing* between them is part of the message — a three-year gap looks like a three-year gap, and a burst of activity looks like a burst. Reach for it to narrate history, lay out milestones, or show when each thing happened when the pacing itself is the finding: acceleration, quiet stretches, clustering. Events can be single dates or spans, grouped into eras and marked with key moments, and every event needs a date the chart can place.

## When to use

- **`timeline`** — a list of dated things that happened, drawn to scale, where the distance between dates should be felt.
- **[`event-line`](chart-event-line.md)** — same list of events, but each one carries a paragraph of story. `event-line` is deliberately **not to scale** — use it when the prose matters more than the spacing, and use `timeline` when the spacing matters more than the prose.
- **[`line`](chart-line.md)** — the thing that changed is a *number* you measured over time, not a list of occurrences.
- **[`gantt`](chart-gantt.md)** — planning work that hasn't happened yet, with dependencies and a schedule, rather than recording what already did.
- **[`version-control`](chart-version-control.md)** — the events split into parallel tracks that later rejoin. A timeline runs in one line of time.
- **[`calendar`](chart-calendar.md)** — the things happen on **days** of a month or year and the reader wants the grid of dates, not a scaled axis.

## Syntax

```
timeline Chart Title
sort group

era YYYY->YYYY Era Name

marker YYYY-MM-DD Marker Label color

[Group Name] color
YYYY -> YYYY Span event
YYYY-MM-DD Point event
```

## Directives

Written at the top level, one per line, after the `timeline Title` line.

| Directive | Effect |
| --------- | ------ |
| `sort time \| group \| tag \| tag:GroupName` | Event ordering. `time` is the default and also opts out of swimlanes. |
| `lane-by <GroupName>` | Arrange events into swimlanes by tag value. Equivalent to `sort tag:<GroupName>`; aliases resolve. |
| `swimlanes` | Force lane backgrounds per group. Accepted back-compat spelling alongside `lane-by`. |
| `active-tag <GroupName>` | Pin which declared tag group colors the events at rest, so the choice travels with the file. |
| `no-scale` | Drop the date axis and its scale. The scale is **on by default** — this is the opt-out; there is no `scale` directive to turn it on. |
| `year <YYYY>` | Default year for bare month-day dates below it. |

## Event Format

Events use date-first syntax. The date comes first, then the event name, then optional trailing metadata.

### Point Events

A date followed by the event name:

```
1718-11-22 Killed at Ocracoke
1720-11 Rackham hanged at Port Royal
```

### Range Events

A start date, arrow, end date, then the event name:

```
1717-11 -> 1718-06 Commands Queen Anne's Revenge
1720 -> 1722 Captures 400+ ships
```

### Duration Events

Instead of specifying an end date, add a `duration:` value after the event name:

```
2026-07-15 Film release window duration: 30d
2026-06-01 Festival run duration: 2w
2026-01 Award season duration: 6m
2026 Franchise arc duration: 2y
```

> `duration:` is the canonical (and only) form. A bare trailing duration-like token is **not** treated as a duration — it just becomes part of the event name, so `2026-07-15 Film release window 30d` is a point event titled "Film release window 30d", and `1918 42d Street Parade` is titled "42d Street Parade". This keeps names that happen to start with a duration-like word unambiguous; always use `duration:` to apply a duration.

Supported duration units:

| Unit  | Meaning |
| ----- | ------- |
| `s`   | Seconds |
| `min` | Minutes |
| `h`   | Hours   |
| `d`   | Days    |
| `w`   | Weeks   |
| `m`   | Months  |
| `y`   | Years   |

Decimals are supported (up to 2 places):

```
2026-01 Fifteen months duration: 1.25y
2026-01 Half year duration: 0.5y
2026-01-01 Six weeks duration: 1.5m
```

The end date is calculated automatically and preserves the precision of the start date.

### Relative Events (No Real Dates)

When the plan has no calendar yet, place each event after another with gantt's dependency arrow. An undated name line starts the chart, and an indented `-> Next 4w` line starts `Next` when its parent ends. The axis counts `Week 1`, `Week 2`… (or `Month N`, `Quarter N` for a long span). An era can name events instead of dates:

```dgmo
timeline Revenge Refit at Bath

era Careen the hull -> Mount the guns Shipyard work blue

Careen the hull 1w
  -> Caulk and tar 2w
    -> Rig the masts 3w
      -> Mount the guns 1w
        -> Sail from Bath 0d
```

- The trailing `1w` is the event's length, and `0d` is a point. A lag `-3w->` or a lead `--2w->` shifts the next event, as in [`gantt`](chart-gantt.md).
- A trailing duration on an undated line counts as a length **only in a chart that has arrow lines**. Without arrows an undated line is not an event, and on a dated line a trailing `30d` stays part of the name — use `duration:`.
- Date the first event to anchor to real dates (`2026-06-01 Kickoff duration: 1w`), then keep the arrow lines as written: undated targets take their dates from the schedule.
- A chart with no dated start has no calendar, so a dated event, era, marker or `now-marker` is dropped with a warning.
- The timeline draws the scheduled events only. For drawn dependency arrows, the critical path, progress or holidays, use [`gantt`](chart-gantt.md).

### Week N, Month N, Quarter N (No Real Dates)

When the plan counts weeks from a start that has no date yet, write `Week N`, `Month N` or `Quarter N` where the date goes. It works for events, ranges, eras and markers, and the axis counts `Week 1`, `Week 2`… with no year:

```dgmo
timeline Voyage of the Revenge

era Week 1 -> Week 4 Fitting out blue
era Week 4 -> Week 14 At sea orange
marker Week 9 Storm off Hatteras red

Week 1 Crew signs articles
Week 2 -> Week 4 Provision at Nassau
Week 5 Clears the Bahamas
Week 7 -> Week 11 Hunts the Carolina coast
Week 12 Blockades Charleston duration: 1w
Week 14 Returns to port
```

- `Week N` is where week N starts, so `Week 1 -> Week 4` ends where week 4 starts and the next era can begin at `Week 4`.
- The axis counts in the unit you write first. `Month N` and `Quarter N` work the same way, and units may mix.
- It is the same rule as a [`gantt`](chart-gantt.md) with no `start-date`: the chart has no calendar, so a dated event, era, marker or `now-marker` is dropped with a warning. A range cannot mix `Week N` with a real date.
- `Week 2 Kickoff duration: 1w` can start a chain of `->` arrow lines (Relative Events, above).

### Uncertain End Dates

Add `?` to the end date or duration value to indicate an uncertain or approximate end date. The bar will fade out over the last 20%:

```
2026-07-15 Project Alpha duration: 3m?
2026-01 Long-term initiative duration: 1.5y?
1719-03 -> 1720-10? Rackham's crew
```

This visually communicates that the end date is an estimate rather than a fixed deadline.

### Date Precision

Dates support these levels of precision:

- Year: `1718`
- Year-Month: `1718-05`
- Year-Month-Day: `1718-11-22`
- Year-Month-Day Time: `2024-01-15 14:30`
- Year-Month-Day Time with seconds: `2024-01-15 14:30:45`

Hours are `0–23`, minutes and seconds `0–59`. Sub-minute spans get second-level axis ticks automatically, so launch sequences, race splits, or incident postmortems read cleanly:

```dgmo
timeline Launch Sequence
2024-01-15 10:00:00 Ignition
2024-01-15 10:00:08 Liftoff
2024-01-15 10:00:45 Max-Q
2024-01-15 10:02:30 Stage separation
```

### BCE / Ancient Dates

Suffix a year with `BCE` (or `BC`) for pre–Common-Era dates. `CE`/`AD` are accepted as positive no-ops. The marker is what distinguishes an ancient year from a stray number, so 1–3 digit years are fine here (a bare `753` is not a date), and so are years past four digits (`10000 BCE`, `12000 CE`). A bare five-digit year like `12000` is not a date. Dates display normalized as `753 BCE`, and ranges may cross the boundary:

```dgmo
timeline Ancient Rome
753 BCE Rome founded
509 BCE Republic begins
44 BCE Caesar assassinated
27 BCE -> 14 CE Reign of Augustus
476 CE Western Empire falls
```

Numbering is astronomical-naive (`N BCE` maps to internal year `-N`), so events order correctly but there is no special year-0 adjustment.

## Eras

Background shaded regions that span a time range:

```
era 1716->1718 Nassau Republic
era 1719->1722 Roberts Era
```

An era's ends can also name an event or a `[Lane]`. A named start takes that event's date and a named end takes its end date, so the band moves when the event does:

```
era Nassau Republic -> Woodes Rogers Golden Age orange
era [Crew] -> [Crew] Crew years
```

## Markers

Notable moments displayed as a dashed vertical line with a diamond indicator:

```
marker 1718-11-22 Blackbeard Killed red
marker 1720-11 Trial at Port Royal orange
```

A marker can name an event or a `[Lane]` instead of a date. It sits where that event starts and moves with it:

```
marker Woodes Rogers Arrives orange
```

Markers are not associated with groups and appear above all events. They're useful for highlighting key dates that span across all timeline tracks.

## Groups

Use `[Group Name] color` headers to organize events into colored tracks. Events must be indented under the group header.

```
[Blackbeard] red
  1716 -> 1717 Sails under Hornigold
  1718-11-22 Killed at Ocracoke

[Roberts] blue
  1719-06 -> 1720 Raids West African coast
  1722-02-10 Killed at Cape Lopez
```

When `[Group]` headers are present, the timeline automatically renders as horizontal swimlanes: one labeled row per group with a `▼` collapse toggle in the header. Click any group header to collapse that group into a single date-range summary bar showing `Group Name (N events)`; click again to expand. Ungrouped events appear in an implicit `(Other)` lane at the bottom.

To opt out of swimlanes and render events as a flat time-sorted list, add `sort time`.

## Tag Groups

Tag groups let you color and organize events by metadata categories like team, priority, or status — independent of the timeline's structural groups.

### Declaring Tag Groups

```
tag Team
  Engineering blue
  Design green
  QA orange
```

Each entry has a name and a color:

```
tag Priority
  High red
  Medium yellow
  Low gray
```

### Tagging Events

Add tag metadata after the event name as trailing key-value pairs:

```
2024-01 -> 2024-06 Build API Team: Engineering
2024-03 -> 2024-05 UX Review Team: Design, Priority: High
```

Multiple tags can be separated by commas.

### Tag-Based Swimlanes

Use `lane-by GroupName` to arrange events into swimlanes by tag value:

```dgmo
timeline Project Roadmap
lane-by Team

tag Team
  Engineering blue
  Design green
  QA orange

tag Priority
  High red
  Medium yellow
  Low gray

2024-01 -> 2024-06 Build API Team: Engineering, Priority: High
2024-03 -> 2024-05 UX Review Team: Design, Priority: Medium
2024-04 -> 2024-07 Integration Tests Team: QA, Priority: High
2024-02 -> 2024-04 Design System Team: Design, Priority: Low
```

- `lane-by GroupName` — the swimlane axis; uses that tag group for lanes (aliases work: `lane-by t` resolves to `lane-by Team`)
- It's named `lane-by` rather than `swimlane` because `swimlane` is its own chart type
- `sort tag:GroupName` and `swimlanes` are accepted back-compat spellings

This directive is persisted from the app's swimlane picker, so it lives in the source and every renderer honors it.

An embed (a docs site, an Obsidian note, a shared link) has no swimlane picker. The `lane-by` line in the source is the only thing that sets its banding, and without one the embed shows no lanes. To band the example above by priority instead, write `lane-by Priority`.

### Interactive Legend

When tag groups are declared, a legend appears above the chart. Click a tag group pill to activate it — events are colored by that group's values. The swimlane tag group controls the spatial layout; the active tag group controls the coloring. These can be set independently. Use `active-tag <GroupName>` to pin the coloring dimension in the source, and `no-legend` to suppress the legend band entirely.

## Appearance

Every chart accepts the universal appearance directives:

| Directive | Effect |
| --------- | ------ |
| `fill-tint` | Soft tinted fills (default). |
| `fill-solid` | Saturated solid fills. |
| `fill-outline` | Outline only, no fill. |
| `no-title` | Hide the title line. |
| `no-legend` | Hide the legend. |

Colors come from the active palette — see [Colors](colors.md). Set the palette and light/dark theme at render time with `--palette <name>` and `--theme light|dark|transparent`.

## Common mistakes

- **Timeline is to scale; [`event-line`](chart-event-line.md) is not.** If you want an ordered sequence of milestones without the gaps between them mattering, `event-line` is the honest choice. Reach for `timeline` when the pacing — clustering, acceleration, dead stretches — is part of the point.
- **Entries are sorted by date, not by file order.** If an entry appears somewhere unexpected on the axis, its date is not what you think it is.
- **Check the first and last dates on the rendered axis** against the span you meant to cover. A malformed date changes the range without complaint.
- Anything that renders but looks wrong: [Troubleshooting](troubleshooting.md) is organised by symptom.

## Next

- **Related:** [`event-line`](chart-event-line.md) · [`line`](chart-line.md) · [`gantt`](chart-gantt.md) · [`version-control`](chart-version-control.md)
- **Then:** [Colors & palettes](colors.md) · [Writing dates](writing-dates.md)
