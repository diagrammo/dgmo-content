```dgmo
pestle Tortuga Rum Co. sails north

political
  + Governor grants a free-port charter  impact: high, likely: high, when: now
    Signed at the harbour master's table
  - Navy blockade of the northern lanes  impact: high, likely: medium, when: 1-3y, trend: up
economic
  + Northern taverns pay double per cask  impact: medium, likely: high, when: now, trend: up
  - Sugar cane prices climb  impact: medium, likely: medium, when: now, trend: up
social
  + Sailors want spiced rum over grog  impact: medium, likely: high, when: now
  - Temperance preachers in the colonies  impact: low, likely: high, when: 3-5y, trend: new
technological
  + Copper stills cut the boil time  impact: medium, likely: medium, when: 1-3y
  + Faster sloops shorten the run  impact: low, likely: high, when: now, trend: stable
legal
  - Excise men stamp every barrel  impact: medium, likely: high, when: 1-3y, trend: new
  + Letter of marque covers the crew  impact: low, likely: high, when: now
environmental
  - Hurricane season wrecks the cane fields  impact: high, likely: medium, when: now, trend: stable
  + Cooler holds keep the casks sound  impact: low, likely: high, when: now
```

## Overview

A PESTLE analysis lists the outside forces acting on a plan under six headings: **political**, **economic**, **social**, **technological**, **legal** and **environmental**. Reach for it before a launch, an expansion or a strategy review, when the question is "what is happening around us that we cannot control?". Each factor is an **opportunity** (▲) or a **threat** (▼), scored **impact × likely** from 1 to 9. The grid draws one headed panel per section, sorts every panel by score, puts a numbered badge on the three highest scores across the whole chart, and heads each panel with a for-against bar. Write only the sections you need: four make a PEST, all eight a STEEPLED.

## When to use

- **`pestle`** — you are listing outside factors under the PESTLE headings, and you want them weighed against each other.
- **[`swot`](chart-swot.md)** — you also need your own strengths and weaknesses beside the outside opportunities and threats. A PESTLE often feeds the O and T panels of a SWOT.
- **[`kanban`](chart-kanban.md)** — the factors are work to move through stages, not forces to score.

## Syntax

```
pestle Title
// optional: view: grid|matrix|radar|swot, no-title, palette

political|economic|social|technological|legal|environmental|ethical|demographic [Label] [color]
  + Opportunity text  impact: high, likely: medium, when: now, trend: up
    Optional note line
  - Threat text  impact: low, likely: high, when: 1-3y
  Neutral text
```

- A **section line** sits at indent 0. The keyword is case-insensitive, and sections are keywords, never `[brackets]`. An optional label replaces the default name, and an optional trailing colour replaces the default.
- Sections draw in the order of the table below, whatever order you write them in. The same section twice is an error.
- A **factor** is indented under a section. `+ ` marks an opportunity (▲), `- ` a threat (▼); with no prefix the factor is neutral and draws no glyph.
- One more indent level under a factor is a **note**, drawn smaller and muted. Going deeper is an error.
- A colour word at the end of a factor stays in its text: a factor has no colour.

| Section | Default label | Default colour | Letter |
|---------|---------------|----------------|--------|
| `political` | Political | purple | P |
| `economic` | Economic | blue | E |
| `social` | Social | orange | S |
| `technological` | Technological | cyan | T |
| `legal` | Legal | yellow | L |
| `environmental` | Environmental | green | E |
| `ethical` | Ethical | teal | E |
| `demographic` | Demographic | red | D |

## Factor metadata

Metadata follows the factor text on the same line, as `key: value` pairs separated by commas.

| Key | Takes |
|-----|-------|
| `impact:` | `low`, `medium`, `high`, or `1`, `2`, `3` |
| `likely:` | `low`, `medium`, `high`, or `1`, `2`, `3` |
| `when:` | `now`, `1-3y`, `3-5y` |
| `trend:` | `new`, `up`, `down`, `stable` |

- The **score** is impact × likely, given only when the factor has both. Each panel sorts by score, highest first; an unscored factor comes after every scored one, and ties keep source order.
- The **three highest scores** across all sections get a numbered badge, 1 to 3. An unscored factor is never ranked.
- Each factor's **meta line** reads its score, `when:` and `trend:` in words: `score 4 · in 1–3 years · new`. `trend:` reads new, rising, easing or steady.
- Each panel's **for-against bar** weighs its opportunities against its threats, each factor by its score (an unscored factor counts 1), and shows the two totals as For and Against.

## Which sections, which acronym

The set of sections you write names the acronym drawn beside the title and decides the grid's shape.

| Sections | Acronym | Grid |
|----------|---------|------|
| political, economic, social, technological | PEST | 2×2 |
| those four and environmental | STEEP | 3 columns |
| the first six | PESTLE | 3×2 |
| those six and ethical | STEEPLE | 4 columns |
| all eight | STEEPLED | 4×2 |

Any other set shows its initials in drawing order. Up to three sections draw in one row. A section with no factors still draws its panel, with a muted "None listed".

```dgmo
pestle PEST: a new harbour at Port Royal
// Four sections name the acronym PEST and draw a 2×2 grid.

political
  + Crown backs the harbour with a charter  impact: high, likely: medium, when: 1-3y
  - Rival governor contests the bay  impact: medium, likely: medium, when: now, trend: new
economic
  + Merchant fleets want a deep-water berth  impact: medium, likely: high, when: now, trend: up
  - Timber for the piers costs a fortune  impact: medium, likely: medium, when: now
social
  + Dock crews move in from Kingston  impact: medium, likely: high, when: 1-3y
technological
  + Diving bells clear the harbour mouth  impact: medium, likely: medium, when: 3-5y, trend: new
```

## Labels and colours

Give a section its own label and colour on the section line. The colour must be last and comes from the palette.

```dgmo
pestle STEEPLED: the Black Pearl's crew charter
// All eight sections: STEEPLED, drawn four columns by two rows. A section line takes its own label and colour.

political
  + The Brethren Court backs the charter  impact: high, likely: medium, when: now
economic
  + Shares paid out after every voyage  impact: medium, likely: high, when: now, trend: stable
social
  - Old hands distrust the new recruits  impact: medium, likely: medium, when: now, trend: up
technological
  + New sextants make the night watch easier  impact: low, likely: high, when: 1-3y
legal
  - Articles must be signed by every hand  impact: medium, likely: high, when: now
environmental Weather and sea
  - Doldrums stall the southern route  impact: medium, likely: medium, when: 1-3y
ethical Code of honour purple
  + No plunder from fishing boats  impact: medium, likely: high, when: now, trend: new
    The quartermaster settles every dispute
demographic
  - Half the crew is past forty  impact: low, likely: high, when: 3-5y, trend: up
```

## The matrix view

`view: matrix` draws the same factors on a 3×3 grid: **impact** up the side, **likelihood** across the bottom, each from low to high. The top-right cell, high impact and high likelihood, is marked **Act now**. Every factor with both `impact:` and `likely:` is a numbered dot in its section's colour, in the cell those two values name; a threat gets a dashed ring. The numbers follow the score sort, so 1 is the highest score and ties keep source order. A numbered key under the grid names each dot, and a factor missing `impact:` or `likely:` has no cell: it is listed under the key as not placed.

```dgmo
pestle Tortuga Rum Co. sails north
// view: matrix puts each factor in its impact × likelihood cell; the top-right cell is Act now.
view: matrix

political
  + Governor grants a free-port charter  impact: high, likely: high, when: now
  - Navy blockade of the northern lanes  impact: high, likely: medium, when: 1-3y, trend: up
economic
  + Northern taverns pay double per cask  impact: medium, likely: high, when: now, trend: up
  - Sugar cane prices climb  impact: medium, likely: medium, when: now, trend: up
social
  + Sailors want spiced rum over grog  impact: medium, likely: high, when: now
  - Temperance preachers in the colonies  impact: low, likely: high, when: 3-5y, trend: new
technological
  + Copper stills cut the boil time  impact: medium, likely: medium, when: 1-3y
legal
  - Excise men stamp every barrel  impact: medium, likely: high, when: 1-3y, trend: new
environmental
  - Hurricane season wrecks the cane fields  impact: high, likely: medium, when: now, trend: stable
```

## The radar view

`view: radar` draws the same factors on a disc: one **sector** per section, clockwise from twelve o'clock in the order the sections draw, and three **rings** from `when:` — **now** at the centre, then **1–3 years**, then **3–5 years**. A factor with no `when:` sits in an outer, dashed **Unscheduled** band, which appears only when some factor needs it. Every factor is a numbered dot in its section's colour, and the bigger the dot, the higher its `impact:` (a factor with no `impact:` draws at the low size); a threat gets a dashed ring. The numbers and the key under the radar are the matrix view's: 1 is the highest score.

```dgmo
pestle Tortuga Rum Co. sails north
// view: radar puts each factor in its section's sector and its when: ring; a factor with no when: sits in the outer Unscheduled band.
view: radar

political
  + Governor grants a free-port charter  impact: high, likely: high, when: now
  - Navy blockade of the northern lanes  impact: high, likely: medium, when: 1-3y, trend: up
economic
  + Northern taverns pay double per cask  impact: medium, likely: high, when: now, trend: up
  - Sugar cane prices climb  impact: medium, likely: medium, when: now, trend: up
social
  + Sailors want spiced rum over grog  impact: medium, likely: high, when: now
  - Temperance preachers in the colonies  impact: low, likely: high, when: 3-5y, trend: new
technological
  + Copper stills cut the boil time  impact: medium, likely: medium, when: 1-3y
  + Steam ships, one day  impact: high, likely: low
legal
  - Excise men stamp every barrel  impact: medium, likely: high, when: 1-3y, trend: new
environmental
  - Hurricane season wrecks the cane fields  impact: high, likely: medium, when: now, trend: stable
```

## The SWOT view

`view: swot` turns the analysis into the outside half of a [SWOT](chart-swot.md). **Opportunities** holds every `+` factor scoring **6 or more** (impact × likely), from every section, and **Threats** every `-` factor that does; each panel sorts by score, highest first, and ties keep source order. Each factor is tagged with its section's letter — P, E, S, T, L, E — in the section's colour, and a key under the panels names the letters. A neutral factor, or one missing `impact:` or `likely:`, never makes the cut; the line under the key counts the factors left out. **Strengths** and **Weaknesses** draw empty, marked "Internal: not in a PESTLE": a PESTLE looks only outside, so those two panels are yours to fill in a `swot` of your own.

```dgmo
pestle Tortuga Rum Co. sails north
// view: swot fills Opportunities and Threats with the factors scoring 6 or more, by score, each tagged by its section's letter; Strengths and Weaknesses are internal, so they stay empty.
view: swot

political
  + Governor grants a free-port charter  impact: high, likely: high, when: now
  - Navy blockade of the northern lanes  impact: high, likely: medium, when: 1-3y, trend: up
economic
  + Northern taverns pay double per cask  impact: medium, likely: high, when: now, trend: up
  - Sugar cane prices climb  impact: medium, likely: medium, when: now, trend: up
social
  + Sailors want spiced rum over grog  impact: medium, likely: high, when: now
  - Temperance preachers in the colonies  impact: low, likely: high, when: 3-5y, trend: new
technological
  + Copper stills cut the boil time  impact: medium, likely: medium, when: 1-3y
  + Steam ships, one day  impact: high, likely: low
legal
  - Excise men stamp every barrel  impact: medium, likely: high, when: 1-3y, trend: new
environmental
  - Hurricane season wrecks the cane fields  impact: high, likely: medium, when: now, trend: stable
```

## The ranked view

`view: ranked` lays the analysis out as a table for reports: every factor from every section, one row each, highest score first. The columns are **rank**, **score** (impact × likely), the section's **letter** in its colour, the **factor** with its notes under it, its **direction** (▲ Opportunity, ▼ Threat, or Neutral), **when** it bites and its **trend**, in words, with a dash where the factor gives none. Factors with the same score keep source order and **share a rank**, and the next rank skips past them: scores 9, 6, 6 and 4 rank 1, 2, 2 and 4. A factor missing `impact:` or `likely:` has no score, so it comes last with no rank. A key under the table names the letters.

```dgmo
pestle Tortuga Rum Co. sails north
// view: ranked lists every factor in one table, highest score first: tied scores share a rank, and the steam ships, with no likely:, come last with none.
view: ranked

political
  + Governor grants a free-port charter  impact: high, likely: high, when: now
    Charter signed at the next council
  - Navy blockade of the northern lanes  impact: high, likely: medium, when: 1-3y, trend: up
economic
  + Northern taverns pay double per cask  impact: medium, likely: high, when: now, trend: up
  - Sugar cane prices climb  impact: medium, likely: medium, when: now, trend: up
social
  + Sailors want spiced rum over grog  impact: medium, likely: high, when: now
  - Temperance preachers in the colonies  impact: low, likely: high, when: 3-5y, trend: new
technological
  + Copper stills cut the boil time  impact: medium, likely: medium, when: 1-3y
  + Steam ships, one day  impact: high
legal
  - Excise men stamp every barrel  impact: medium, likely: high, when: 1-3y, trend: new
environmental
  - Hurricane season wrecks the cane fields  impact: high, likely: medium, when: now, trend: stable
```

## Directives

| Directive | Effect |
|-----------|--------|
| `view: grid` | The grid, the default. |
| `view: matrix` | Impact against likelihood on a 3×3 grid, with a numbered key (see [The matrix view](#the-matrix-view)). |
| `view: radar` | A sector per section and a ring per `when:`, with the same numbered key (see [The radar view](#the-radar-view)). |
| `view: swot` | Opportunities and Threats from the factors scoring 6 or more, each tagged by its section's letter; Strengths and Weaknesses empty (see [The SWOT view](#the-swot-view)). |
| `view: ranked` | Every factor in one table, by score, with rank, score, letter, factor, direction, when and trend (see [The ranked view](#the-ranked-view)). |
| `no-title` | Hide the title and the acronym. |
| `fill-tint` · `fill-solid` · `fill-outline` | Header band fill (see [Appearance](#appearance)). |
| `palette` | Universal option. |

PESTLE takes no tag group: the section colours and the ▲/▼ glyphs carry the meaning.

## Validation

| Code | Fires when |
|------|------------|
| `E_PESTLE_NO_SECTIONS` | There is no section at all. |
| `E_PESTLE_UNKNOWN_SECTION` | A word at indent 0 is not a section keyword, including `[Political]` and `politics`. The message names the nearest keyword. |
| `E_PESTLE_DUPLICATE_SECTION` | The same section appears twice. |
| `E_PESTLE_ORPHAN_FACTOR` | A factor appears before any section. |
| `E_PESTLE_TOO_DEEP` | A line is nested below the note level. |
| `W_PESTLE_BAD_VALUE` | `impact:`, `likely:`, `when:` or `trend:` has a value it does not take. |
| `W_PESTLE_UNKNOWN_VIEW` | `view:` is not one of the five views. |
| `W_PESTLE_EMPTY_SECTION` | A section has no factors. Its panel still draws. |
| `W_PESTLE_ALL_HIGH` | Three or more factors, more than half of them `impact: high`: nothing stands out. |
| `W_PESTLE_LOW_SCORE` | A factor scores 2 or less: a candidate to drop. |

## Appearance

PESTLE takes `no-title`, `palette` and the fill family. `fill-tint` (default), `fill-solid` and `fill-outline` restyle the section header bands of the grid and swot views: a tint of the section colour, the full colour, or no fill and a frame in the colour. The swot view's internal panel, the radar's band ramp and the letter tags do not change. `no-legend` is not an option here: at indent 0 it reads as an unknown section.

The legend reads Opportunity, Threat, Impact and "Top three by score (impact × likely)". Colors come from the active palette — see [Colors](colors.md). Set the palette and light/dark theme at render time with `--palette <name>` and `--theme light|dark|transparent`.

## Next

- **Related:** [`swot`](chart-swot.md), [`kanban`](chart-kanban.md)
- **Then:** [Colors & palettes](colors.md)
