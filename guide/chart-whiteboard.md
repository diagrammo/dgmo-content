**Beta — expect rough edges and syntax changes.**

```dgmo
whiteboard Pirate web shop brainstorm
tag Meaning as m
  Pages blue
  Money green
  Cargo orange
  Trouble red
rectangle Home at: 300 20, size: 160 70, m: Pages, fill: solid
rectangle Cutlass catalog at: 40 160, size: 170 70, m: Pages
rectangle Ship models at: 300 160, size: 170 70, m: Pages
rectangle Parrot supplies at: 560 160, size: 170 70, m: Trouble, style: dashed
database Orders at: 300 310, size: 160 100, m: Money
ellipse Doubloons at: 560 320, size: 160 80, m: Money
document Price list at: 40 320, size: 130 100, m: Trouble
arrow from: 380 55, to: 125 195, m: Pages, bend: 25
arrow from: 380 55, to: 385 195, m: Pages
arrow from: 380 55, to: 650 195, m: Pages, bend: -25
arrow buy from: 385 195, to: 380 360, m: Money
arrow pay from: 380 360, to: 640 360, m: Money
line from: 105 370, to: 380 360, m: Pages, style: dashed, bend: 30
line from: 850 60, to: 440 55, m: Cargo, style: dashed, bend: -30
note Free shipping to every port at: 800 20
note Price list is stale at: 40 450, size: 170 70
text crew gets a cut at: 590 448, m: Cargo
ink green 3 AcYIlgUUDAsEDAsEEAkEDgkDEgcDEAcAKAsGFAMEFgEAKgEFIgIAJgoBIAwCDgYCEgwEFhIEDA4CBgwABgwDBAwAAhABAAwEAQ4GAxAEBQoCCRAADRIBCwoEDwwEEQoAFQwBGQgAFQgBFwQAGQIBFQACHQEBHwMBDwMAEQcBFQkAEQkACQkBDQ0BCxEBBQ0CAw0AAREABBMFBA0DCA8ACg8FDg8BEAsAFA0GEgcAFgcCGAcT
ink orange 3 AYoE3AMYESgEAQIF
ink orange 3 AZYE8AMYBQAIFQQCEQIV
ink orange 3 AZAEhAQUDw8ODw8NAAIH
ink orange 3 AYgJxAcWKgEWUAIEJgADWgUHLgENDgEJ
```

## Overview

A whiteboard is a free-form board on an endless canvas. You scribble with a pen, drop a box or a sticky note, draw an arrow and type a word, each wherever you like. Boxes, notes, arrows, lines and text are clean shapes; only your pen strokes look hand-made.

The file is ordinary DGMO text. Every box, note, arrow, line and piece of text is one readable line. Every pen stroke is also one line, but its path is a compact code that only the drawing canvas writes.

## When to use

- **`whiteboard`** — you want to think on a blank board: scribble, place things anywhere, keep drawing later.
- **[`boxes-and-lines`](chart-boxes-and-lines.md)** — you'd rather write the diagram as text and let the engine lay it out.
- **[`wireframe`](chart-wireframe.md)** — you're drawing a screen with buttons, fields and navigation.

## Drawing on the canvas

In the Diagrammo app a whiteboard opens as a canvas, not as text. Start one from **New file → Blank whiteboard**, or **File → New Whiteboard** (⌥⌘N) in the desktop app. Shortcuts below use ⌘; on Windows and Linux use Ctrl.

**Tools** live on a rail at the left edge of the canvas. It stays in view while the board is nearly empty; after that it tucks away, and moving the pointer to the left edge brings it back. Each tool also has a key:

| Key | Tool                                                              |
| --- | ----------------------------------------------------------------- |
| V   | Select                                                            |
| P   | Pen — drag to draw a stroke (the starting tool)                   |
| E   | Eraser — wipe across a pen stroke to remove it                    |
| R   | Rectangle (O ellipse, D database, Q queue) — drag to draw         |
| N   | Sticky note — click to drop one                                   |
| L   | Line (A arrow) — drag from one shape to another                   |
| T   | Text — or just double-click empty canvas                          |
| H   | Hand — drag to pan                                                |

After you draw a shape or a line the tool goes back to Select. Double-click a tool on the rail to keep it picked. You can also drag a shape, a line or a colour straight off the rail onto the board.

**Typing.** Start typing right after drawing a shape to label it. Double-click anything to edit its label, or select it and press Enter. Inside a label, Enter starts a new line, ⌘Enter or a click elsewhere finishes, and Esc throws the typing away.

**Selecting and moving.** Click to select, Shift-click to add, drag across empty canvas to select a group, ⌘A for everything. Drag to move; arrow keys nudge 1 px (Shift for 10). Drag a corner or side to resize — Shift keeps the shape's proportions. Things snap to each other's edges and centres; hold ⌘ to place freely. Delete or Backspace removes the selection, ⌘D duplicates it, and Alt-drag pulls out a copy.

**Arrows and lines.** Drag from inside one shape to inside another and the ends attach — move a shape and its arrows follow. Drag an end to re-attach it, click an end to add or remove its arrowhead, and drag the round handle in the middle of a selected arrow to bend it. The line tool's slide-out also offers dashed lines and arrows; pick one with a line selected to restyle it.

**Colour and fill.** The colour pill on the rail, and the small row of colours above any selection, recolour what is selected. Click a shape's current colour again to step its fill from a pale tint, to solid, to outline only.

**Order.** `]` brings the selection to the front and `[` sends it to the back; ⌥] and ⌥[ move it past the next shape it overlaps. When a selection overlaps another shape, a small chip appears on the side opposite the colours: its arrows do the same one-layer move, and its count, such as 2/3, says where the selection sits among the shapes it overlaps, 1 at the back.

**Moving around.** Two-finger scroll or Space-drag pans; pinch or ⌘-scroll zooms. ⌘0 or Shift+1 fits the whole board, Shift+0 goes to 100%, ⌘+ and ⌘− zoom in and out. The controls at the foot of the rail do the same, and hold the **Sticky notes** toggle that shows or hides every note.

**Undo** is ⌘Z, and ⌘⇧Z redoes. **Copy and paste** work as text: copying gives you the selected elements as DGMO lines, and pasting DGMO lines — from this board or anywhere else — adds them where the pointer is.

**Seeing the text.** Press ⌘/ to show the board's text beside the canvas. The two stay in step: draw on the canvas and the line appears; edit a line and the board redraws.

## The file

One line is one element, and it starts with what it is.

| Line                                            | What it draws                          |
| ----------------------------------------------- | -------------------------------------- |
| `rectangle <label> at: X Y, size: W H`          | A box                                  |
| `ellipse <label> at: X Y, size: W H`            | An ellipse                             |
| `database <label> at: X Y, size: W H`           | An upright cylinder                    |
| `queue <label> at: X Y, size: W H`              | A cylinder on its side                 |
| `document <label> at: X Y, size: W H`           | A page with a wavy bottom edge         |
| `router <label> at: X Y, size: W H`             | An icon from a shape set (see below)   |
| `note <text> at: X Y`                           | A sticky note                          |
| `arrow <label> from: X Y, to: X Y`              | A straight arrow; the head is at `to:` |
| `line <label> from: X Y, to: X Y`               | A straight line with no head           |
| `text <words> at: X Y`                          | Free text                              |
| `image <file path> at: X Y, size: W H`          | A pasted picture                       |
| `ink <colour> <width> <code>`                   | One pen stroke, written by the canvas  |

- **Positions are pixels.** `at:` is the top-left corner. Numbers are whole and may be negative, because the board has no edge.
- **Label a connection on the arrow or line itself**, one arrow per connection, not in a separate `text` beside it. The label starts at the midpoint and slides clear of shapes and other lines. A zone is one `rectangle` with `fill: outline`, not four lines.
- **Labels are optional** on shapes, notes, arrows and lines. A shape's label is centred inside it and wraps to the shape's width, so a long label never spills out of its box.
- **Drawing order is by kind, then by line.** Elements draw in four bands, bottom to top: images; shapes, sticky notes, arrows and lines; text; ink. A band always draws above the one before it. Inside a band, a later line draws on top of an earlier one, so a note can sit over an arrow or under a shape. An arrow always draws above the boxes it connects; moving a line moves its element only within its band.
- **Dashed strokes.** Add `style: dashed` to an arrow or a line to draw it dashed — handy for a maybe, or an optional step. Leave it off for a solid stroke; `dashed` is the only style you write.
- **Several lines.** To break a label over lines, indent each line under its element. A label on the element line itself is the first line. Your line breaks are always kept; inside a shape or a note, a line too long for it also wraps. Arrow, line and text labels never wrap. This works on shapes, notes, arrows, lines and text:

  ```dgmo
  whiteboard
  rectangle at: 0 0, size: 140 60
    Sign in
    with email
  ```

- If a label itself contains a word followed by a colon, put it in quotes: `text "todo: ship it" at: 0 0`.

## Sticky notes

`note` drops a sticky note: a yellow card with its text in the top-left corner, wrapped to the card. It is 160 × 99 pixels — the golden ratio — unless you add `size: W H`, and yellow unless you add `color:`. A note can start empty (`note at: 600 40`) and take its text later.

```dgmo
whiteboard
rectangle Checkout at: 0 0, size: 160 70
note Do we need guest checkout? at: 200 -20
note at: 200 130, color: blue
  Owner: Sam
  Due Friday
```

Notes sit on a layer of their own. Add `no-notes` to hide every note when the board is shown or exported; in the app, the notes toggle shows or hides them, and an export follows the toggle. An arrow end placed inside a note attaches to it, just as it does to a box, and when the notes are hidden, arrows and lines drawn from a note hide with it.

## Colours

Add `color:` with a colour name: `red`, `green`, `blue`, `teal`, `purple`, `orange`, `yellow`, `cyan` or `gray`. Leave it off for `ink`, the default — near-black on a light background and near-white on a dark one. A note is the exception: it is `yellow` unless you say otherwise. Every colour follows the palette and the light or dark theme, like every other diagram.

When a colour means something, give the meaning its colour once and let each element name the meaning. A `tag` block lists the meanings, each with its colour; an element writes the block's alias and the meaning (`k: Service`) where it would write `color:`. Change the colour on the meaning's line and everything that names it changes with it:

```dgmo
whiteboard Fleet
tag Kind as k
  Ship blue
  Port green
rectangle Black Pearl at: 0 0, size: 160 70, k: Ship
rectangle Interceptor at: 0 120, size: 160 70, k: Ship
ellipse Tortuga at: 240 60, size: 160 80, k: Port
rectangle Unsorted at: 480 60, size: 160 70, color: orange
```

The legend above the board names each colour by its meaning. A plain `color:` is still fine for a colour that means nothing yet. On the canvas, naming a colour in the legend turns everything in that colour into an element that names the meaning; recolouring every element of a meaning together moves the meaning to the new colour.

## Shape sets

A whiteboard draws its five shapes and sticky notes. A `shapes` line adds a set of line icons for that file, for drawings such as a network or an office setup:

```dgmo
whiteboard Office network
shapes network
router Edge at: 120 40, size: 48 48
server App at: 300 40, size: 48 48, color: blue
arrow from: 144 64, to: 324 64
```

The **network** set has `router`, `switch`, `firewall`, `server`, `access-point`, `cloud`, `globe`, `lock`, `user`, `users`, `laptop`, `mobile` and `storage`. Database, queue and document are already whiteboard shapes, so the set does not repeat them.

- **An icon line reads like a shape line.** It takes `at:`, `size:` and `color:`, and nothing else. The icon fits the shorter side of its box, in its colour, and the label sits under the box.
- **Arrows attach to icons** the same way they attach to shapes: drop an end inside the icon's box.
- **Several sets** go on one line, separated by commas.
- **Forgot the line?** The icon still draws, with a warning that names the line to add.

**In the app**, the shape slide-out on the rail ends with a **+** button, *Shape sets*. It lists each set with its icons. Tick a set and the `shapes` line is written into the file at once, and a row of that set's icons appears under the default shapes; untick it to take the line out. **Undo** on the toast puts it back. Typing an icon name in the text offers it as a completion and writes the `shapes` line for you, and the missing-line warning has a quick fix that adds it.

## Images

An `image` line names a picture file saved beside the diagram: `image crew-board.assets/sketch.webp at: 600 200, size: 250 170`. The reference is a file path relative to the diagram. A web link is not a picture reference: a line naming one, `https://` or any other, is skipped with a warning.

The desktop app and the web editor do not show picture files yet: every `image` line draws there as a plain box marked _image not uploaded_, and nothing breaks. The `dgmo` command draws the picture from the file. An SVG takes `.webp`, `.png`, `.jpg`, `.jpeg`, `.gif` and `.svg` files; a PNG or PDF takes all of them but `.webp`, which shows the box there. A missing file shows the box too. The canvas cannot paste or drop pictures yet; add them as a line in the text.

## Using AI

AI assistants can write and edit the boxes, notes, arrows, lines and text of a whiteboard. They never write pen strokes or images: a stroke's code only comes from drawing it, and an `image` line names a picture file that only you can put beside the diagram.

## Tips

- Leave room between boxes — 60 to 100 pixels reads well.
- An arrow or line end placed inside a shape or a note is attached to it: it is drawn toward the shape's centre and stops at the border, so the head sits on the edge and two connected boxes are joined centre to centre, wherever inside them the ends were dropped. When you move a box by hand in the file, move the ends inside it too.
- A line the reader cannot understand is skipped with a warning; the rest of the board still draws.

## Appearance

| Directive  | Effect                  |
| ---------- | ----------------------- |
| `no-title` | Hide the title line.    |
| `no-notes` | Hide every sticky note. |

Colors come from the active palette — see [Colors](colors.md). Set the palette and light/dark theme at render time with `--palette <name>` and `--theme light|dark|transparent`.

## Next

- **Related:** [`boxes-and-lines`](chart-boxes-and-lines.md) · [`wireframe`](chart-wireframe.md)
- **Then:** [Colors & palettes](colors.md)
