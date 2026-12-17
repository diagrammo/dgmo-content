```dgmo
event-line The Black Pearl Legend
no-box

tag Deed as t
  Voyage blue
  Plunder orange
  Battle red
  Crew green
  Treasure purple

[The Mutiny Years]
  1712-03 Captain takes the helm  t: Crew
    The Black Pearl gets a new master and a skeleton crew.
  1712-06 Set course for Tortuga  t: Voyage
    First long crossing under the black flag.

[The Golden Age]
  1715-06 Spanish galleon taken  t: Plunder
    Forty chests of doubloons.
  1715-09 Siege of Port Royal  t: Battle
    The harbour guns fall silent.
  1716-02 Shares split  t: Treasure
    Every sailor draws a fair cut.

[Last Voyages]
  1719-04 Kraken sighted  t: Battle
    **Three** longboats lost to the deep.
  1721-11 Landfall at Skull Island  t: Voyage
    The map finally leads somewhere.
  1722-01 Hoard buried  t: Treasure
    Only the Navigator knows the spot.

[What's Next]
  TBD Retire to the Caribbean  t: Crew
    Quartermaster keeps the ledger.
```

> **Dates** — event dates accept any format (`2026-03-20`, `3/20`, `Mar 20`); a bare month-day inherits its year from a `year 2026` line or the surrounding events. See [Writing Dates](writing-dates.md).

## Overview

An **event line** is the annotated, narrative timeline every infographic reaches for: a horizontal spine of point events, each a dot with a date caption and a leader line up to an org-style card holding a title and a short description. Cards auto-alternate above and below the spine to pack densely. Think "a history of the web", "company milestones", "how a bill becomes law", or "a mission timeline".

It is distinct from the [Timeline](chart-timeline.md) chart: `timeline` is a strict, to-scale date axis with eras, markers, and range bars; `event-line` is **point events with rich prose**, optionally **not to scale** for the storytelling look.

## When to use

- **`event-line`** — each event needs a paragraph of story, and you'd rather pack the cards densely than honor the real gaps between dates.
- **[`timeline`](chart-timeline.md)** — the *spacing* between dates is the finding. With `no-scale` an event line is deliberately **not to scale**, so a reader who assumes horizontal distance means elapsed time will read acceleration, clustering, and long quiet gaps that aren't there. If pacing is the story, use `timeline`.
- **[`journey-map`](chart-journey-map.md)** — you're tracking how one person *felt* step by step, not narrating events in the world.

## Syntax

```
event-line Title

2012-02-05 Event Title  tagAlias: Value
  A description line — bare prose, markdown allowed.
  - a bullet point
```

- **Event = a line.** An optional **leading ISO date** (`YYYY`, `YYYY-MM`, `YYYY-MM-DD`, optionally `… HH:MM` or `… HH:MM:SS`) comes first, then the title. The date is optional — a bare title works too. The caption is **formatted for reading** (`2008-09-02` → `Sep 2, 2008`).
- **Ancient dates.** Suffix a year with `BCE`/`BC` for pre–Common-Era events (`753 BCE Rome founded`); `CE`/`AD` are positive no-ops. Displays as `753 BCE`. A suffixed year may run past four digits (`10000 BCE`). Great for history threads.
- **Description** = the **indented body** beneath the event. Lines starting with `- ` become bullets; `**bold**`, `*italic*`, `` `code` `` and `[links](url)` all render.
- **Tags** color the events. Declare a `tag <Group> as <alias>` block before the first event, then add `alias: Value` as trailing metadata on an event line. Named colors only; the dot, leader, and card pick up the tag color.

By default events are placed **to scale by date**, but only when every event has a usable date. One undated event switches the whole chart to even spacing. Add `no-scale` to choose that storytelling look explicitly, where dates become pure captions.

## Eras

Group a run of events into a labeled section of the spine with a `[Name]` bracket, then **indent the events beneath it** — the same nesting used by org charts and version-control graphs:

```
[The 1960s]
  1961 First event
    ...
  1969 Another event

[The 1970s]
  ...
```

An event belongs to the era it is indented under; its description sits one level deeper still. Dedent back to the left margin (indent 0) for an event that sits **outside** any era. An era draws as a bracket on the side opposite the cards, labeled with its name.

Add a trailing bare `collapsed` flag to the era line to fold it into a single summary card — its name as the title and a bulleted list of its member events. On the spine it becomes a fixed-width 64px capsule rather than preserving the era's elapsed date span; the removed span also no longer contributes to the scale, so collapsing an era can respace the rest of the chart. A 5px break and rotated `≈` mark the omission. In the desktop app you can click an era to collapse or expand it live.

In the desktop app you can also **hover a legend value** to light it, **click it** to keep it lit (click again to let go), and **click the eye after it** to put that category away — its event cards collapse to bare dots on the spine (hover a dot to peek its card), so a busy timeline quiets to just the categories you care about; hidden members also drop from any collapsed era's bullet list. **Alt-click** the eye (Option-click on a Mac) to hide every other category. Both the era toggle and the hiding are live preview only and never edit your source.

```
[The Standards Era] collapsed
  1995 JavaScript  t: Platform
  1996 CSS  t: Standard
```

The bare flag is canonical and composes with an era color in either order (`[Era] blue collapsed`, `[Era] collapsed blue`). The metadata form `[Era] collapsed: true` is also accepted, and `collapsed: false` spells out the default.

## Future events (TBD)

Not everything on a timeline has happened yet. Write the literal **`TBD`** (case-insensitive) in place of the date for an event that isn't scheduled:

```
2024-09-01 1.0 Launch  t: Content
TBD Console Port  t: Engine
  Ship to consoles once certification lands.
TBD Sequel Greenlit  t: Content
  Depends on 1.0 reception — no date yet.
```

A `TBD` event reads as **pending**: a hollow dot, a faded leader, and a `TBD` caption (a faded shelf edge in `no-box`). On a to-scale timeline its spot is **inferred from its neighbors** — a `TBD` with a real date *after* it slots into that gap, while a **trailing** `TBD` (nothing dated after it) parks past the last real date and the spine trails off dashed into the open horizon. `TBD` events never trigger date warnings, so you can mix shipped and planned work in one chart.

## The now marker

Mark the present, or any moment, with a `now-marker` line:

```
event-line Platform Roadmap
now-marker 2025-06-15
2024-01 Auth rebuild
2025-11 Team spaces
```

`now-marker now` tracks the **current date** — the marker slides as time passes. `now-marker <date>` **pins** it to an explicit day (deterministic, snapshot-safe); a trailing token overrides the caption (`now-marker 2025-06-15 Launch`). If that token is a named colour, it colours the marker instead of becoming the caption (`now-marker 2025-06-15 green`). A bare `now-marker` is an error: write `now-marker now`. It renders as a palette-red diamond by default, planted on the spine with a small tab, plus a dotted today line whose gradient is strongest at the axis and fades away from it. **The tab prints the date the pin resolved to** — `Jun 15` for the pinned example above, today's date for `now-marker now` — so a reader can tell a diagram that redraws from a picture of one that stopped. Hover the marker in the desktop app to extend the line full-height. Because it rides the date axis it is drawn **only on a to-scale timeline** (every event dated); under `no-scale` or when any event is undated it is ignored. A marker past the last dated event rides out onto a trailing-`TBD` open horizon if there is one; otherwise, outside the span, it stands past the edge with a break and the distance.

## Directives

| Directive | Effect |
| --------- | ------ |
| `no-scale` | space events evenly instead of by date (dates become captions) |
| `side above` / `side below` | place all cards on one side instead of alternating |
| `no-box` | card-less slide style: title and date on a filled, tag-tinted shelf with the description below; no border or divider rule |
| `no-legend` | hide the tag legend |
| `now-marker <value>` | mark a moment — a red pin captioned with its date, plus a dotted today-line (to-scale only; see [The now marker](#the-now-marker)) |

### Date directives

| Directive | Effect |
| --------- | ------ |
| `year 2026` | base year for bare month-day dates, so the chart renders the same next January |
| `date-order mdy` | numeric slash/dash dates read month-first (the default) |
| `date-order dmy` | numeric slash/dash dates read day-first |
| `no-current-year` | a fully bare date (no year anywhere in the file) becomes an error instead of silently assuming this year |

These may sit anywhere in the file — they are read before the dates they govern. See [Writing Dates](writing-dates.md).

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

## Tips

- Event lines read best with **5–25 events**. For longer histories, group events into **eras** and collapse the ones you're not focused on.
- Use `no-scale` for explainer and history threads; keep the default date scale for mission timelines and project histories where the real gaps matter.
- Reach for `no-box` when dropping the line into a slide.

## Next

- **Related:** [`timeline`](chart-timeline.md) · [`journey-map`](chart-journey-map.md)
- **Then:** [Colors & palettes](colors.md) · [Writing dates](writing-dates.md)
