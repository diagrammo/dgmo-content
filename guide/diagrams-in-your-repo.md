# Diagrams in Your Repo

A `.dgmo` file is plain text, so it belongs in version control next to the code it describes. This page covers the practical side of that: where the files go, how to render and check them in CI, and what a reviewer actually sees when a diagram changes in a pull request — including the parts that don't work well yet.

```dgmo
boxes-and-lines From repo to review

.dgmo Source
  -dgmo-> Render Step
  -text diff-> PR Review

Render Step
  -writes-> Committed SVG

Committed SVG
  -image diff-> PR Review
```

## Where the files live

Keep `.dgmo` files next to whatever they document. A diagram that explains the auth service belongs in the auth service's directory, not in a far-away `docs/diagrams/` folder that nobody remembers to update.

```
services/auth/
  auth.dgmo          ← the source of truth, committed
  auth.svg           ← rendered output, committed OR generated
  handler.ts
```

The `.dgmo` source is always committed. The rendered image is a judgement call:

- **Commit the image** when something outside your build has to display it — a GitHub README, a wiki, an issue comment. This is the common case, and it's the only thing that works on GitHub today (see below).
- **Generate it at build time** when the image is only consumed by a site you already build — a docs site, a static site, an internal portal. Then `.svg`/`.png` goes in `.gitignore` and nobody reviews a binary blob.

If you commit images, render them in a pre-commit hook or a CI job rather than by hand. A committed image that has silently drifted from its source is worse than no image at all.

## Rendering from the terminal

One file:

```bash
dgmo services/auth/auth.dgmo -o services/auth/auth.svg
```

Output format comes from the extension you give `-o`: `.svg` produces SVG, `.pdf` produces PDF, anything else produces PNG. `--format svg|png|pdf` sets it when `-o` has no extension. With no `-o` at all, you get `<input>.png` in the current directory.

Several files, or a glob, in one run:

```bash
dgmo 'docs/**/*.dgmo' --format svg
```

Each file is written beside itself: `docs/a/b.dgmo` becomes `docs/a/b.svg`. Quote the glob and `dgmo` expands it, so it behaves the same in every shell and in CI YAML; an unquoted glob that your shell expands works too. `**` matches any depth of folders but skips `node_modules` and `.git` unless the pattern names them. A glob that matches nothing is an error that names it. The format is `--format`, or PNG by default.

With several files, `-o` names a directory, created if it is missing, and each file is written there as `<basename>.<ext>`:

```bash
dgmo docs/*.dgmo -o build/diagrams --format svg
```

If two inputs would write the same output (`a/flow.dgmo` and `b/flow.dgmo` into one directory), `dgmo` refuses before it renders anything.

## Rendering in CI

One command renders everything. Every file is attempted, and any non-zero exit fails the job:

```bash
dgmo '**/*.dgmo' --format svg
```

### Exit codes

| Code | Meaning |
|---|---|
| `0` | Rendered with no diagnostics. |
| `1` | An error. The image written is an error card, or nothing was written. An unreadable input file also exits `1`. |
| `2` | Rendered, but with warnings. Each one is printed as `⚠ Line 5: ...` on stderr. |

With several files the exit code is the worst of the run: `1` if any file failed, else `2` if any warned, else `0`. Each stderr line starts with the file's path.

A warning still draws the diagram, so the image is usable, but a warning is almost always a typo: a stray line the parser didn't recognize, or a place name that matched more than one city. The command above fails on it. To fail only on errors and let warnings through, test for `1` alone:

```bash
dgmo '**/*.dgmo' --format svg; [ $? -ne 1 ] || exit 1
```

### Machine-readable output

`--json` prints the result on stdout:

```bash
dgmo charts/revenue.dgmo --json -o revenue.svg
```

```json
{
  "success": true,
  "output": "/repo/revenue.svg",
  "warnings": ["Line 4: Unexpected line: 'this is junk line'."],
  "chartType": "bar"
}
```

`warnings` appears only when there are some, and the exit code is then `2`. On an error the same shape comes back with `"success": false`, an `"error"` string and the offending `"line"`, no image is written, and the exit code is `1`.

With several files, `--json` prints an array with one entry per file instead:

```json
[
  {
    "input": "charts/revenue.dgmo",
    "output": "/repo/charts/revenue.svg",
    "exit": 2,
    "diagnostics": [
      { "severity": "warning", "message": "Line 4: Unexpected line: 'this is junk line'." }
    ]
  }
]
```

`output` is `null` when nothing was written. A file with an error still gets its error card written, as it does without `--json`.

## Validating in CI or a pre-commit hook

`dgmo validate` checks diagrams without rendering them. It reports every diagnostic a render would, including map places that don't resolve, and writes no files:

```bash
dgmo validate $(find . -name '*.dgmo')
```

```text
charts/revenue.dgmo: ⚠ Line 4: Unexpected line: 'this is junk line'.
maps/route.dgmo: ⚠ Line 4: "Kingston" is ambiguous — resolved to the most-populous match. Set a default with `locale <ISO>` (e.g. `locale US` / `locale US-GA`) to steer it.
Checked 3 files: 0 errors, 2 warnings.
```

Its exit codes are the render's: `0` clean, `1` if any file has an error or can't be read, `2` if there are only warnings. That makes it a one-line pre-commit hook, and a warning fails it, because a warning is almost always a typo you'd rather catch before it lands.

With no file, it reads one diagram from stdin. Add `--json` for a report with one entry per file (`file`, `chartType`, `errors`, `warnings`) and the totals.

From JavaScript, `validate(text)` in `@diagrammo/dgmo` parses without rendering and returns the diagnostics.

## Keep committed images stable

A committed image should change only when the source changes. Pin what the render depends on:

- **`--palette <name>` and `--theme <light|dark|transparent>`** — set them explicitly so every machine renders the same colors. `--palette` beats a `palette` line in the file. See [Colors](colors.md).
- **`--width <px>` and `--height <px>`** — set the canvas size. Most chart types ignore `--height` and derive it from the content.
- **`--now <date-time>`** — pin "now" for `clock` and `countdown` diagrams, for example `--now 2026-01-15T09:00:00Z`. Without it, those images change on every render.

The CLI also reads a diagram from stdin, which suits hooks: `cat auth.dgmo | dgmo -o auth.svg`. With no `-o`, it writes a PNG to stdout.

## Reviewing a diagram in a pull request

Here is the honest tradeoff. A `.dgmo` diff is readable — far more readable than a re-exported binary — but the reviewer is reading text, not looking at the picture.

A diff like this is genuinely reviewable:

```diff
 Gateway -auth-> AuthService
-  AuthService -lookup-> UserDB
+  AuthService -lookup-> UserCache
+  UserCache -miss-> UserDB
```

You can see a cache was introduced without rendering anything, and you can comment on that line the same way you'd comment on code. That's the real win over a binary format, and it's why the source is worth committing whether or not you commit images.

But a diff cannot show you an edge crossing something it shouldn't, a label that no longer fits, or a layout that got worse. For anything where the *picture* matters, the reviewer needs to see the picture. Three things help:

- **Commit the rendered image alongside the source.** GitHub shows before/after for changed images in the Files tab, so the reviewer gets the visual for free. This is the highest-leverage option and the reason most repos commit output.
- **Post a snapshot link in the PR.** `dgmo share <file>` prints a URL that opens the diagram in the online editor, and copies the URL to your clipboard. In CI, add `--no-copy`. Paste the URL into the PR description and any reviewer can see the rendered result without checking the branch out.
- **Render in your docs site preview.** If the diagram lives in a docs site with a deploy preview, the fence is rendered on the preview build and the reviewer looks at the real thing.

## GitHub does not render `.dgmo`

State this plainly, because it's the first thing an engineer runs into: **GitHub renders Mermaid fences natively in Markdown; it does not render DGMO.** A `dgmo` fence in a README shows up as a code block. There is no GitHub-side integration and none is coming from your end — it's a decision only GitHub can make.

The workarounds, in order of how well they work:

1. **Commit a rendered SVG or PNG and reference it from the README.** This is what actually works today, everywhere on GitHub — READMEs, wikis, issues, PR comments. Keep the `.dgmo` source next to it so the diagram is still editable and diffable.

   ```markdown
   ![Auth flow](services/auth/auth.svg)
   ```

   Automate the render step so the image cannot drift from the source.

2. **Use a docs site with a DGMO integration.** If your documentation is published from the repo rather than read on github.com, the fence renders for real. Integrations ship for Astro, Docusaurus, Fumadocs, Nextra, and VitePress, plus a framework-agnostic remark plugin for anything else in that ecosystem. Fences stay as source in the repo and become diagrams on the published site — the best of both.

3. **Read the repo in Obsidian.** The Obsidian plugin renders `dgmo` fences live in Markdown notes, which is useful if your team already keeps engineering notes there.

4. **Snapshot links for one-off review.** `dgmo share` covers the "just look at this real quick" case in a PR comment without committing anything. To keep a diagram in a [space](spaces.md) instead of committing an image, `dgmo put` writes it there, using the space's key in `DGMO_API_KEY`.

There is no way to get a raw `.dgmo` fence rendering on github.com itself. Anyone who tells you otherwise is describing an image that got committed.

## Next

- **Then:** [Exporting diagrams](exporting.md) · [Colors](colors.md) · [How DGMO thinks](how-dgmo-thinks.md)
