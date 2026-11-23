# 01-auth-redirect: Login redirect and sign-in

- Priority: P0
- Preconditions: agent-browser session opened per [ui-testing](../agents/ui-testing.md#setup); `yarn dev` running at the `BETTER_AUTH_URL` origin (`$BASE_URL`). Mark `N/A (no test account)` or `N/A (KeyFlow unreachable)` per ui-testing. Fresh session (no session cookie). Ask the user for the KeyFlow test account.

## Steps

1. Navigate to `$BASE_URL/`.
2. Snapshot the page after navigation settles.
3. On the KeyFlow login page, fill the account id and password the user gave you (`fill`) and submit.
4. Snapshot the page once back on the app.

## Expected

- Step 2: the page shows the KeyFlow login form (account and password inputs). Note: the app gets there via `/login?callback=%2F` (`src/proxy.ts` → `src/app/login/route.ts`); a snapshot shows only the end of that chain, so don't claim the intermediate URL.
- Step 4: the URL is `$BASE_URL/`; the header shows the user's avatar and non-empty name next to the `로그아웃` / `Log out` link (`src/app/_layouts/Header.tsx`).
- No `role="alert"` element at any step.

## Evidence rules

- Don't save the snapshot or screenshot taken after typing the password (step 3). Mask the account id in the report.

## UX checks

- Is it clear the user is being sent to KeyFlow to sign in, and back again afterwards?
