# DESIGN.md — HM4mint · 3b (Lineare Algebra)

## Surface Mode & Usage Scene
- **Mode:** Operate (high-frequency academic task and coursework workspace).
- **Physical scene:** A student working side-by-side with `hm4mint.nrw` (a light academic web portal) and handwritten DIN-A4 exam notes under daylight or desk lighting.
- **Visual world:** Daylight-first Swiss-German academic precision — archival white workspace canvas, quiet cool-neutral sidebar rail, 1px structural hairlines, and Cobalt Blue (`#00549F`) reserved strictly for active state, links, and focus.

## Color Tokens

### Light (Default)
- `--bg`: `#ffffff` (workspace canvas)
- `--surface`: `#f7f8fa` (navigation rail & subtle row hover)
- `--surface-hover`: `#f1f3f6`
- `--border`: `#e4e7ec` (1px structural hairlines)
- `--border-strong`: `#cfd5de` (section rules & control borders)
- `--text`: `#101828` (primary ink)
- `--text-secondary`: `#475467` (metadata, descriptions)
- `--text-muted`: `#667085` (quiet labels & inactive controls)
- `--accent`: `#00549f` (cobalt blue — active tabs, links, focus ring)
- `--ok`: `#067647` (completed tasks, ≥ 80 % Zulassung achieved)
- `--warn`: `#b54708` (flagged for repetition)
- `--danger`: `#b42318` (destructive reset confirmation)

### Dark (Optional — Graphite Ink)
- `--bg`: `#111214`
- `--surface`: `#17191c`
- `--surface-hover`: `#1f2227`
- `--border`: `#262a31`
- `--border-strong`: `#363c46`
- `--text`: `#f2f4f7`
- `--text-secondary`: `#a6b0bf`
- `--text-muted`: `#828d9e`
- `--accent`: `#58a6ff`
- `--ok`: `#3fb950`
- `--warn`: `#d29922`
- `--danger`: `#f85149`

## Typography & Layout Discipline
- **Font stack:** System UI sans (`ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI Variable", "Segoe UI", Roboto, sans-serif`) for all UI chrome and task copy; monospace (`ui-monospace, "Cascadia Code", "SFMono-Regular", Menlo, Consolas, monospace`) strictly for chapter codes, ZP codes, formulas, and numeric readouts.
- **Numeric alignment:** `font-variant-numeric: tabular-nums` on all percentages, task fractions, deadlines, and table columns.
- **Hierarchy without card-itis:** No top KPI hero card grid, no duplicate part switchers, no bordered pill-button rows, and no nested cards. Progress sits inline in the page header; ZP sections use typographic section rules and flat hairline rows; video lists indent cleanly underneath without nested boxes.
