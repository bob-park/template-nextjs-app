# Kraken Theme (A · Minimal) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the template a Kraken-style look: daisyUI `light` / `dark` themes overridden with the Kraken tokens, and the shell screens (Header, home, Footer, not-found, forbidden) rebuilt as the "A · minimal" mockup.

**Architecture:** Tokens live only in `src/app/globals.css` (`@plugin "daisyui/theme"` + Tailwind `@theme`). Components use daisyUI classes and theme-token utilities, never hex values. Both switchers render through one shared `SegmentedControl`. All visible copy comes from `messages/{ko,en}.json`.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind 4, daisyUI 5, next-intl v4, `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-11-23-kraken-theme-design.md` (mockup: `.superpowers/brainstorm/23105-1795397318/content/shell-variants.html`, variant A).

## Global Constraints

- No hex colors and no `rounded-full` on buttons in components. Colors come from daisyUI tokens (`primary`, `neutral`, `base-*`, `success`).
- No new dependencies. No test runner exists; each task is checked with `yarn lint`, `yarn build`, and the browser steps in Task 5.
- Conventions: `docs/agents/conventions/react-sections.md` (section comments), `classnames` for conditional classes, props `Readonly<{...}>`, `'use client'` only where state / handlers are needed.
- Read `node_modules/next/dist/docs/01-app/01-getting-started/13-fonts.md` before the font step.
- Work on `main`. Do not commit; the user commits on request.
- Deviation from the spec, decided here: the dark-only link color `#a78bfa` is **not** added. Variant A has no link-colored text (the avatar uses `bg-primary` + `text-primary-content`), so every purple stays inside the documented scale.

## Review Focus

1. **No user name** (`getUserinfo()` returns `undefined` or a user without `name`): the Header renders without the avatar / name block and does not throw.
2. **Unknown `theme` cookie value** (e.g. `blue`): treated as `light`; exactly one theme radio has `aria-checked="true"`.
3. **Long user name / narrow viewport (375px)**: the name truncates, the header wraps, no horizontal scroll.
4. **English copy is longer than Korean**: header and hero don't overflow in `en`.
5. **Dark theme**: secondary text (`text-neutral`) and the segmented control stay readable on `#101114`.

Each of these is checked in Task 5.

---

### Task 1: Theme tokens and font

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `docs/agents/libs/tailwind-daisyui.md`

**Interfaces:**
- Produces: daisyUI themes `light` (default) and `dark` with the Kraken values; Tailwind utilities `shadow-subtle`, `shadow-micro`; `font-sans` = IBM Plex Sans.

- [ ] **Step 1: Override the daisyUI themes in `globals.css`**

Add two `@plugin "daisyui/theme"` blocks after `@plugin 'daisyui'`. `light`: `name: "light"; default: true; color-scheme: light;`. `dark`: `name: "dark"; prefersdark: false; color-scheme: dark;`. Values:

| Variable | light | dark |
| --- | --- | --- |
| `--color-base-100` | `#ffffff` | `#101114` |
| `--color-base-200` | `#f6f6f8` | `#17181d` |
| `--color-base-300` | `#dedee5` | `#2c2d36` |
| `--color-base-content` | `#101114` | `#f3f3f6` |
| `--color-primary` / `--color-primary-content` | `#7132f5` / `#ffffff` | same |
| `--color-secondary` / `--color-secondary-content` | `#5741d8` / `#ffffff` | `#855bfb` / `#ffffff` |
| `--color-neutral` / `--color-neutral-content` | `#686b82` / `#ffffff` | `#9497a9` / `#101114` |
| `--color-success` / `--color-success-content` | `#149e61` / `#ffffff` | same |
| `--radius-field` / `--radius-box` / `--radius-selector` | `0.75rem` / `1rem` / `0.5rem` | same |
| `--depth` / `--noise` | `0` / `0` | same |

Leave accent / info / warning / error at daisyUI defaults.

- [ ] **Step 2: Register shadows and the font family in a Tailwind `@theme` block**

`--shadow-subtle: 0 4px 24px rgba(0,0,0,0.03);` `--shadow-micro: 0 1px 4px rgba(16,24,40,0.04);` `--font-sans: var(--font-plex), 'Helvetica Neue', Helvetica, Arial, sans-serif;`

- [ ] **Step 3: Load IBM Plex Sans in `layout.tsx`**

`IBM_Plex_Sans` from `next/font/google`, `weight: ['400','500','600','700']`, `subsets: ['latin']`, `variable: '--font-plex'`, `display: 'swap'`. Put the variable class on `<html>`; on `<body>` add `flex min-h-screen flex-col bg-base-100 text-base-content font-sans` (keep `relative`, drop `size-full`).

- [ ] **Step 4: Add one line to `tailwind-daisyui.md`**

"Theme tokens (Kraken palette, radius, shadows, font) are defined once in `src/app/globals.css`; components never hard-code hex colors. Source: `docs/design/kraken-design.md`."

- [ ] **Step 5: Verify**

Run: `yarn lint && yarn build`
Expected: both exit 0. Then `command grep -rl '7132f5' .next/static` (or the oklch/hex form the build emits) lists at least one CSS chunk.

---

### Task 2: Messages and switchers

**Files:**
- Modify: `messages/ko.json`, `messages/en.json`
- Create: `src/shared/components/segmented/SegmentedControl.tsx`
- Modify: `src/shared/components/i18n/LanguageSwitcher.tsx`
- Modify: `src/shared/components/theme/ThemeSwitcher.tsx`

**Interfaces:**
- Produces: message keys below; and

```ts
// 'use client'
interface SegmentedOption<T extends string> { value: T; label: string }
interface SegmentedControlProps<T extends string> {
  label: string;                 // aria-label of the radiogroup
  options: SegmentedOption<T>[];
  value: T;
  disabled?: boolean;
  onChange: (value: T) => void;
}
export default function SegmentedControl<T extends string>(props: Readonly<SegmentedControlProps<T>>): JSX.Element
```

- [ ] **Step 1: Add message keys (keep `metadata`)**

| Key | ko | en |
| --- | --- | --- |
| `common.appName` | `Template` | `Template` |
| `common.logout` | `로그아웃` | `Log out` |
| `common.back` | `돌아가기` | `Go back` |
| `language.label` | `언어` | `Language` |
| `theme.label` | `테마` | `Theme` |
| `theme.light` | `라이트` | `Light` |
| `theme.dark` | `다크` | `Dark` |
| `home.badge` | `로그인됨` | `Signed in` |
| `home.title` | `Next.js 템플릿` | `Next.js template` |
| `home.description` | `OAuth 2.0 로그인, 다국어, 테마 전환이 설정된 시작점입니다. 이 화면을 지우고 앱을 만들기 시작하세요.` | `A starting point with OAuth 2.0 login, i18n, and theme switching set up. Delete this screen and start building your app.` |
| `home.toastButton` | `토스트 띄우기` | `Show a toast` |
| `home.toastMessage` | `토스트 예시입니다.` | `This is a sample toast.` |
| `footer.copyright` | `© {year} Template` | `© {year} Template` |

- [ ] **Step 2: Implement `SegmentedControl`**

`role="radiogroup"` + `aria-label={label}` container (`inline-flex gap-0.5 rounded-[10px] bg-base-200 p-[3px]`); each option is a `<button type="button" role="radio" aria-checked={active}>` with `min-h-8 rounded-lg px-2.5 text-xs font-semibold`, active = `bg-base-100 text-base-content shadow-micro`, inactive = `text-neutral hover:text-base-content`. `disabled` adds `pointer-events-none opacity-60`. Clicking the active option does not call `onChange`.

- [ ] **Step 3: Rebuild `LanguageSwitcher` on `SegmentedControl`**

Options from `SUPPORTED_LOCALES` / `LOCALE_META[locale].label`; `label={t('label')}` from `useTranslations('language')`; keep the `useTransition` + `setLocale` flow, pass `disabled={isPending}`.

- [ ] **Step 4: Rebuild `ThemeSwitcher` on `SegmentedControl`**

Props stay `{ current: Theme }`. Options `light` / `dark` labelled `t('light')` / `t('dark')` from `useTranslations('theme')`; `label={t('label')}`. After `await setTheme(theme)` call `router.refresh()` inside `useTransition` so the theme applies without a reload; `disabled` while pending.

- [ ] **Step 5: Verify**

Run: `yarn lint && yarn build`
Expected: both exit 0.

---

### Task 3: Shell screens

**Files:**
- Modify: `src/app/_layouts/Header.tsx`, `src/app/_layouts/Contents.tsx`, `src/app/_layouts/Footer.tsx`
- Modify: `src/app/page.tsx`, `src/app/not-found.tsx`, `src/app/forbidden.tsx`
- Modify: `src/domain/users/components/UserAvatar.tsx`

**Interfaces:**
- Consumes: Task 1 tokens / utilities; Task 2 message keys, `LanguageSwitcher`, `ThemeSwitcher`.

- [ ] **Step 1: Make `UserAvatar` usable from a Server Component and themed**

Add `'use client'` (it uses `useState`). Fallback circle: `bg-primary text-primary-content font-bold` instead of `bg-black` / `text-white`.

- [ ] **Step 2: Header**

Server Component. `getTranslations('common')`. Layout: `flex flex-wrap items-center justify-between gap-4 border-b border-base-300 px-6 py-3`.
- Left: logo — `<span aria-hidden>` square `size-7 rounded-lg bg-primary` + `t('appName')` (`text-lg font-bold tracking-tight`).
- Right (`flex flex-wrap items-center gap-3`): `<LanguageSwitcher />`, `<ThemeSwitcher current={theme} />`, user block, logout.
- `theme`: cookie value `'dark'` → `'dark'`, anything else → `'light'`.
- User block only when `userinfo?.name` is non-empty: `<UserAvatar size="md" username={name} src={userinfo.image} />` + name (`max-w-40 truncate text-sm font-medium`).
- Logout: `<a className="btn btn-ghost btn-sm" href="/logout">{t('logout')}</a>` (plain `<a>`: `/logout` is a route handler).

- [ ] **Step 3: Contents and Footer**

`Contents`: `<main className="w-full flex-1">`. `Footer`: Server Component `<footer>` with `flex flex-wrap justify-between gap-2 border-t border-base-300 px-6 py-4 text-sm text-neutral`; left `t('copyright', { year: new Date().getFullYear() })` from `getTranslations('footer')`, right `v{version}` with `version` imported from the root `package.json`.

- [ ] **Step 4: Home hero**

Keep `'use client'` and the `ToastContext` push. `useTranslations('home')`. Container `mx-auto max-w-2xl px-6 py-24 text-center`: `<span className="badge badge-success badge-soft">{t('badge')}</span>`, `<h1>` (`mt-4 text-4xl font-bold leading-[1.17] tracking-[-1px] sm:text-5xl`), `<p className="mt-4 text-neutral">`, `<button className="btn btn-primary mt-6" onClick={() => push(t('toastMessage'), 'info')}>{t('toastButton')}</button>`.

- [ ] **Step 5: not-found and forbidden**

Button class `btn btn-primary px-10` (remove `btn-info rounded-full text-white`); label `t('back')` from `useTranslations('common')`. Lottie unchanged.

- [ ] **Step 6: Verify**

Run: `yarn lint && yarn build`
Expected: both exit 0. `command grep -rnE '#[0-9a-fA-F]{6}|rounded-full' src/app` returns nothing new (only `UserAvatar`'s circle uses `rounded-full`, outside `src/app`).

---

### Task 4: Docs that describe the changed UI

**Files:**
- Modify: `docs/agents/ui-testing.md` (Known issues, Web notes, report example)
- Modify: `docs/ui-scenarios/01-auth-redirect.md`, `02-logout.md`, `03-theme.md`, `05-not-found.md`

- [ ] **Step 1: `ui-testing.md`**

Remove both "Known issues" bullets (ThemeSwitcher now exposes `aria-checked`; `logout` / `돌아가기` are messages) and the section heading if empty; drop "ThemeSwitcher: buttons lack aria-checked" from the report example (use a neutral placeholder); in Web notes say the current theme can be read from the `Theme` radiogroup or `<html data-theme>`.

- [ ] **Step 2: Scenarios**

- 01: step-4 expectation → the header shows the avatar and the user's non-empty name (no `username:` label).
- 02: click the link `로그아웃` / `Log out` (`common.logout`).
- 03: click radio `다크` / `Dark`, then `라이트` / `Light` (`theme.dark`, `theme.light`); expect `aria-checked=true` on the chosen radio **and** `<html data-theme>` to match; theme applies without reload; remove the "Accessibility issues to record" section.
- 05: button `돌아가기` / `Go back` (`common.back`); remove the hard-coded-string issue.

- [ ] **Step 3: Verify**

Run: `command grep -rn 'username:\|hard-coded\|no `role="radio"`' docs/agents/ui-testing.md docs/ui-scenarios`
Expected: no matches.

---

### Task 5: Browser check and UI review

**Files:** none (fix findings in the files above).

- [ ] **Step 1: Ask the user for the test account** (rules in `docs/agents/ui-testing.md`). Without one, record the logged-in checks as `UNVERIFIED` and say so.

- [ ] **Step 2: Run the app and check with `agent-browser`** (session per `ui-testing.md`), in light / dark × ko / en:
  - hero button is purple with 12px radius: `eval "getComputedStyle(document.querySelector('.btn-primary')).borderRadius"` → `12px`;
  - `document.documentElement.dataset.theme` and the theme radios' `aria-checked` agree after each switch, with no reload;
  - screenshots of home and `/__ui-test-not-found` in each combination.

- [ ] **Step 3: Review Focus checks**
  1. `agent-browser cookies set theme blue` → reload → `light` radio checked, page light.
  2. `agent-browser set viewport 375 800` → no horizontal scroll (`document.documentElement.scrollWidth <= 375`), header wrapped.
  3. In `en`, hero and header don't overflow at 375px.
  4. Dark: screenshot shows secondary text and inactive segments readable.
  5. Missing-name case: confirm by reading `Header.tsx` (the block is conditional on `userinfo?.name`).

- [ ] **Step 4: `better-interface` review** scoped to the files Task 2–3 changed (AGENTS.md "Before finishing a branch"). Fix `HIGH` findings that don't change the agreed look; list the rest; ask before any fix that changes tokens, colors, layout, or copy.

- [ ] **Step 5: Final `yarn lint && yarn build`**, stop the dev server, close the browser session, and remove the `nextjs-agent-rules` block `next dev` re-adds to `AGENTS.md`.
