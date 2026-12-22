# Upward Energy — Becoming Superhuman · UXy Design-Stage Input (2026-11-28)

Reviewer: UXy · UX Designer (on the team from design stage per Malik's order, 2026-11-28)
Basis: plan-2026-11-28.md incl. gap-fix (7 tabs locked, Rules & Habits merged). Status of plan at writing: Checky PASS after 11 gap points closed; research not yet built into the app.
Rule: build team follows this at build time; anything it cannot follow comes back to UXy BEFORE build, not after. Final UX review of the finished app is still UXy's, after build.

## 1. Structure — tab order change (flag BEFORE build)

Locked 7 tabs are right in count. Their ORDER in the plan is wrong for daily use. Energy Map at #2 is a learn-once concept page; the daily loop is practise → discipline → food. Build this order:

1. **Today** — the daily home (see §2)
2. **Exercises** — most-used action tab
3. **Rules & Habits** — daily code + habits
4. **Food** — daily reference at meal times
5. **Traditions** — deep reading / reference
6. **Energy Map** — visual concept page (its mini version lives on Today, §2)
7. **Progress** — weekly glance; the streak itself also shows on Today

Mobile tab bar (lesson from QT · Muse Capability review): SHORT labels only — Today, Exercises, Rules, Food, Traditions, Map, Progress. "Rules & Habits" and "Energy Map" are full titles INSIDE the tab, never in the mobile bar (they will truncate). 7 short labels, wrap or compact bar, no horizontal scroll, no "More" menu.

## 2. Today — the whole app lives or dies here

Daily flow must work in seconds, mostly one-handed, often early morning:

- Top order, fixed: (1) header + streak + progress ring "3/7 done", (2) **Urge Protocol quick card — big, high-contrast, 1 tap, always above the checklist** ("Energy spike ho to abhi ye karo" → full steps open instantly; this is an emergency feature, it never scrolls away behind content), (3) checklist grouped **Morning / Day / Evening** (never one flat long list), (4) Teaching of the Day card (short; "poora padho → Traditions" link), (5) mini Energy Map strip (small upward visual; tap → Energy Map tab), (6) evening 1–10 energy rating (big tappable numbers, 1 tap saves).
- Every checklist item: 1-tap tick, touch target ≥44px. Tapping an item's name opens that exercise's detail directly (1 tap from Today to practice instructions).
- First-ever open (Day 1): no zero-everything dashboard — show a welcome line + the first day's checklist pre-filled. (Command-center lesson: empty dashboards confuse.)
- Disclaimer on Today per plan: one small, readable line at the bottom — not a banner pushing the checklist down.

## 3. Exercises — safety and clarity before depth

- Grouped by type with filter chips on top: Breathwork · Root Lock/Bandha · Asanas · Qigong/Taoist · Physical · Meditation. No single long scroll of mixed cards.
- Every card shows BEFORE opening: name, duration, best time of day, level, and a **safety badge when a safety note exists** (inversions, breath retention). Safety note sits ABOVE the steps inside the detail, never after them.
- **Description-only items (vajroli, deer exercise) must look different:** badge "Sirf padho — bina guide ke practice nahi", and NO "Start/Add to Today" button on them. A practice button on a description-only item is a build defect.
- Detail layout: numbered steps, large text (body ≥16px), one idea per line, no wall of text. Add a simple built-in timer for breathwork/meditation items — without it the tab is a book, not a tool.
- Each practicable exercise: "Add to Today" button → appears in Today's checklist (cross-link, same pattern as command-center).

## 4. Traditions — the wall-of-text risk (biggest design danger)

Research depth is the foundation, but pasted whole into tabs it becomes unreadable and the app dies as a reference dump. Mandatory pattern:

- Tradition list first: one card per tradition = name + ONE-line core teaching. Detail opens on tap.
- Every detail (tradition or master) uses ONE template only: **Core teaching / Practice it gives / Source**. Masters: name + kya kaha–kya kiya + named source. Nothing else, no free-form essays.
- Honesty labels as consistent colour chips EVERYWHERE (Traditions, Food, Energy Map, Rules): "Traditional teaching" · "Ancient source" · "Modern revival" · "Modern research". Same colours in every tab.
- Long text rules: short paragraphs, generous spacing, body ≥16px. Depth lives inside details, collapsed by default — list views stay light.

## 5. Food — two lists and a timeline, warning pinned

- Two clearly separated sections: **"Khao — vitality/ojas"** and **"Kam karo / avoid"**, visually distinct. Each item: what it is + why (per tradition) + honesty chip.
- **Medication-interaction warning card PINNED at the top** of Food (ashwagandha/shilajit × thyroid/BP dawai) — not at the bottom where nobody reaches.
- Meal timing shown as a simple visual day-timeline, not a paragraph.

## 6. Rules & Habits — make rules usable, not a lecture

- Each rule/habit = one card: **Kab (when) + Kya (what) + Kisne kaha (source chip)**. Habit cards can carry a tick that links to Today's checklist.
- **Brahma Muhurta must be dynamic:** show "suraj ugne se ~96 minute pehle" computed for the day (approx time shown), NEVER a hardcoded "3 AM". A flat 3 AM on screen contradicts the plan's accuracy fix.
- Urge Protocol full steps live here too (numbered, calm layout) — same content as the Today quick card, one source.

## 7. Energy Map & Progress — visual-first (Malik's standing rule)

- Energy Map: ONE vertical upward visual (root → sacral → solar plexus → heart → throat → third eye → crown), each level tappable → 2–3 lines: "stuck ho to kaisa lagta hai" + "upar le jaane ke liye" + link to the matching exercises (pre-filtered Exercises view). The page IS the diagram; no long text under it. The "Modern research kya kehta hai" honesty box sits here, visually distinct.
- Progress: streak big number first, month view as a simple calendar/heatmap, energy rating as a simple 1–10 line chart. Raw history tables never come first. Missed day = neutral tone, no red guilt styling.

## 8. Look & feel

- Calm, rising-energy feel: light background (morning/outdoor readability), one accent — amber/saffron (rising energy) — deep indigo as secondary. High-contrast dark text. No heavy dark theme as default.
- Visual-first: every tab carries at least one real visual (map diagram, food timeline, progress chart, exercise icons/grouping). No text-only tab ships.
- Hinglish headings where natural (plan's style), body in simple English. Consistent chips, cards and spacing across all 7 tabs — one app, not 7 pages.

## 9. Problems flagged BEFORE build (build team: do not build these in)

1. Plan tab order puts a learn-once page (Energy Map) at #2 and buries daily actions — fixed by §1 order.
2. Long tab names truncate on mobile — short bar labels only (§1).
3. Deep research pasted as essays = unreadable — template + collapsed details (§4) are mandatory, not polish.
4. Safety info after steps, or missing on the card — safety badge on card, note above steps (§3).
5. A practice/start affordance on description-only exercises — forbidden (§3).
6. Hardcoded "3 AM" anywhere on screen — dynamic Brahma Muhurta only (§6).
7. Urge Protocol buried in Rules only — it is a Today-top, 1-tap feature (§2).
8. Zero-state first open — Day-1 pre-filled checklist (§2).
9. Disclaimer as a big top banner pushing daily content down — small bottom line on Today; Exercises/Food keep their planned placements (§2, §5).
10. Progress guilt styling (red missed days, broken-streak shaming) — neutral tone (§7).

## UXy verdict at design stage

Structure and content plan: **sound, with the §1 order change and §§2–7 patterns as build requirements.** No PASS yet — PASS/FAIL applies to the built app at final review. Build team: follow this file; conflicts come back to UXy before build.
