```dgmo
map Plunder Route to the Gulf

tag Port of Call as p
  Home Port red
  Friendly green
  Spanish Prize orange

tag Leg as l
  Outbound blue
  Homeward purple

poi 25.05 -77.35 as nassau label: Nassau, p: Home Port, size: 100
  note Weigh anchor
    Captain sets course at dawn.
poi 23.13 -82.36 as havana label: Havana, p: Spanish Prize, size: 110
  note Plunder the harbour
    Powder Monkey scouts the **gun line**.
poi 23.2 -84.2 as offshore label: Off the Cape
poi 21.7 -85.4 as capesan label: Cabo San Antonio
  note Round the cape
    Navigator reads the trade winds.
poi 20.4 -86.9 as cozumel label: Cozumel, p: Friendly, size: 70
  note Landfall
    Split the treasure here.

route nassau
  -sail west-> havana l: Outbound
  -> offshore l: Outbound
  -round the cape-> capesan l: Outbound
  -> cozumel l: Outbound
```

## Overview

Map diagrams put your data on a **real geographic map** — shaded regions, points of interest, and routes — for anything where *where* is the organizing dimension: data shaded by region, offices and sites pinned as points, voyages and flows drawn between them. Map diagrams are geographic concept maps: highlight or shade political subdivisions, drop points of interest (POIs), and connect them with routes or edges. They're for *sharing a concept* — territories, presence, voyages — not cartography. The map renders at a fixed, auto-fit position (no pan/zoom), and **everything is inferred from the content you reference** — basemap, viewport, projection, and ramp. A bare `map` is already the good-looking map: coastlines, mountain relief on reference maps, region and POI labels, and orientation labels all render by default. v1 boundaries are world countries and US states.

## When to use

- **`map`** — the positions correspond to real places on Earth, and losing the geography would lose the point.
- **[`clock`](chart-clock.md)** — if the question is only *when* ("what time is it for them right now?"), a clock answers it directly. A map answers *where they are*; it grows live time cards as a side channel, not as its subject.
- **[`heatmap`](chart-heatmap.md)** — the rows and columns are named categories and the geography is irrelevant. Conversely, if your rows are states or countries, a grid throws away the adjacency the reader came for — use the map.
- **[`scatter`](chart-scatter.md)** — the two dimensions are just numbers, not latitude and longitude.
- **[`arc`](chart-arc.md)** — the endpoints of your connections are abstract. Use the map when they have real locations.
- **[`body`](chart-body.md)** — you're labeling parts of a person rather than parts of the Earth.

## Syntax

```
map Title

// names the heat-ramp legend
region-heat Output

// choropleth fill
Florida heat: 42
// categorical fill (via a tag alias)
Texas p: Friendly

// a point of interest
poi Tokyo size: 80
// ordered voyage: origin + arrow legs
route Tokyo
  // ~> = arc leg, -> = straight leg
  ~> Singapore
```

The first line declares the chart type and an optional title. **Type `map`, name some places, and you're done** — there is no projection or label directive to set. Cosmetic features are on by default; the only knobs are the bare `no-*` opt-outs in [Turning things off](#turning-things-off).

## How the map is chosen

You never pick a projection — it's inferred from what you reference. The renderer takes the bounding box of everything (valued or tagged regions, POIs, edge endpoints), pads it, and measures the span:

- **US-only** → `albers-usa` (conic; Alaska/Hawaii appear as insets only when you reference them).
- **World-scale**, with or without data → `equirectangular`.
- **A tight cluster or single continent** → `conic-equal-area`.
- **Sub-national US content** → `mercator`.

A map whose content is **entirely US** — including one built from US cities alone — renders as the conventional US states map: every state outlined, even with no data. Canada and Mexico still count as North-American, US-oriented content; a place outside that scope switches to a world/regional frame. The basemap, projection, and US scoping are always inferred from what you name — there is no override.

## Region fill — heat (choropleth)

A subdivision name on its own line with a `heat:` fills it from a single-hue tint ramp. The ramp **auto-fits data-min→data-max** with no zero anchor. Subdivisions with no heat value or tag render as the neutral base.

```dgmo
map World Coffee Production
region-heat Bags (millions)

Brazil heat: 69
Vietnam heat: 29
Colombia heat: 14
Indonesia heat: 12
Ethiopia heat: 8
Honduras heat: 6
India heat: 6
Uganda heat: 6
Mexico heat: 4
Peru heat: 4
```

- `region-heat Label` names the ramp in the legend.
- A trailing color on `region-heat` sets the ramp **hue** — `region-heat Bags (millions) blue` shades blue instead of the default red. Two colors set the low and high ends, and the ramp fades straight from one to the other.
- **Diverging scale** — `scale diverging <mid>` colours regions below `mid` blue and above it red, through a neutral at `mid`. Use it when the values are a change, a gap or a margin, where above and below mean opposite things. `mid` defaults to 0. Two `region-heat` colours replace blue and red (`region-heat Net green purple`).

## Region fill — categorical (tags)

Map diagrams use the universal tag model: declare a `tag` group and apply its alias as a key. The first declared group colours the map automatically — you only need `active-tag` to pick a *different* group (or the heat ramp; see below).

```dgmo
map Asia-Pacific Markets

tag Tier as t
  Developed blue
  Emerging green
  Frontier orange

Japan t: Developed
South Korea t: Developed
China t: Emerging
India t: Emerging
Indonesia t: Emerging
Thailand t: Emerging
Malaysia t: Emerging
Vietnam t: Frontier
Philippines t: Frontier
Bangladesh t: Frontier
```

A region or POI with no value for a declared group still takes one: the entry marked `default`, else the group's **first** entry. With `Leg` declared as `Sail`/`March`/`Row`, every untagged harbor marker is painted `Sail`. The renderer never invents an "untagged" category, so declare that case yourself as the group's first entry:

```dgmo
map Pacific Northwest Sites

tag Status as s
  Untagged gray
  Live green
  Planned blue

poi Spokane s: Live
poi Boise s: Planned
poi Seattle
```

Seattle carries no `s:` value, so it is drawn gray as `Untagged` instead of Live green. Marking an entry `default` (`Planned blue default`) picks a different fallback.

A region can carry **both** a `heat:` and a tag (bivariate). Both are kept as selectable colouring dimensions: the legend shows the heat ramp and each tag group. The heat ramp fills by default whenever any region has a heat value; `active-tag <GroupName>` switches the fill to a tag group instead. The ramp's selectable group name is `Value` (not `Heat` or the displayed `region-heat` label).

### Direct color (highlight one region)

For a quick highlight without declaring a tag group, drop a **trailing color** on the region line. It paints a flat fill, ignores the active colouring dimension, and adds no legend entry — the "just make this one stand out" escape hatch. Use tags when the colors are a legend-worthy category.

```dgmo
map Caribbean Cruise Line

Bahamas blue
Cuba orange
Jamaica green
Dominican Republic red
Haiti purple
```

A direct color wins over both the heat ramp and a tag on the same region. (Put it before any metadata: `Cuba orange heat: 90`.) Using even one direct region colour also disables automatic political colouring across the whole map.

## Points of Interest

```
poi <name | <lat> <lon>> [as <alias>] [<key>: <value>, …]
```

```dgmo
map European Offices

tag Network as n
  Headquarters red

// label defaults to "Paris"
poi Paris
// anchored at Berlin; shows "DACH Region"
poi Berlin label: DACH Region
// positional coords (lat lon), signed
poi 41.9 12.5 as rome
// size: scales the marker area (a data channel)
poi Madrid size: 200
// categorical colour via a tag alias
poi Amsterdam n: Headquarters
// direct marker colour (trailing token)
poi 59.33 18.07 as stockholm teal
```

- **Coordinates are positional** — two leading signed numbers, latitude then longitude. Cities never start with a number, so there's no ambiguity.
- `size:` scales the marker area. `poi-size Label` is parsed but currently does not produce a legend or other visible output.
- A trailing color sets the marker fill directly — `poi Mumbai red` — winning over a tag colour and the default orange; no tag group needed.
- POI properties: `label`, `size`, `clock`, an applied tag alias, and `as`. `style:` is reserved and peeled from the line, but currently has no rendered effect. There are no POI icons in v1.
- Coord-positioned or relabeled POIs take `as <alias>` so routes and edges can reference them; named POIs are referenced by name.

## Live local-time cards

Flag a POI with `clock` and it grows a small card above the marker showing the **current local time** at that place — a live world-clock pinned to the map, for "where is everyone right now" office/team maps. The card reads out the big local time (seconds and am/pm bracketing the hour), a status dot, and the weekday *only* when it differs from the viewer's. Cards tick live in the browser; the CLI and PNG export bake a snapshot of the moment they render.

```dgmo
map Follow-the-Sun Support Desk

hours 9-17
workweek mon-fri

poi San Francisco US-CA clock label: West Coast
poi London clock label: EMEA
poi Singapore clock label: APAC
poi Sydney clock label: Pacific
```

- **`clock` (bare flag)** — the POI's IANA time zone is derived from the gazetteer, so a named city needs no zone. Peel it anywhere on the line (`poi Tokyo clock, size: 80`).
- **`clock: <zone>` (valued)** — names the zone explicitly. **Required for a bare-coordinate pin** (no gazetteer entry to derive from), and an override on a named city. Takes an IANA id (`clock: Asia/Tokyo`) or a fixed offset (`clock: UTC+9`, DST-blind). A zone that contradicts a known city's real zone warns but is honored.
- **`label:` names the office** — a multi-word display name lives on `label:`, not `as` (the map's `as` alias is a single ≤12-char token that doesn't render).
- **`hours 9-17` + `workweek mon-fri`** — header directives that set one availability window applied to every clock pin, each evaluated **in its own local zone**. They drive the status dot and a live status caption such as `3h 12m left` or `Weekend`. Ranges accept `9-17`, `9am-5pm`, or `8:30-5:15`; `workweek` takes `mon-fri` or a list like `mon,wed,fri`. `workweek` needs `hours` to have any effect. A leader connects the card to its marker, and cards near the frame top flip below it.

A bare-coordinate pin needs the valued form to place its zone:

```dgmo
map Field Team Clocks

hours 8-16
workweek mon-fri

// zone from the gazetteer
poi Denver clock
// coord pin — zone required
poi 39.74 -104.98 as field clock: America/Denver
```

## Routes & Connectors

`route <origin>` starts an ordered, auto-numbered voyage; each indented line is an `<arrow> destination` **leg** that continues from the previous stop, using the same indented arrow idiom as a sitemap. The origin must be alone on the `route` line — `route JFK -> LAX` treats the entire remainder as one origin and errors. A leg is an edge: in-arrow text labels it, `width:` sets its thickness, and the arrow glyph sets its requested shape (`-…->` straight, `~…~>` arc). The arrow is required. A tag on a leg colours the leg line; `label:` decorates the destination stop. Repeat the origin as the last destination to close a loop (drawn without a second marker). The origin gets a distinct marker; to size an intermediate stop, declare it as a `poi`.

```dgmo
map South America Tour

route Bogotá
  ~Andes hop~> Lima
  ~down the coast~> Santiago
  ~over the pampas~> Buenos Aires
  ~north again~> São Paulo
  ~home leg~> Bogotá
```

Native `->` edges handle any other connection:

```dgmo
map Asia Trade Hub

// hub/star — indented edges share the source
poi Singapore as hub
  -> Tokyo
  -> Mumbai

// labeled; width = thickness
Mumbai -ships-> Singapore width: 22
```

`~>` curves a single edge. There's no geographic path-finding. When two or more edges share the same endpoint pair, every one is forced curved and fanned apart by 16px regardless of the glyph in source.

### Edge arrows

| Arrow | Meaning |
|-------|---------|
| `A -> B` | Directed, straight. |
| `A ~> B` | Directed, arced. |
| `A -- B` | **Undirected** — a plain link with no arrowhead, for "these two are connected" rather than "this flows to that". |
| `A -label-> B` | Any of the above with an inline label between the dashes (`~label~>` for the arced form). |

Both endpoints must be non-empty; a malformed arrow is an error naming the line.

```dgmo
map Undersea Cable Landings

poi Lisbon
poi Casablanca
poi Dakar

Lisbon -- Casablanca
Casablanca -- Dakar
```

## Labels & Legend

Region and POI labels are **on by default** and render **on the map** (export-safe). Region labels fit themselves automatically: the full name shows when it fits, a US-state two-letter abbreviation is tried when it does not, then a short-hop callout chip and leader may move the label outside the region. POI collisions use a tidy callout column down the margin rather than numbered pins. Markers never move. Narrow embeds (a wide map in a column under ~480px) prefer label abbreviations; relief remains on unless `no-relief` is present.

The only label/legend directives name a channel or attribute the data:

| Directive | Effect |
|-----------|--------|
| `subtitle Text` | A line under the title, smaller than it (what is measured, the units, the period). |
| `footnote Text` | A note under the map for the data source or a credit (`footnote Source: …`); indented lines below it continue the note. Travels with the exported image. |
| `region-heat Label` | Names the region heat-ramp legend. |
| `poi-size Label` | Parsed and stored, but currently has no visible effect. |
| `flow-width Label` | Parsed and stored, but currently has no visible effect. |
| `active-tag Group` | Which tag group leads when several are present. |

## Turning things off

Everything cosmetic is on by default. The only switch is a bare `no-*` opt-out — there are no positive opt-in flags.

| Flag | Turns off |
|------|-----------|
| `no-coastline` | Coastal water-lines. |
| `no-relief` | Mountain-range relief shading. |
| `no-context-labels` | Orientation labels (water bodies + nearby countries). |
| `no-region-labels` | On-map subdivision names. |
| `no-region-heat-value` | The heat value printed under each shaded region (keeps the name). |
| `no-poi-labels` | On-map POI labels. |
| `no-cities` | The subtle reference city dots scattered across the basemap. |
| `no-colorize` | Automatic per-region coloring — forces the plain green-land reference dress. |
| `no-cluster-pois` | POI clustering: coincident markers always fan out instead of collapsing into a count badge. |
| `no-legend` | The whole legend block. |
| `no-title` | The title banner. |

The four basemap flags for a plain, data-journalism look are `no-coastline`,
`no-relief`, `no-context-labels`, and `no-cities`. Rivers and lakes still draw on every map; there is currently no directive that disables them.

## Name Resolution

- Admin units use **ISO 3166** — geometry is keyed by code, so `United States`, `USA`, and `US` all resolve alike.
- Cities use **GeoNames** with alias/accent matching, population ranking, and did-you-mean hints.
- `locale <ISO>` sets a default scope for bare names — a country (`locale US`) or subdivision (`locale US-GA`, which prefers cities in that state). Inferred from content if unset.
- **Disambiguate once:** add a trailing ISO code at first mention — `San Jose CR` (country) or `Portland US-OR` (subdivision) — then use the bare name. Two same-named cities → give each an `as <alias>`.
- The country-vs-state collision (`Georgia` = country `GE` or US state `US-GA`) is resolved by ISO code (`US-GA heat: 5`) or name + scope (`Georgia US heat: 5`).
- **Airport codes:** a three-letter **IATA code** resolves to that airport — `poi JFK`, or `route JFK` followed by an indented `-> LAX` leg — for large international hubs and all US scheduled-commercial airports. Case-insensitive, resolved by code only (not by airport name), and the marker label is the code. A code that is also a city name yields the **city** (the airport is the lower-precedence match); an unknown code suggests the `as <CODE>` coordinates escape.
- Positional coordinates are the escape hatch for anything missing or ambiguous (including forcing an airport over a same-named city: `poi 54.56 55.87 as UFA`).

### Which places are built in

Diagrammo ships its own place list, so a map works offline and draws the same everywhere. It holds:

- **Every country and every US state**, by name or ISO code.
- **US cities** of 50,000 people or more, and every state capital whatever its size.
- **Cities elsewhere** of 500,000 people or more.
- **Every national capital and every first-level regional capital**, whatever its size — the seat of a state, province, region, canton or similar. So `Innsbruck` (Tyrol), `Salzburg`, `Bern` and `Vaduz` resolve although each is under 500,000.
- **Airports** by three-letter IATA code: large international hubs and every US airport with scheduled flights.

Rules that follow from it:

- City data comes from GeoNames, which lists only places of 5,000 people or more. A smaller place is not in the list, even a capital.
- When names are shared, the most-populous place wins and you get a warning. On a map that is otherwise all US, a bare name prefers the US city. To choose, add a code: `poi Santa Fe US-NM` is New Mexico's, while a bare `Santa Fe` on a world map takes the larger one in Argentina. For two same-named places outside the US, use coordinates.
- A small capital never takes an airport code: `poi MAN` is always Manchester airport, not the town of Man.
- The faint orientation dots on the basemap still show only the larger cities (US 50,000+, elsewhere 500,000+). The capitals are there to be named, not to crowd the map.
- To check a name, type it in the editor and use the completion list, or run `dgmo map-search "<place>"`. It prints the exact token to write.

### Places that are not built in — pin them by coordinates

Anything can be pinned by latitude and longitude: a town, a client site, a mountain hut, an oil rig.

```dgmo
map Alpine sites

poi 47.263 11.395 as ibk label: Innsbruck office
poi 47.421 10.985 as zug label: Zugspitze
```

- Write **decimal degrees, latitude first**. North and east are positive; south and west are negative (`poi -33.87 151.21` is Sydney, `poi 40.71 -74.01` is New York).
- **Two or three decimals is enough.** Two places a pin within about 1 km; three within about 100 m.
- Give each pin a short `as <alias>` (one word, at most 12 characters) so you can route to it, and a `label:` for the text on the map.
- **An AI assistant is the quickest way to get the numbers.** Ask it: *"Give me the latitude and longitude of Innsbruck, Austria, in decimal degrees."* Or give it the whole list and ask for DGMO `poi` lines in the form `poi <lat> <lon> as <alias> label: <name>`. Check that each pin lands where you expect, because an assistant can be off by a few kilometres or pick the wrong town of the same name.
- You can also right-click a spot in an online map, which shows the coordinates of that point.
- A coordinate pin has no time zone of its own, so a `clock` on it needs the zone named: `clock: Europe/Vienna`.

## Directives & Reserved Keys

The directive set has no colons, and splits in two.

**Naming intent the renderer can't infer** — `region-heat`, `poi-size`,
`flow-width`, `locale`, `active-tag`, `scale diverging`, plus `hours` and `workweek`
(the clock availability window; `days` is accepted as a spelling of `workweek`).

**Cosmetic opt-outs**, all bare flags — `no-legend`, `no-title`, `no-coastline`,
`no-relief`, `no-context-labels`, `no-region-labels`, `no-region-heat-value`,
`no-poi-labels`, `no-cities`, `no-colorize`, `no-cluster-pois`. See
[Turning things off](#turning-things-off).

`subtitle` and `footnote` work as on every chart type. There is no `caption`
(use `footnote`), no `projection` and no `surface` directive, and the cosmetic
features have no positive opt-in form.

Reserved metadata keys (need colons): `heat`, `size`, `width`, `label`, `style`, `clock`. The numeric channel splits by element kind — regions use `heat:` (choropleth shade), POIs use `size:` (marker area), and edges/legs use `width:` (line thickness). `clock` is unusual — it works bare (a flag, deriving the zone) or valued (`clock: <zone>`).

## Color Validation

All colors — tag values, a direct color on a region or POI, and the `region-heat` ramp hue — use named palette colors only: `red`, `orange`, `yellow`, `green`, `blue`, `purple`, `teal`, `cyan`, `gray`, `black`, `white`. A place literally named for a color keeps it via capitalization (`poi Orange` is the place; lowercase `orange` is the color). The choropleth ramp defaults to red and follows the active palette automatically.

## Appearance

Map opts out of the universal fill family — a map's tint *is* its data, so
`fill-tint` / `fill-solid` / `fill-outline` would fight the choropleth, so each warns and is ignored. The
universal switches it does take:

| Directive | Effect |
| --------- | ------ |
| `no-title` | Hide the title line. |
| `no-legend` | Hide the legend. |

Everything else cosmetic is a map-specific `no-*` flag — see
[Turning things off](#turning-things-off). Colors come from the active palette —
see [Colors](colors.md). Set the palette and light/dark theme at render time with
`--palette <name>` and `--theme light|dark|transparent`.

## Common mistakes

- **Place tokens must resolve.** An unrecognized name is a hard error naming the token, not a silent omission — use the suggested lookup, an ISO code, or coordinates rather than guessing at a spelling.
- **A city is not a region.** Region syntax colors an administrative area; a city is a point of interest and needs the point syntax. Writing a city where a region is expected fails the lookup.
- **Reach for [`heatmap`](chart-heatmap.md) instead** when the geography is incidental and you are really comparing rows against columns.
- Anything that renders but looks wrong: [Troubleshooting](troubleshooting.md) is organised by symptom.

## Next

- **Related:** [`clock`](chart-clock.md) · [`heatmap`](chart-heatmap.md) · [`scatter`](chart-scatter.md) · [`arc`](chart-arc.md) · [`body`](chart-body.md)
- **Then:** [Colors & palettes](colors.md)
