```dgmo
pie Crew Roles Distribution

Sailors          45
Gunners          20
Marines          15
Officers          8
Specialists       7
Cooks & Surgeons  5
```

## Overview

Splits one whole into proportional slices so relative share is immediately visible — "what share of the total is each?" Reach for it when you have a handful of categories that add up to a meaningful total: budget split, headcount by department, revenue by product. **Hard precondition: your values must sum to something real.** Every slice is labelled with its percentage of the summed total whether or not that total means anything, so feeding in numbers that don't compose a whole (average rating by product, headcount *and* revenue side by side) invents a denominator and publishes fabricated percentages. If your numbers don't sum to a whole, use [`bar`](chart-bar.md).

## When to use

- **`pie`** — your numbers add up to a meaningful 100% of one thing, and the share is the question.
- **[`bar`](chart-bar.md)** — you're comparing sizes of things that don't sum to anything, or anyone needs to read the individual numbers accurately.
- **[`treemap`](chart-treemap.md)** — your categories contain sub-categories you also want sized.
- **[`ring`](chart-ring.md)** — each layer *contains* the one inside it rather than being a sibling splitting a total.
- **[`polar-area`](chart-polar-area.md)** — the question is "how big is each" on a common scale, with nothing being divided up.
- **[`waterfall`](chart-waterfall.md)** — the numbers are signed changes that walk from a start to an end, not slices of one whole.
- **[`venn`](chart-venn.md)** — one item can belong to two categories at once. Pie requires every item in exactly one slice.
- **[`wordcloud`](chart-wordcloud.md)** — you only want a texture of which terms come up most, not exact proportions.

## Syntax

```
pie Chart Title

Label value
```

## Slice colours

To pick a slice's colour, put a colour word between its name and its value. Rows
without one are coloured automatically from the palette. An automatic colour can
match one you chose, so check the drawing, and name every row to choose each
colour yourself.

```dgmo
pie Plunder by Port

Tortuga purple    5400
Nassau orange     3100
Port Royal        2200
Havana             900
```

The same rows work with `waffle`: add the bare `waffle` line, and a named colour
paints the squares of a row that is drawn on its own.

```dgmo
pie Plunder by Port
waffle

Tortuga purple    5400
Nassau orange     3100
Port Royal        2200
Havana             900
```

A chosen colour does not show in these cases:

- `other-below` combines two or more rows under its threshold into one `Other`
  slice, on a pie or a waffle. Their colours are dropped, and `Other` is coloured
  automatically.
- A waffle can merge its smallest rows into one grey group, labelled for example
  `3 more, each under 3%`. This happens with more than 8 rows and no
  `other-below`. It can also happen with fewer rows, or with `other-below`, when
  several small rows crowd one line of the grid.
- A pie with more than 12 slices keeps its 11 largest and merges the rest into
  one `Other` slice, with a warning. The merged rows' colours are dropped.
- A waffle row too small to get a square has nothing to colour.
- [`highlight`](#highlight-one-item--story-view) turns the other slices grey, and
  `highlight orange` paints the highlighted slice orange instead of its own
  colour.

When you write colours:

- Use one of the names in [Colors](colors.md), in lowercase. A hex value such as
  `#3b6ea5` is not accepted.
- Write the word bare: `Tortuga purple 5400`. In `Tortuga (purple) 5400` the
  whole of `Tortuga (purple)` is the name and no colour is set.
- If a name ends in a colour word, capitalise that word to keep it as text:
  `Code Red 40`.

## Doughnut — `hole`

Add `hole` to render the pie as a doughnut ring. Use it bare, or with a ratio
(`hole 0.5`) to set the inner-radius size. The value total is shown in the center
by default — suppress it with `no-center-total`.

```dgmo
pie Crew Roles Distribution
hole

Sailors 45
Gunners 20
Marines 15
Officers 8
Specialists 7
```

> The former standalone `doughnut` chart type was removed in 1.0 — use `pie` + `hole`.

## Waffle — `waffle`

Add a bare `waffle` to draw the same rows as a 10×10 grid of squares instead of
wedges. Each square is one percent of the total, so a share reads as a count of
squares — easier to compare than wedge angles when two slices are close. Squares
fill row by row from the top left, in row order (`sort` applies). A key beside
the grid names each row with its value and percent. `hole` has no effect on a
waffle.

```dgmo
pie Crew Roles Distribution
waffle

Sailors 45
Gunners 20
Marines 15
Officers 8
Specialists 7
```

## Directives

| Directive         | Effect                                                    |
| ----------------- | --------------------------------------------------------- |
| `hole`            | Render as a doughnut ring (bare, or `hole <0–0.9>`).       |
| `no-center-total` | Hide the center total (shown by default when `hole` is on).|
| `waffle`          | Draw the rows as a 10×10 grid, one square per percent.    |
| `no-name`         | Hide slice labels.                                          |
| `no-value`        | Hide raw values in slice labels.                            |
| `no-percent`      | Hide the computed percentage in slice labels.               |

The title is line 1 — there is no separate title directive.

## Data Format

Each data line follows the pattern `Label value`:

```
Sailors 45
Gunners 20
Officers 8
```

Percentages are computed as each value over the sum of all values. That sum is
assumed to be the whole — see the Overview before trusting it.

## Number format — `format`, `unit`, `locale`

Every number the chart prints takes the same format:
`format currency USD` ($1,200), `format percent 1` (12.5% — values as
written), `format compact` (1.2M), or a quoted pattern such as
`format ",.2f"`. Add `unit ms` for text after each number and `locale de-DE`
for that locale's separators.

## Highlight one item — story view

Indent a `highlight` line under a slice to put it in the spotlight. That slice keeps its own colour, drawn solid. Every other slice, with its label and leader line, turns grey. Put a `highlight` under each slice you want lit. Add a colour word to paint the subject: `highlight orange`.

Before:

```dgmo
pie Browser Market Share (2025)

Chrome 63.5
Safari 19.8
Firefox 6.2
Edge 5.1
Other 5.4
```

After:

```dgmo
pie Browser Market Share (2025)

Chrome 63.5
Safari 19.8
  highlight
Firefox 6.2
Edge 5.1
Other 5.4
```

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

- **A pie always reads as 100% of something.** On categories that do not sum to a meaningful whole — average rating per product, headcount per unrelated team — the slices become percentages of a denominator that does not exist. Use [`bar`](chart-bar.md) when the categories are independent.
- **The percentages are recomputed, not read.** Three values of `30` each display as 33%. If you entered numbers you believed added to 100 and they did not, nothing says so — compare the rendered percentages against your source.
- **A label ending in a digit swallows its value.** `Region 5 30` becomes a slice named `Region 5` worth 30. Quote it: `"Region 5" 30`.
- Anything that renders but looks wrong: [Troubleshooting](troubleshooting.md) is organised by symptom.

## Next

- **Related:** [`bar`](chart-bar.md) · [`treemap`](chart-treemap.md) · [`ring`](chart-ring.md) · [`polar-area`](chart-polar-area.md) · [`venn`](chart-venn.md) · [`wordcloud`](chart-wordcloud.md)
- **Then:** [Colors & palettes](colors.md)
