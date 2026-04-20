# Design System — Claude Code Quiz

## Product Context
- **What this is:** Interactive quiz app for developers to test their Claude Code CLI knowledge
- **Who it's for:** Developers from beginner to advanced (pt-BR audience)
- **Space/industry:** Developer tooling education, quiz/challenge apps
- **Project type:** Web app (Next.js, fully client-side, mobile-first)

## Aesthetic Direction
- **Direction:** Industrial/Terminal-Native
- **Decoration level:** Minimal (typography and color carry the identity)
- **Mood:** Feels like Claude Code's own training ground. Sharp, fast, authoritative. Not a LeetCode clone, not a consumer quiz app. The monospace data layer makes scores and timers read like terminal output. The clean grotesque keeps long reading comfortable under time pressure.
- **Design principle:** The timer is always the center of attention. Every visual choice either serves readability under pressure or communicates speed/urgency.

## Typography
- **Display/Hero:** Cabinet Grotesk — strong, wide, weight 900. Owns the onboarding screen and result headlines. The kind of font that makes a product name feel like a command.
- **Body/UI:** Geist — Vercel's own font, built for dev interfaces. Coheres naturally with the Next.js stack. Not Inter (too generic), not system-ui (no identity).
- **UI/Labels:** Geist (same as body, weight 500–600 for labels)
- **Data/Scores/Timer:** JetBrains Mono — all numeric data: countdown, points, question numbers, streaks. Makes the score screen feel like `$ echo score: 1450` not a mobile game. Always use `font-variant-numeric: tabular-nums`.
- **Code:** JetBrains Mono (same as data)
- **Loading:** Google Fonts CDN
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Geist:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
  ```
- **Scale:**
  | Level | Size | Font | Weight |
  |-------|------|------|--------|
  | hero | 48–56px | Cabinet Grotesk | 900 |
  | h1 | 32–42px | Cabinet Grotesk | 800 |
  | h2 | 22–28px | Cabinet Grotesk | 700 |
  | h3 | 18px | Cabinet Grotesk | 700 |
  | body | 14–15px | Geist | 400 |
  | label | 12–13px | Geist | 500 |
  | caption | 11px | Geist | 400 |
  | mono-display | 28–72px | JetBrains Mono | 700 |
  | mono-label | 10–11px | JetBrains Mono | 500–600 |

## Color
- **Approach:** Restrained (1 primary accent + 1 warm highlight + neutrals; color is rare and meaningful)
- **Background:** `#080B14` — deep blue-black, colder and more distinct than a generic dark
- **Surface:** `#0F1220` — cards, modals, inputs
- **Surface 2:** `#1A2035` — option keys, secondary backgrounds, chips
- **Border:** `#2A3050` — all borders and dividers
- **Primary accent:** `#00D1C1` (cyan-teal) — buttons, active states, selected options, focus rings, score highlights. No other developer quiz app uses this. Terminal output vibes without the '90s hacker cliché.
- **Warm highlight:** `#F97316` (orange) — timer warnings, speed bonuses, countdown, urgency states. Nod to Claude's brand warmth.
- **Muted text:** `#8899BB` — secondary labels, placeholders, empty states
- **Body text:** `#C8D4F0` — primary reading text
- **White/Headings:** `#EAEFFB` — headings, names, primary UI text
- **Semantic:**
  - success `#22C55E` — correct answer, score increase
  - warning `#F97316` — timer < 10s, low time remaining (reuses orange)
  - error `#EF4444` — wrong answer, session failure
  - info `#60A5FA` — neutral notifications
- **Dark mode:** This IS the dark mode. Light mode: `bg #F4F6FB`, `surface #FFFFFF`, `border #D0DAF0`, `text #2A3555`, keep accent colors as-is.
- **CSS custom properties:**
  ```css
  :root {
    --bg:        #080B14;
    --surface:   #0F1220;
    --surface2:  #1A2035;
    --border:    #2A3050;
    --muted:     #8899BB;
    --text:      #C8D4F0;
    --white:     #EAEFFB;
    --cyan:      #00D1C1;
    --orange:    #F97316;
    --success:   #22C55E;
    --warning:   #F97316;
    --error:     #EF4444;
    --info:      #60A5FA;
  }
  ```

## Spacing
- **Base unit:** 8px
- **Density:** Comfortable (readable under timer pressure — don't compress)
- **Scale:** 2xs(2px) xs(4px) sm(8px) md(16px) lg(24px) xl(32px) 2xl(48px) 3xl(64px)
- **Component padding:** inputs/buttons 12–16px vertical, 14–20px horizontal
- **Card padding:** 20–24px

## Layout
- **Approach:** Grid-disciplined for gameplay screens (users can't hunt for buttons at 5 seconds remaining), editorial freedom for landing/category screens
- **Grid:** 4 columns mobile → 8 columns tablet → 12 columns desktop
- **Max content width:** 640px (single-column quiz flow), 1100px (leaderboard/category)
- **Border radius:**
  - `--r-sm: 4px` — option key badges, micro chips
  - `--r-md: 8px` — buttons, inputs, cards (default)
  - `--r-lg: 12px` — modal containers, large cards
  - `--r-full: 9999px` — pills, tags, timer bar
  - Rule: no uniform `rounded-xl` on everything. Use the scale. Crisper = more intentional.

## Motion
- **Approach:** Intentional — only transitions that serve the user under time pressure
- **Easing:** enter(`ease-out`) exit(`ease-in`) move(`ease-in-out`)
- **Duration:**
  - micro: 50–100ms (hover states, focus rings)
  - short: 150–200ms (button presses, option selection)
  - medium: 250–350ms (question transitions, card entrance)
  - long: 400–600ms (result screen entrance)
- **Timer bar:** The primary animation. Linear `width` transition (1s per second). Color shifts from `--cyan` → `--orange` when < 10s remaining.
- **Question transition:** Fade + subtle upward translate (16px → 0). Feels like a new command loading.
- **Correct/wrong answer flash:** Border color + background tint, 150ms.
- **No:** spinning loaders, decorative entrance animations, parallax, scroll-driven effects.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-04-19 | Cabinet Grotesk as display font | Strong, wide, weight 900 — gives the product name a command-like presence. Not Inter-thin. |
| 2026-04-19 | Geist as body/UI font | Vercel's own font, coheres with Next.js stack. Developer-native without being generic. Replaces system-ui. |
| 2026-04-19 | JetBrains Mono for ALL numeric data | Makes scores and timer feel like terminal output, not a mobile game. Strong CLI identity. |
| 2026-04-19 | #00D1C1 cyan-teal as primary accent | No developer quiz app uses this. Terminal-authentic without the '90s hacker cliché. Replaces generic indigo-600. |
| 2026-04-19 | #F97316 orange as warm highlight | Timer urgency + speed bonuses. Nod to Claude brand warmth. Creates productive tension with cyan. |
| 2026-04-19 | Crisper border radius scale | sm:4px md:8px lg:12px instead of uniform rounded-xl. More intentional, less bubbly. |
| 2026-04-19 | Grid-disciplined gameplay, editorial landing | Users can't hunt for buttons at 5s remaining. Gameplay = predictable grid. Landing = flexible. |
| 2026-04-19 | Initial design system created | Created by /design-consultation. Aesthetic: Industrial/Terminal-Native. |
