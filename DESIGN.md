# DESIGN.md — Blueward IT Design System (BDS) v2.2

> Single Source of Truth (SSOT) for AI coding agents building Blueward IT, SAP Clean Core, and AIOps / Sentinel applications.

## 1. Visual Theme & Philosophy
- **Identity**: Enterprise IT & SAP Clean Core Design System — **Quiet Chrome** (calm neutral frames) paired with **Richness in Data & State** (crisp Electric Blue primary actions and high-signal status indicators).
- **Dual Mode**: High-clarity Light Canvas (`#F8FAFC` / `#FFFFFF`) and Deep Sapphire Dark (`#060B18` / `#0B132B`).
- **Component-First (`zeroRawHtml`)**: Always prefer `blueward-it-design-system` React components over raw HTML elements.

## 2. Color Palette & Roles

| Semantic Role | Light Mode | Dark Mode (Sapphire Ops) | Tailwind / CSS Token |
| :--- | :--- | :--- | :--- |
| **Canvas (Bg)** | `#F8FAFC` | `#060B18` | `bds.surface.canvas` / `dark-canvas` |
| **Surface (Card)** | `#FFFFFF` | `#0B132B` | `bds.surface.card` / `dark-card` |
| **Surface Elevated** | `#F1F5F9` | `#111C3D` | `bds.surface.muted` / `dark-elevated` |
| **Border / Divider** | `#E2E8F0` | `#1C284E` | `bds.border.DEFAULT` / `dark` |
| **Primary Brand** | `#0066FF` | `#0066FF` | `bds.primary.DEFAULT` (`--bds-primary`) |
| **Primary Hover** | `#0052CC` | `#1D4ED8` | `bds.primary.600` / `700` |
| **Cyan Accent** | `#00C2FF` | `#38BDF8` | `bds.cyan.DEFAULT` / `400` |
| **Editorial Highlight** | `#FF6F1E` | `#CE500A` | `bds.editorial.marker` / `sienna` |

- **Theme Presets**: `sapphireOps` (default), `sentinelCyber`, `sapHorizon`, `darkVoid` — switch via `BdsThemeProvider` / `applyTheme` (zero-rerender CSS variables).

## 3. Typography Rules
- **UI Sans**: `"Pretendard Variable"`, `Pretendard`, `-apple-system`, `BlinkMacSystemFont`, `system-ui`, `Roboto`, `sans-serif`.
- **Mono (Logs/Codes/KPI)**: `JetBrains Mono`, `Consolas`, `monospace`.

| Level | Size / Weight | Tracking / Leading | Rule |
| :--- | :--- | :--- | :--- |
| **Page / Object Header** | `22px–28px` / `700` | `-0.025em` / `1.25` | Sentence case, clean hierarchy |
| **Section Heading** | `15px–17px` / `600` | `-0.015em` / `1.35` | Paired with 1px divider |
| **Body / Table Cell** | `13px–14px` / `400–500` | `normal` / `1.5` | Dense enterprise readability |
| **Caption / Label** | `12px` / `500` | `0.01em` / `1.3` | Avoid excessive `tracking-widest uppercase` |
| **KPI / ABAP / Timestamps** | `13px–14px` / `500–600` | `tabular-nums` | Always `font-mono tabular-nums` |

## 4. Component Priority Mapping (`zeroRawHtml`)
Import from `blueward-it-design-system`:

| Never Use Raw | Always Use BDS Component | Notes |
| :--- | :--- | :--- |
| `<button>` | `BdsButton` | Electric/Sapphire/Ghost variants |
| `<input>` / F4 search | `BdsInput`, `BdsValueHelp`, `BdsCheckbox`, `BdsSwitch`, `BdsSlider` | Includes SAP F4 ValueHelp |
| `<select>` | `BdsSelect`, `BdsDropdownMenu`, `BdsDateRangePicker` | Keyboard accessible |
| `<table>` | `BdsDataTable`, `BdsCrudTable`, `BdsTelemetryTable` + `BdsPagination` | Sorting, paging, mobile scroll |
| `<dialog>` / modal | `BdsModal`, `BdsSlideOverDrawer`, `BdsRcaDrawer` | Mobile bottom-sheet & WAI-ARIA |
| `alert()` / toast | `BdsToastProvider` + `useBdsToast`, `BdsMessageStrip`, `BdsIncidentBanner` | Non-blocking feedback |
| Hover `title="..."` | `BdsTooltip` | Keyboard + focus accessible |
| Layout / Shell | `BdsAppShell`, `BdsSplitPane`, `BdsGrid`/`BdsGridCol`, `BdsTabs`, `BdsCard` | Mobile drawer + responsive stack |
| Monitoring / SAP | `BdsObjectHeader`, `BdsFilterBar`, `BdsProcessTimeline`, `BdsStatCard`, `BdsStatusBeacon`, `BdsMetricGauge`, `BdsNodeMonitorCard`, `BdsLogConsole`, `BdsCodeDiff`, `BdsRadarSkeleton` | Domain-specific primitives |

## 5. Layout & Spacing Principles
- **Grid Scale**: Strict 8-point / 4px rhythm (`gap-2`, `gap-4`, `p-4`, `p-6`). No arbitrary pixel paddings.
- **Border Radius**: `var(--bds-radius, 10px)` (`rounded-bds`) for cards/inputs, `20px` (`rounded-bds-pill`) for pills.
- **Single-Level Surfaces**: Use 1px dividers (`border-slate-200` / `border-[#1C284E]`) to partition panels instead of nested card stacking.

## 6. Depth & Elevation
- **Tactile Card**: `shadow-bds-tactile` (`0 1px 2px rgba(6,11,24,0.06), 0 1px 3px rgba(6,11,24,0.04)`) + `1px` hairline border.
- **Overlays**: Crisp shadow with `1px` border; zero neon outer blur.

## 7. Responsive Behavior (Mobile-First)
- **AppShell**: Persistent sidebar on `>= 1024px` (`lg`), slide-in mobile navigation drawer with hamburger trigger on `< 1024px`.
- **Modals**: Bottom-sheet on `< 640px` (`items-end sm:items-center`, `rounded-t-2xl sm:rounded-2xl`, `max-h-[92dvh] overflow-y-auto`).
- **SplitPane**: Vertical stack on `< 768px`, pointer-drag resize on desktop.
- **Tables & Tabs**: Horizontal scroll containers (`overflow-x-auto`) with hidden scrollbar where appropriate; never cause horizontal body overflow.

## 8. Do's and Don'ts (Unslop Rules)
- **DO** keep navigation, headers, and table chrome quiet neutral; reserve `#0066FF` for primary CTAs and active selection.
- **DO** use `16px` (`1.5px` stroke) Lucide icons strictly for functional actions/states.
- **DO** enforce `tabular-nums` on all KPI numbers, costs, latencies, and timestamps.
- **DON'T** use raw HTML `<table>`, `<button>`, `<input>`, `<dialog>` when a `Bds*` component exists.
- **DON'T** use purple/rainbow gradients, neon drop-shadows, decorative emojis (`✨`, `🚀`, `🔥`), or unprompted `Tactical` jargon.
- **DON'T** add `animate-pulse` to ordinary badges or logos; reserve pulsing strictly for genuine Critical Alert beacons (`BdsStatusBeacon`).
