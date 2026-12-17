**Beta — expect rough edges and syntax changes.**

```dgmo
qr Guest Wi-Fi
subtitle Welcome aboard the Black Pearl
wifi
  network: Black Pearl Guest
  password: kraken;tide42
footnote Point your phone camera at the code
```

## Overview

A `qr` chart is a printable card holding one QR code: the title, an optional subtitle, the code, the details printed beside it, and an optional footnote. Pick the **kind** (a link, a Wi-Fi network, a contact, an event, a place, or raw text) and fill in its fields. dgmo builds the contents the phone reads. The first line is always `qr`; there is no inference from the content.

## When to use

- **`qr`** — you want a code someone will scan or print: a guest Wi-Fi sign, a business card, a poster for an event, a pin on a map.
- **A share link or a live link** ([Live links](live-links.md)) — a pointer to a diagram. A `qr` card is a printable code with its own contents, not a way to open a diagram.

## Kinds

The second line names the kind, once per file. Its fields sit indented under it, one `field: value` per line. A second kind line is an error.

### link

`link <url>` on one line, no fields. The code holds the address as written. `tel:` and `mailto:` addresses work the same way, and a text message is `sms:<number>`.

```dgmo
qr Treasure Map
subtitle The crew's chart of Skull Island
link https://example.com/skull-island
footnote Scan to open the map
```

### wifi

`network:` is required. `password:`, `security: wpa|none` (default `wpa`) and `hidden: yes` are optional. The code holds `WIFI:T:<WPA|nopass>;S:<network>;P:<password>;;`, and a `\`, `;`, `,`, `"` or `:` in a value is escaped for you. The card prints the network and the password in plain text.

```dgmo
qr Guest Wi-Fi
subtitle Welcome aboard the Black Pearl
wifi
  network: Black Pearl Guest
  password: kraken;tide42
footnote Point your phone camera at the code
```

### contact

Fields: `name:`, `role:`, `org:`, `mobile:`, `phone:`, `email:`, `website:`, `address:`. The code holds a vCard 3.0 card. Without `name:` the title is used as the name. Add `contact-mecard` for the smaller MeCard format, which carries no role or organisation.

```dgmo
qr Captain Anne Bonny
subtitle Quartermaster of the Revenge
contact
  name: Anne Bonny
  role: Quartermaster
  org: Revenge Shipping Co.
  mobile: +1 555 0142
  email: anne@revenge.example
  website: https://revenge.example
direction-lr
```

### event

`when:` is required. It takes a date or a datetime, then optionally `-> <end>`: `2027-04-17 14:00 -> 17:00`, `2027-04-17 -> 2027-04-19`. A date with no time is an all-day event. The other fields are `where:`, `description:`, `every:`, `until:`, `count:` and `tz:`.

- `tz:` is an IANA zone. With it the event lands at the same instant in every calendar. Without it the times are floating: the same wall-clock time wherever you are.
- `every:` takes `day`, `week`, `month`, `month by weekday`, `month by last weekday`, `year` or `N days|weeks|months`.
- `until:` and `count:` end a repeat. Give one, never both.

```dgmo
qr Grog and Shanties Night
subtitle Every second Friday on the Tortuga docks
event
  when: 2027-04-16 19:00 -> 23:00
  where: Tortuga Docks, Pier 7
  description: Bring a mug and a song
  every: month by weekday
  count: 6
  tz: America/New_York
fill-solid
```

### place

Give `at: <lat>, <lng>` or `address:`, one of the two. `at:` opens the phone's own map app. Add `maps-google` or `maps-apple` to open that map instead. An `address:` needs one of the two, because the `geo:` format takes coordinates only.

```dgmo
qr Buried Treasure
subtitle Dig three paces east of the old palm
place
  at: 18.3358, -64.8963
maps-google
footnote Scan for directions to the cove
```

### payload

`payload <text>` on one line, or `payload` alone with the text indented under it, which keeps its line breaks. The code holds the text exactly as written. Use it for contents dgmo has no helper for. A `payload` never mixes with a helper kind.

```dgmo
qr Ship's Code Phrase
payload
  Parley accepted.
  Hoist the black flag at dawn.
no-details
```

## Options

| Option | Effect |
|---|---|
| `subtitle <text>` · `footnote <text>` | The line under the title · the line under the code. Only what you write: dgmo never builds them from the fields |
| `direction-lr` | Side by side: code on the left, details on the right. Stacked (`direction-tb`) is the default |
| `fill-tint` · `fill-solid` · `fill-outline` | The title band: a tint of the primary colour (default), the solid primary colour with white text, or no fill and a primary-coloured frame |
| `no-details` | Leave the printed details off the card |
| `no-title` | Leave the title band off. The title still names the file and, for an event or contact, the code's contents |
| `maps-google` · `maps-apple` | A place opens that map app |
| `contact-mecard` | A contact uses MeCard, not vCard |
| `aspect W:H` | The card's ratio, for an exact paper size such as `aspect 85:55`, a business card |
| `palette <name> [light\|dark]` | The colours |

The details printed follow the kind: a link prints its address without `https://`, Wi-Fi prints the network and the password, a contact prints its numbers, email and website, and an event prints `where:`. A place and a payload print nothing.

## Contrast on dark palettes

The code's dark squares take the palette's text colour and its light squares take the background. On a dark palette dgmo draws the code on a plate in the palette's own light colour, so the code is never printed light on dark. Many scanners cannot read an inverted code. If a palette you embed gives the code under 40% symbol contrast, dgmo warns and draws it anyway.
