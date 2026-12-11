**Beta — expect rough edges and syntax changes.**

```dgmo
comparison Which ship should the crew buy
scale harvey
tag Refit marks arrows
  Slow
  Fair
  Quick
criteria
  Holds the whole crew
  Outruns the navy
  Guns  higher-better
  Cost in doubloons  lower-better
  Refit time  scale: Refit

Galleon
  Holds: full
  Outruns: none
  Guns: 40
  Cost: 9,000
  Refit: Slow
Brigantine
  highlight
  Holds: three-quarter
    Fifty hands, hammocks double up
  Outruns: three-quarter
  Guns: 16
  Cost: 5,500
  Refit: Quick
Sloop
  Holds: quarter
  Outruns: full
  Guns: 8
  Cost: 2,800
  Refit: Quick
```

## Overview

A comparison is a table of options against criteria. Options run across the top, criteria down the side. Each cell holds a **mark** from a scale (a Harvey ball, a check, stars, a status dot), a **number**, or a few words of text, and can carry a short note underneath. Use it to weigh a few options on a handful of criteria and show which one wins.

## When to use

- **`comparison`** — a few options, a handful of criteria, and each cell is a judgement, a number or a few words.
- **[`bar`](chart-bar.md)** — one measure across many items, where length from zero is the point.
- **[`radar`](chart-radar.md)** — the same few scores per option, read as a shape instead of a table.

## Syntax

```
comparison Title
criteria
  First criterion
  Second criterion

Option A
  First: full
  Second: half
Option B
  highlight
  First: none
  Second: full
    A note under this cell
```

| Line | Does |
| ---- | ---- |
| `criteria` | Starts the criteria block. One criterion per indented line |
| `Name` | An option (a column-1 line after the criteria), its name read whole |
| `  highlight [colour]` | Indented under an option: fills its column, in the colour named (yellow by default) |
| `Criterion: value` | A cell, indented under an option. The criterion is its full name or its first letters, enough to name one alone (`Handles` for `Handles 2 TB a night`) |
| indented line under a cell | The cell's note: small and muted. Shows at most three lines, then `…` |

- **Highlight** — mark one option as the recommendation. A second `highlight` warns and the first wins.
- **Blank cells** — an option with no line for a criterion leaves that cell empty.
- **Values** are read in this order: a `"quoted"` value is text; a value of the row's scale is a mark; a value of another scale warns and is drawn as text; a value starting with a digit (after an optional sign or currency symbol) is a number, drawn as written (`$3,800`, `12%`); anything else is text. In a `status` row, a word that is no palette colour warns and is drawn as text.

## Scales

A scale maps words to marks. Every row uses the chart's default scale unless its criterion says `scale:`. The default is the `scale <name>` line, else the first declared scale, else `harvey`.

| Built-in | Marks   | Values, worst to best                    |
| -------- | ------- | ---------------------------------------- |
| `harvey` | circles | none, quarter, half, three-quarter, full |
| `halves` | circles | none, half, full                         |
| `check`  | checks  | no, partly, yes                          |
| `stars`  | stars   | 1/5, 2/5, 3/5, 4/5, 5/5                  |
| `status` | dots    | red, amber, green, or any palette colour |
| `score`  | numbers | 1, 2, 3, 4, 5                            |
| `trend`  | arrows  | down, flat, up                           |
| `pugh`   | signs   | worse, same, better                      |

```dgmo
comparison Choosing a harbour for the winter
scale check
criteria
  Safe from storms
  Sells powder
  Friendly governor
  Fresh water  scale: stars
  Mood of the locals  scale: trend
  Pirate-friendly  scale: status
  Overall  scale: score

Tortuga
  Safe: yes
  Sells: yes
  Friendly: partly
  Fresh water: 4/5
  Mood: up
  Pirate-friendly: green
  Overall: 5
Nassau
  highlight
  Safe: partly
  Sells: yes
  Friendly: no
  Fresh water: 3/5
  Mood: flat
  Pirate-friendly: amber
  Overall: 3
Port Royal
  Safe: yes
  Sells: no
  Friendly: no
  Fresh water: 5/5
  Mood: down
  Pirate-friendly: red
  Overall: 1
```

`scale check` sets the default for the whole chart. A criterion's `scale: stars` gives that row its own scale. A name that is not a scale warns and falls back to the default.

**Verdict scales colour, amount scales do not.** `check`, `stars`, `score`, `trend` and `pugh` say good or bad, so their marks draw red for the worst value through to green for the best. The no-change middle, `flat` and `same`, is gray. `harvey` and `halves` measure an amount, so they stay in the text colour. A `status` cell draws a dot in the colour it names: `red`, `amber`, `green`, or any other palette colour, such as `orange` or `purple`. A coloured scale gets a line in the legend; `status` does not, because its words are its colours.

- **Lower is better** — `lower-better` on a criterion turns its colours round. On `Support tickets  lower-better`, `up` is red and `down` is green.
- **Colour off** — a bare `no-auto-color` line draws every mark in the text colour. Colours you write on a value, and `status` colours, still draw.

## Your own scales

Declare a scale with a tag group that names a mark set: `tag <Name> [as <alias>] marks <set> [colored]`. The sets, worst to best:

| Set | Marks |
| --- | ----- |
| `circles` | empty, quarter, half, three-quarter, full |
| `checks` | cross, tilde, check |
| `stars` | one to five filled stars of five |
| `dots` | a dot |
| `numbers` | 1 to 5, the digit drawn |
| `arrows` | down, flat, up |
| `signs` | minus, same, plus |

Each value line is `Value [colour] [mark-word]`. The values spread over the set's marks in order. A value with a mark word takes that mark instead. More values than marks warns, and so does a spread that lands unevenly (four values on `circles`).

- **Colour** — a value's own colour wins, and it can be any palette colour (red, orange, yellow, green, blue, purple, teal, cyan, gray, black, white). With `colored`, or on `dots`, the values ramp red to yellow to green. Otherwise marks draw in the text colour. Every value shows in the legend with its colour, so `tag Work marks dots` with `Blocked red`, `In progress orange` and `Done green` is a status scale of your own.
- **No default value** — a cell with no line stays blank.
- **Same name as a built-in** — on the built-in's set, your scale extends it (below). Named on another set (`tag Score marks circles`), it replaces the built-in.

```dgmo
comparison Picking a first mate
tag Fit as f marks checks
  Gap
  Partly
  Meets
tag Grit as g marks stars colored
  Faint
  Weak
  Fair
  Strong
  Fearless
tag Risk as r
  Low green
  High red
criteria
  Reads charts  scale: Fit
  Keeps order below deck  scale: Fit
  Nerve in a storm  scale: Grit

Mary Read
  highlight
  Reads: Meets
  Keeps: Partly
  Nerve: Fearless
Calico Jack
  Reads: Gap
  Keeps: Meets, r: High
  Nerve: Fair
Anne Bonny
  Reads: Partly
  Keeps: Meets, r: Low
  Nerve: Strong
```

`Risk` has no `marks`, so it tints cells instead: add its value after the cell's value (`Keeps: Meets, r: High`). The first such group is active; `active-tag <Group>` picks another and `active-tag none` turns the tint off.

A mark with no colour of its own, a verdict preset's glyph included, draws in the tag's colour: a `check` tick tagged `r: High` turns red, not green with a dot. A mark with a written or `status` colour, a mark on your own `dots` or `colored` ramp, a number or text keeps its colour and gets a dot in the tag's colour beside it.

### Extend a built-in scale

Name your scale like a built-in one, on its set, and it extends the built-in instead of replacing it. A bare `marks` takes the built-in's set. The built-in values keep their marks and colours, a value you list overrides its own mark or colour, and a new value is added after the built-in ones. A new value spreads like any declared value, so give it a mark word to place it (`sideways flat` on `trend`). A verdict preset keeps its ramp. The legend line lists your new and changed values, and the ramp, never the `status` colour words.

```dgmo
comparison Fitting out the fleet
tag Status marks
  Blocked purple
  amber orange
tag Risk as r
  Watch blue
  Hot purple
criteria
  Hull sound  scale: status
  Rigging  scale: status
  Guns ready  scale: check

Queen Anne's Revenge
  highlight
  Hull: green
  Rigging: Blocked
  Guns: yes, r: Watch
Whydah
  Hull: amber
  Rigging: green
  Guns: partly, r: Hot
Fancy
  Hull: red
  Rigging: amber
  Guns: no
```

`Status` keeps red, amber, green and every other palette colour, adds `Blocked` as a purple dot, and draws `amber` orange. The `Risk` tag draws the `check` glyphs blue and purple, with no dot beside them.

## Numbers

A number is drawn as written. Put `lower-better` or `higher-better` on a criterion and the numbers in that row are tinted from green (best) to red (worst). `lower-better` also turns the colours of the row's marks round. The row needs two or more numbers in one unit; mixed units warn and the row stays plain. In the highlighted column the tint is a chip behind the number.

## Groups and direction

A `[Group] colour` line in the criteria block groups the criteria indented under it. The group draws as a header row with a pill in its colour. `direction-tb` swaps the axes, with options down the side and criteria across the top.

```dgmo
comparison Raising the Jolly Roger flag
direction-tb
scale pugh
criteria
  [Looks] blue
    Seen from afar
    Frightens the navy
  [Cost] orange
    Sailcloth  lower-better
    Days to stitch  lower-better

Skull and crossbones
  Seen: same
  Frightens: same
  Sailcloth: $40
  Days: 3
Red flag
  highlight
  Seen: better
    Red carries across open water
  Frightens: better
  Sailcloth: $65
  Days: 5
Plain black
  Seen: worse
  Frightens: worse
  Sailcloth: $25
  Days: 1
```

## Options

| Option | Effect |
| ------ | ------ |
| `scale <name>` | The default scale for every row |
| `direction-tb` | Options down the side, criteria across the top |
| `direction-lr` | Options across the top (the default) |
| `active-tag <Group>` / `none` | Which cell-colour group tints the cells |
| `no-legend` | Hide the legend: a line per scale in use, then the cell colours |
| `no-auto-color` | Draw marks in the text colour: no built-in or `colored` ramp |
| `subtitle`, `footnote`, `align` | The chart frame |
| `palette` | Draw in a built-in palette |

Not in this version: weights and totals, a baseline column, custom marks.

## Appearance

Colors come from the active palette — see [Colors](colors.md). Set the palette and light/dark theme at render time with `--palette <name>` and `--theme light|dark|transparent`.

## Common mistakes

- **An option line before the `criteria` block** is not read.
- **A cell naming no criterion**, or a name that starts more than one criterion, errors and the cell is not drawn. Spell out enough letters to name one.
- **A value from another scale in a row** warns and is drawn as text. Give the row its own `scale:`.
- **A status word that is no colour** (`blocked`) warns and is drawn as text. Declare your own states with `tag <Name> marks dots`, one per line with its colour.
- **The same criterion twice under one option** warns; the last one wins.
- **Notes longer than three lines** are cut with `…`. Keep the reason short.
