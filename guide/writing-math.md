# Writing Math

Wrap math in dollar signs, the way you would in an Obsidian or Markdown note, and Diagrammo draws it as text: `$O(10^4)$` becomes O(10⁴). It works in any text on any chart — node labels, notes, descriptions, titles.

```dgmo
mindmap Sorting Costs

Bubble sort
  worst case $O(n^2)$
Merge sort
  description: extra memory $\approx n$
  always $O(n \log_2 n)$
Brute force search
  $O(10^6) \times O(10^9)$
```

## What you can write

| You write | You see |
| --------- | ------- |
| `$x^2$`, `$x^{n+1}$` | x², xⁿ⁺¹ |
| `$x_2$`, `$a_{ij}$` | x₂, aᵢⱼ |
| `$a \times b$`, `$a \cdot b$`, `$a \div b$`, `$\pm 1$` | a × b, a · b, a ÷ b, ± 1 |
| `$a \le b$`, `$a \ge b$`, `$a \ne b$`, `$a \approx b$` | a ≤ b, a ≥ b, a ≠ b, a ≈ b |
| `$\alpha$`, `$\beta$`, `$\pi$`, `$\Delta$`, `$\Omega$` | α, β, π, Δ, Ω — every Greek letter |
| `$\infty$`, `$\sum$`, `$\int$`, `$\sqrt n$`, `$\partial$` | ∞, ∑, ∫, √n, ∂ |
| `$a \to b$`, `$a \Rightarrow b$`, `$a \Leftrightarrow b$` | a → b, a ⇒ b, a ⇔ b |
| `$90^\circ$`, `$f^\prime$`, `$x_1 \ldots x_n$` | 90°, f′, x₁ … xₙ |
| `$\log n$`, `$\sin x$`, `$\max$` | log n, sin x, max |
| `$v$` | v |

Raised and lowered text covers digits, `+ - = ( )` and most lowercase letters. A capital letter, or a `q`, has no raised form.

## It works in notes and descriptions too

```dgmo
sequence Orbit check

Ground -ping-> Probe
note right of Probe Round trip $\approx 2.6$ s at $3.8 \times 10^5$ km
Probe -pong-> Ground
```

## Dollar signs that are money

A dollar amount stays a dollar amount. Diagrammo only reads `$…$` as math when the opening `$` is followed by a character (not a space), the closing `$` comes right after one, and no digit follows the closing `$`. So `Budget $5 to $10` and `Revenue $2M vs $3M` draw exactly as typed.

## What is not supported

This is math as text, not a full LaTeX typesetter. Fractions (`\frac`), roots over a whole expression, matrices and multi-line equations have no plain-text form. When a span holds one, Diagrammo draws it exactly as you typed it and shows a warning saying which part it could not draw. Write it another way — `$(a+b)/2$` for a fraction — and it draws.

You can always type the characters themselves, too: O(10⁴) works with no dollar signs at all.

## Next

- [How DGMO Thinks](/docs/how-dgmo-thinks) — the ideas every chart shares
- [Writing Dates](/docs/writing-dates) — the date formats every chart reads
