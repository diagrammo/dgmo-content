# Diagrammo — All Chart Types

> Every `dgmo` code fence below renders a different chart type, and the prose
> around them shows the Markdown formatting the integration renders alongside
> diagrams. Edit the data to experiment! For the full editor experience visit
> [diagrammo.app](https://diagrammo.app).

---

## Markdown formatting

Diagrams live inside ordinary Markdown, so everything below renders normally
next to the `dgmo` fences — **bold**, *italic*, ~~strikethrough~~, `inline
code`, and [links](https://diagrammo.app).

### Bullet lists & indentation

- Crew roster
  - Captain
    - Quartermaster
    - Boatswain
  - Gunner
- Ship's stores
  - Powder and shot
  - Salt pork and biscuit

### Numbered steps

1. Hoist the colours
2. Come alongside the prize
3. Board and secure the hold
   1. Take the powder room first
   2. Then the captain's cabin

### Task list

- [x] Careen the hull
- [x] Re-tar the rigging
- [ ] Divide the plunder

### Table

| Vessel             | Guns | Crew | Status    |
| ------------------ | ---: | ---: | --------- |
| Queen Anne's Revenge | 40 |  300 | Flagship  |
| Ranger             |   10 |   80 | Consort   |
| Adventure          |    8 |   60 | Captured  |

### Blockquote & code

> A merry life and a short one shall be my motto. — Bartholomew Roberts

```js
const plunder = ships.reduce((sum, s) => sum + s.gold, 0);
```

---

## Data

### Arc Diagram

![[arc/arc.dgmo]]

### Area Chart (line + fill)

![[line/line-area.dgmo]]

### Bar Chart

![[bar/bar.dgmo]]

### Arc — Chord Layout

![[arc/arc-chord.dgmo]]

### Doughnut Chart (pie + hole)

![[pie/pie-donut.dgmo]]

### Function Plot

![[function/function.dgmo]]

### Funnel Chart

![[funnel/funnel.dgmo]]

### Heatmap

![[heatmap/heatmap.dgmo]]

### Calendar

![[calendar/calendar.dgmo]]

### Box Plot

![[boxplot/boxplot.dgmo]]

### Waterfall

![[waterfall/waterfall.dgmo]]

### Comparison

![[comparison/comparison.dgmo]]

### Dot

![[dot/dot.dgmo]]

### Line Chart

![[line/line.dgmo]]

### Pie Chart

![[pie/pie.dgmo]]

### Polar Area Chart

![[polar-area/polar-area.dgmo]]

### Radar Chart

![[radar/radar.dgmo]]

### Sankey Diagram

![[sankey/sankey.dgmo]]

### Scatter Plot

![[scatter/scatter.dgmo]]

### Slope Chart

![[slope/slope.dgmo]]

### Treemap

![[treemap/treemap.dgmo]]

### Sunburst (treemap sunburst)

![[treemap/treemap-sunburst.dgmo]]

### Icicle (treemap icicle)

![[treemap/treemap-icicle.dgmo]]

## Life

### Body

![[body/body.dgmo]]

### Bracket

![[bracket/bracket.dgmo]]

### Clock

![[clock/clock.dgmo]]

### Countdown

![[countdown/countdown.dgmo]]

### Countdown (recurring, numbered)

![[countdown/countdown-anniversary.dgmo]]

### Family

![[family/family.dgmo]]

### Goal

![[goal/goal.dgmo]]

### Goal (gauge)

![[goal/goal-gauge.dgmo]]

## Business

### Cycle Diagram

![[cycle/cycle.dgmo]]

### Journey Map

![[journey-map/journey-map.dgmo]]

### Map

![[map/map.dgmo]]

### Org Chart

![[org/org.dgmo]]

### Ownership Chart

![[ownership/ownership.dgmo]]

### Pyramid Diagram

![[pyramid/pyramid.dgmo]]

### Quadrant Chart

![[quadrant/quadrant.dgmo]]

### Ring Diagram

![[ring/ring.dgmo]]

### SWOT Analysis

![[swot/swot.dgmo]]

### PESTLE Analysis

![[pestle/pestle.dgmo]]

### Swimlane

![[swimlane/swimlane.dgmo]]

### BPMN process (swimlane pools)

![[swimlane/swimlane-bpmn.dgmo]]

### Tech Radar

![[tech-radar/tech-radar.dgmo]]

### Venn Diagram

![[venn/venn.dgmo]]

### Word Cloud

![[wordcloud/wordcloud.dgmo]]

## Project

### DACI

![[raci/raci-daci.dgmo]]

### Gantt Chart

![[gantt/gantt.dgmo]]

### Kanban Board

![[kanban/kanban.dgmo]]

### PERT

![[pert/pert.dgmo]]

### RACI Matrix

![[raci/raci.dgmo]]

### RASCI

![[raci/raci-rasci.dgmo]]

### Timeline

![[timeline/timeline.dgmo]]

## Software

### C4 Architecture

![[c4/c4.dgmo]]

### Class Diagram

![[class/class.dgmo]]

### Entity Relationship

![[er/er.dgmo]]

### Flowchart

![[flowchart/flowchart.dgmo]]

### Infrastructure Diagram

![[infra/infra.dgmo]]

### Mindmap

![[mindmap/mindmap.dgmo]]

### Mindmap with math

![[mindmap/mindmap-math.dgmo]]

### Sequence Diagram

![[sequence/sequence.dgmo]]

### Sitemap

![[sitemap/sitemap.dgmo]]

### State Diagram

![[state/state.dgmo]]

### Version Control

![[version-control/version-control.dgmo]]

### Wireframe

![[wireframe/wireframe.dgmo]]

### Event Line

![[event-line/event-line.dgmo]]

### Block

![[block/block.dgmo]]

## Freeform

### Boxes and Lines

![[boxes-and-lines/boxes-and-lines.dgmo]]

## Live link

A live link points at a diagram someone shows on the web from the Diagrammo app,
where it wears an amber globe. The note holds the pointer, not a copy, so you
always see the author's current version. To get one, open the diagram in the app
and press **Share** on the left rail (**⌘E**), then **Show on the web** → **Show** — or right-click it in the file list and choose **Show and copy
link**. The three fences below are three spellings of the same pointer.

### The keyword and an id

`live-link` and the diagram's id, on one line:

```dgmo
live-link dgm_01M3PG3DQ6S89W7ZFM5Z06J1CD
```

### A pasted live link

The link the app copied for you, on a line of its own:

```dgmo
https://online.diagrammo.app/d/dgm_01M3PG3DQ6S89W7ZFM5Z06J1CD
```

### A title, and the link on a `url` line

```dgmo
live-link Checkout — card payment
url https://online.diagrammo.app/d/dgm_01M3PG3DQ6S89W7ZFM5Z06J1CD
```

### In the note body — Obsidian only

Outside any fence, on a line of its own:

```markdown
![[live-link:dgm_01M3PG3DQ6S89W7ZFM5Z06J1CD]]
```

This is Obsidian's own embed spelling. It works in a note and nowhere else, and
never inside a `dgmo` fence.

Turn off **Keep live links up to date** in the Diagrammo plugin's settings and
nothing is fetched: each live link shows a card naming the diagram instead.

---

### Error state

> This block is **intentionally invalid** — `piechart` isn't a chart type (it
> should be `pie`). It's included to show how Diagrammo reports a mistake, so you
> know what to look for when a diagram doesn't render.

<!-- dgmo-expect-error -->
```dgmo
piechart Quarterly Revenue
  Q1 40
  Q2 30
  Q3 20
  Q4 10
```
