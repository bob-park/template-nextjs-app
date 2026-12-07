# 05-not-found: Unknown path

- Priority: P0
- Preconditions: agent-browser session opened per [ui-testing](../agents/ui-testing.md#setup); `yarn dev` running at the `BETTER_AUTH_URL` origin (`$BASE_URL`). Mark `N/A (no test account)` or `N/A (KeyFlow unreachable)` per ui-testing. Logged in (run 01 first). If not logged in, re-run 01 steps 1–3 first (same credential rules). Logged out, an unknown path redirects to `/login` instead (`src/proxy.ts` guards every path except `/login`, `/logout`, `/api`, `_next`), so this scenario needs a session.

## Steps

1. Navigate to `$BASE_URL/__ui-test-not-found`. Snapshot and screenshot.
2. Click the link `홈으로` / `Go to home` (`common.home`). Snapshot.

## Expected

- Step 1: the not-found screen (`src/app/not-found.tsx`) with the heading `페이지를 찾을 수 없습니다` / `Page not found` (`common.notFound`) and a link named `홈으로` / `Go to home`.
- Step 2: back on `$BASE_URL/` with the header visible.

## UX checks

- Does the screen say in words that the page doesn't exist, or only show an animation?
