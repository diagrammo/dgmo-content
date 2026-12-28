```dgmo
sitemap Pirate Bay Trading Co.

tag Access
  Public green
  Crew Only blue
  Captain red

tag Page
  Landing purple
  Form orange
  Content cyan

Home Access: Public, Page: Landing
  -shop-> Shop
  -join-> Enlist
  -sign in-> Login
  -raids-> Raid Calendar
  -> [Port Market]

[Port Market]
  Shop Access: Public, Page: Content
    -buy-> Checkout
  Checkout Access: Crew Only, Page: Form
    -purchased-> Ship Log

[Account]
  Enlist Access: Public, Page: Form
    -enlisted-> Ship Log
  Login Access: Public, Page: Form
    -welcome aboard-> Ship Log
    -forgot-> Reset Password
  Reset Password Access: Public, Page: Form
  Change Password Access: Crew Only, Page: Form
  Ship Log Access: Crew Only, Page: Content
    -voyage-> Raid Calendar

[Raid Planning]
  Raid Calendar Access: Crew Only, Page: Content
    -book-> Schedule Raid
    -view-> Treasure Map
  Schedule Raid Access: Captain, Page: Form
  Treasure Map Access: Captain, Page: Content
```

## Overview

A sitemap lays out the pages of a site and the links between them — for planning site structure and navigation before or during a build. Indentation defines the parent-child relationship between pages. Pages can be grouped into containers, connected with arrows, and annotated with metadata and color-coded tag groups, so things like access level per page read at a glance.

## When to use

- **`sitemap`** — the boxes are actual pages a visitor can navigate between, and you care how they link.
- **[`mindmap`](chart-mindmap.md)** — the branches are just topics or ideas, with no navigable structure implied.
- **[`wireframe`](chart-wireframe.md)** — you want to show what's on *one* page rather than which pages exist.
- **[`treemap`](chart-treemap.md)** — the nesting is proportion of a total rather than navigation.

## Syntax

```dgmo
sitemap Site Title

Page Name
  Child Page
    Grandchild Page
```

## Settings

| Key            | Description                                   | Default  |
| -------------- | --------------------------------------------- | -------- |
| `chart`        | Must be `sitemap`                             | —        |
| `direction-tb` | Top-to-bottom layout (omit for left-to-right) | off (LR) |

## Pages

Each line of text creates a page node. Indentation creates child pages:

```
Home
  About
  Products
    Enterprise
    Starter
  Contact
```

## Groups (Containers)

Use `[Group Name]` to create a visual container that groups its children:

```
Home
  [Product Section]
    Products
    Pricing
    Demo

  [Support Section]
    Help Center
    Documentation
```

Containers render as labeled boxes that hold their pages. They can have their own metadata. Down is order, across is choice: the pages stack down inside the box, and a container nested in a container sits under the parent's pages, side by side with its siblings.

### Pages in order — `steps`

Add the bare word `steps` to a container when its pages come in order. They are numbered and joined by bold arrows, so the main path needs no written arrows:

```
[Checkout] steps
  Cart
  Payment
    -declined-> Cart
  Confirmation
```

Arrows you do write, like `declined`, stay dashed.

### A fork

Nest containers in a `steps` container to show a choice after the last step. Each branch can be `steps` too:

```
[Purchase] steps
  Pick Seat
  Guest Or Member
    -member-> Member Payment
    -guest-> Guest Payment
  [Member] steps
    Member Payment
    Member Receipt
  [Guest] steps
    Guest Payment
    Guest Receipt
```

### Pages on every page — `global`

Add the bare word `global` to a page or a container that every page links to: a logout, a sign-in, an account bar. Those pages draw together in one box titled "On every page", apart from the tree, so you never write an arrow from each page:

```
Home
[Shop]
  Catalog
  Cart
Login global
Logout global
```

### A page that links to many

Point one arrow at a container. It means "links to every page in it", and it replaces an arrow to each page:

```
[My Tickets]
  Tickets Home
    -> [Actions]
  [Actions]
    Forward
    Sell
    Donate
```

## Arrows

Add arrows between pages using `->` syntax indented under a page:

```
Home
  -> Products
  -explore-> Blog
Products
  Pricing
    -upgrade-> Enterprise
```

- `-> Target` — plain arrow
- `-label-> Target` — labeled arrow

## Metadata

Add key-value pairs indented under a page:

```
Home
  status: Live
  owner: Marketing

Products
  status: Draft
  owner: Product Team
```

Metadata renders as secondary text on the page card. For concise entries, put metadata on the same line as the page name:

```dgmo
sitemap

tag Status
  Live green
  Draft orange

tag Owner
  Marketing blue
  Product Team purple

Home status: Live, owner: Marketing
Products status: Draft, owner: Product Team
```

Same-line keys must be declared tags, as above.

## Descriptions

Add a description to any page using the `description` keyword (indented) or same-line metadata:

```
// Same-line metadata form
Pricing description: Compare plans and features

// Indented keyword form (colon required; bare "description" is deprecated)
Dashboard
  description: Full overview of crew activity and orders
  My Orders
```

Descriptions render as secondary text on the page card. The indented form must come before child pages. Multiple `description` lines accumulate into a multi-line description.

## Node Colors

Append a color name (lowercase) after a page name. For a group, the color goes after the closing bracket, as on every chart type; inside the brackets is name text:

```
Home blue
[Admin Section] red
  Dashboard
  Settings
```

## Tag Groups

Define color-coded tags for metadata values. Tag groups must appear before page content:

```dgmo
sitemap Company Site

tag Status
  Live green
  Draft yellow
  Deprecated red

tag Owner
  Marketing blue
  Engineering purple

Home
  status: Live
  owner: Marketing
```

- `tag GroupName` starts a tag group
- When a tag group is active, pages are colored by their matching tag value
- Click a tag group pill to activate it; click the eye icon to toggle that metadata's visibility on cards

## Direction

The default layout is left-to-right. Add `direction-tb` to switch to top-to-bottom:

```dgmo
sitemap
direction-tb

Home
  Pricing
```

## Collapse / Expand

In the app, click a page or group that has children to focus it. Click again to collapse its subtree — a "+N" label shows how many nodes are hidden. Click once more to expand.

Keyboard: Tab to focus a node, Enter or Space to toggle.

## Comments

```
// This line is ignored by the parser
```

## Complete Example

```dgmo
sitemap The Salty Compass

tag Auth
  Public green
  Crew Only blue

tag Status
  Live cyan
  Coming Soon yellow

Home Auth: Public, Status: Live
  -shop-> Shop
  -voyages-> Upcoming Voyages
  -join crew-> Sign Up
  -sign in-> Login

[Ship Store]
  Shop Auth: Public, Status: Live
    -> Eye Patches
    -> Flags & Banners
  Eye Patches Auth: Public, Status: Live
    -add to chest-> Cart
  Flags & Banners Auth: Public, Status: Coming Soon
    -add to chest-> Cart
  Cart Auth: Public, Status: Live
    -checkout-> Checkout
  Checkout Auth: Crew Only, Status: Live
    -done-> My Orders

[Voyages]
  Upcoming Voyages Auth: Public, Status: Live
    -details-> Voyage Detail
  Voyage Detail Auth: Public, Status: Live
    -enlist-> Sign Up

[Crew Quarters]
  Login Auth: Public, Status: Live
    -welcome aboard-> Dashboard
    -new pirate-> Sign Up
  Sign Up Auth: Public, Status: Live
    -welcome aboard-> Dashboard
  Dashboard Auth: Crew Only, Status: Live
    -> My Orders
  My Orders Auth: Crew Only, Status: Live
    -reorder-> Shop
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

## Next

- **Related:** [`mindmap`](chart-mindmap.md) · [`wireframe`](chart-wireframe.md) · [`treemap`](chart-treemap.md)
- **Then:** [Colors & palettes](colors.md)
