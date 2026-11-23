# 03-theme: Theme switch and persistence

- Priority: P0
- Preconditions: agent-browser session opened per [ui-testing](../agents/ui-testing.md#setup); `yarn dev` running at the `BETTER_AUTH_URL` origin (`$BASE_URL`). Mark `N/A (no test account)` or `N/A (KeyFlow unreachable)` per ui-testing. Logged in (run 01 first). If not logged in, re-run 01 steps 1–3 first (same credential rules). Fresh session, so the theme starts as `light` (no `theme` cookie).

## Steps
1. Snapshot the header, read `document.documentElement.dataset.theme` (`eval`), and screenshot the page.
2. Click the theme button `dark` (`ThemeSwitcher`, `src/shared/components/theme/ThemeSwitcher.tsx`). Read the theme and screenshot right after.
3. Reload the page. Read the theme and screenshot.
4. Click `light`. Read the theme and screenshot.

## Expected
- Step 2: colours switch to the dark theme right after the click, with no reload (the `setTheme` server action sets the `theme` cookie and re-renders).
- Step 3: still dark after reload.
- Step 4: back to light right after the click.
- Judge the theme from `<html data-theme>` (`light` / `dark`); use the screenshots to check the colours actually changed.

## Accessibility issues to record
- `ThemeSwitcher` buttons have no `role="radio"` / `aria-checked`, so the current theme can't be read from the tree (known, don't fix).

## UX checks
- Is the currently selected theme visually obvious?
