```dgmo
sankey Where a Pirate Crew's Plunder Comes From and Goes

// Income
Merchant Ships green -> Treasury 4000
Naval Ransoms green -> Treasury 2500
Port Raids green -> Treasury 3000
Smuggled Rum green -> Treasury 1500

// Spending
Treasury
  Ship Upkeep orange 2500
  Provisions & Rum orange 2000
  Bribes to Governors orange 1000
  Crew Shares purple 5500

// Distribution
Crew Shares
  Captain 1100
  Quartermaster 800
  Navigator 700
  Bosun 600
  Common Hands blue 2300
```

## Overview

A sankey traces a quantity as flowing bands whose width encodes volume, following where a total goes as it splits and merges across stages. Reach for it when you want to answer "where does the money go" or "where does the energy end up" — not just what the pieces are, but how they move from source to destination. A sankey encodes **conserved flow**: what enters a node leaves it.

## When to use

- **`sankey`** — a measurable quantity moves through stages, splitting and merging, and the amount is conserved along the way.
- **[`arc`](chart-arc.md)** — you only want to show who is linked to whom, maybe with a strength; links can go both ways or form loops.
- **[`treemap`](chart-treemap.md)** — you want to show what the total *is*, broken into nested parts, not where it *goes*.
- **`sankey` with `period`** (alluvial) — the same categories in every column, and the point is who moved from one to another between periods.
- **[`funnel`](chart-funnel.md)** — everything flows down one single path with no branching.
- **[`infra`](chart-infra.md)** — the nodes are components handling traffic and you want the tool to compute load and latency.

If the quantity isn't conserved — affinity, correlation, co-occurrence, "these two things are related" — use [`arc`](chart-arc.md). A sankey applied to non-conserved relationships fabricates conservation, and any mismatch between a node's inbound and outbound widths reads as real data loss that never happened.

## Syntax

### Arrow syntax

```
sankey Chart Title

Source -> Target value
```

### Indentation syntax

```
sankey

Source
  Target A 300
  Target B 200

Target A
  Sub-target 150
```

Indent targets under a bare source label. Both syntaxes can be mixed in the same diagram.

### Undirected links

Write `--` instead of `->` for a link with no direction — the band is drawn without asserting which way the quantity moved:

```
Source -- Target value
```

### Aliases

Long node names get unwieldy when they repeat. Add `as <alias>` the first time a node appears, then use the short handle everywhere after:

```dgmo
sankey Rum Ledger

Sugar Plantations as sp -> Tortuga Distillery as td 3000
td -> Pirate Taverns 2000
td -> Ship Provisions 1000
```

The alias is a shorthand for authoring only — the node still renders under its full name.

## Who moved where — `period` (alluvial)

Add a `period` line and the sankey becomes an alluvial chart. The period line names the columns, as on [`slope`](chart-slope.md). Each row is then one full path through every column, with its count last:

```dgmo
sankey Most Free customers stay Free; Pro gains from both sides

period Q1 Q2 Q3

Free blue
Pro orange
Team green

Free -> Free -> Free 400
Free -> Free -> Pro 80
Free -> Pro -> Pro 120
Pro -> Pro -> Pro 200
Pro -> Free -> Free 40
Team -> Team -> Team 150
Team -> Pro -> Pro 20
```

- **One category per period, then the count.** `Free -> Free -> Pro 80` means 80 customers were Free in Q1 and Q2 and Pro in Q3. A path with more or fewer steps than the periods is an error, and that row is not drawn.
- **Declare a category on a bare line**, with an optional colour: `Free blue`. An undeclared category takes a palette colour. The same name in every column is the same category.
- **Categories keep one order in every column**: declaration order, else first appearance.
- **A band keeps the colour of its first-column category** through every column, so you can follow a cohort. Node bars take their own category's colour.
- **Hover** a band to light its cohort and read the step and count. Hover a node to read its count out of the column total.
- **Path rows only.** Indented or `--` flows in the same chart are an error. Remove the `period` line to draw an ordinary sankey.

## Color Annotations

### Node colors

Append a color name (lowercase) after a node name to color that node:

```
Revenue green
  Costs red 600
  Profit blue 400

// or with arrows: a colour after the source, or a bare line per node
Revenue green -> Costs 600
Costs red
```

Uncolored nodes use the palette's default series colors.

### Link colors

Color a specific link with a color name (lowercase). On an arrow line it goes after the target and before the value, the same place as on arc. On an indented child line it goes after the value:

```
Revenue
  Costs 600 orange

// or with arrows
Revenue -> Costs orange 600
```

On an arrow line, a color after the value (`Revenue -> Costs 600 orange`) is an error that names the fix.

Uncolored links use a gradient between their source and target node colors.

## Metadata Keys

| Key     | Description      | Required |
| ------- | ---------------- | -------- |
| `chart` | Must be `sankey` | Yes      |

## Data Format

Each data line defines a flow from source to target with a numeric value:

```
Sugar Plantations -> Distillery 3000
Distillery -> Taverns 2000
Distillery -> Ship Provisions 1000
```

Nodes are created automatically from the source and target names. The same node can appear as both a source and a target to create multi-level flows.

## Appearance

| Directive | Effect |
| --------- | ------ |
| `fill-tint` | Soft tinted node bars and ribbons (default). |
| `fill-solid` | Node bars and ribbons in the full colour. |
| `no-title` | Hide the title line. |
| `no-legend` | Hide the legend. |

`fill-outline` warns and is ignored: a hollow ribbon erases the flow.

Colors come from the active palette — see [Colors](colors.md). Set the palette and light/dark theme at render time with `--palette <name>` and `--theme light|dark|transparent`.

Sankey also accepts the two **emphasis** directives, which set what is foreground and what is background:

| Directive | Effect |
| --------- | ------ |
| `dim <Name>` | The named nodes and their flows fade in place. They keep their colour. Everything else is untouched. |
| `highlight <Name>` | Story view. The named node's whole flow stays lit in its own colours — everything upstream that feeds it and everything downstream it feeds. The rest of the chart turns grey. `highlight A -> B -> C` lights only that path. |

Both are written on their own line, anywhere in the diagram. They are mutually exclusive; if you write both, the last one wins. List several names with commas — `dim Spoilage, Evaporation`. A name with a space in it needs no comma: `dim Ship Provisions` is one node, not two.

### Making a flow recede

Every supply chain has a branch you have to show but do not want to argue about — spoilage, waste, returns. Deleting it makes the numbers stop adding up. `dim` keeps it in the picture and takes it out of the argument:

```dgmo
sankey Rum Supply Chain

Sugar Plantations green
  Tortuga Distillery 3000
  Nassau Distillery 2500
Tortuga Distillery
  Barrel Aging 2000
  Spoilage 1000
Nassau Distillery
  Barrel Aging 1800
  Spoilage 700
dim Spoilage
```

Both spoilage ribbons and the Spoilage node fade back; the aging flow keeps its full weight.

Dimming fades a flow in place — it never repaints. A red flow that recedes is still red, so emphasis stacks on top of your colors instead of spending them. And because the faded opacity is baked into the output, PNG and SVG exports look exactly like the preview; nothing here depends on hover or a stylesheet.

## Highlight one flow — story view

`dim` fades one thing and keeps its colour. `highlight` works the other way round. It tells one story and turns the rest of the chart grey. The named node keeps its own colour, drawn solid. So do the nodes that feed it and the nodes it feeds. Everything else turns one neutral grey. Add a colour word to paint the story: `highlight Barrel Aging orange`.

Before:

```dgmo
sankey Rum Supply Chain

Sugar Plantations green
  Tortuga Distillery 3000
  Nassau Distillery 2500
Tortuga Distillery
  Barrel Aging 2000
  Spoilage 1000
```

After:

```dgmo
sankey Rum Supply Chain
highlight Barrel Aging

Sugar Plantations green
  Tortuga Distillery 3000
  Nassau Distillery 2500
Tortuga Distillery
  Barrel Aging 2000
  Spoilage 1000
```

`highlight Barrel Aging` keeps the plantations and the distillery lit too, because they feed it. The Spoilage flow and the Nassau flow turn grey. Highlighting a node without its sources would erase the explanation you highlighted it for.

A name that matches no node is reported as a warning and ignored — a typo leaves the chart un-emphasized rather than blanking it.

### Highlight one path

A node name lights everything upstream and downstream of it. To tell the story of one route instead, write the route with the same arrows the links use:

```dgmo
sankey Rum Supply Chain
highlight Sugar Plantations -> Tortuga Distillery -> Barrel Aging

Sugar Plantations green
  Tortuga Distillery 3000
  Nassau Distillery 2500
Tortuga Distillery
  Barrel Aging 2000
  Spoilage 1000
```

Only those two flows and their three nodes stay lit. The Nassau flow and the Spoilage flow turn grey. A chain that names a flow the chart does not have warns and names that flow: `highlight names a flow this chart does not have: Sugar Plantations -> Barrel Aging`.

## Common mistakes

- **Sankey encodes conserved flow** — what enters a node leaves it. On affinity, correlation, or co-occurrence there is nothing to conserve, and mismatched widths read as data loss that is not there. Use [`arc`](chart-arc.md) for non-conserved relationships.
- **A trailing `//` note deletes the link silently.** No diagnostic names the line; the link is simply absent. If a flow you wrote is not in the picture, check that line for an inline comment.
- **An unrecognized color token is reported by name and line.** Read the warning rather than hunting for the missing link — DGMO accepts only its named colors.
- **A path row without a `period` line is an error.** Alluvial mode starts only with the period line, and it needs at least two periods.
- Anything that renders but looks wrong: [Troubleshooting](troubleshooting.md) is organised by symptom.

## Next

- **Related:** [`arc`](chart-arc.md) · [`treemap`](chart-treemap.md) · [`funnel`](chart-funnel.md) · [`infra`](chart-infra.md)
- **Then:** [Colors & palettes](colors.md)
