# AGENTS.md

Convention reference for code agents (Claude Code, Cursor, Codex, Aider, etc.)
working in this repository. 본문은 영어, 도메인/비즈니스 용어는 한국어를 유지한다.

세부 규칙은 `docs/agents/` 아래의 토픽별 문서를 참조한다. 각 문서는
frontmatter (`title`, `scope`, `applies_to`, `related`) 와 TL;DR blockquote 로
시작하므로, 작업 전 해당 파일의 첫 5~10줄만 확인해도 적용 여부를 판단할 수 있다.

## Before finishing a branch

In the `superpowers` workflow, after every task is done and the whole-branch code review is finished, do this **before** `finishing-a-development-branch`:

1. List the UI files this branch changed: `git diff <base>...HEAD --name-only` (`<base>` is `develop` for `feature/*`, `main` for `hotfix/*`; use `main` if `develop` does not exist yet). UI files are `src/**/*.{tsx,css}` and `messages/{en,ko}.json`.
2. If any UI file changed, run the `better-interface` skill from `jakubkrehel/skills` (it covers the other `better-*` skills in one ranked report), scoped to the screens and components this branch changed. Don't review screens the branch didn't touch. If the skill isn't installed, stop and tell the user; don't skip the step.
3. Treat `HIGH` findings like Critical/Important code-review findings: fix them, then rerun `yarn lint` and recheck light/dark and ko/en ([UI Testing](docs/agents/ui-testing.md)). Report the rest as a list; don't fix them.
4. Never make a design change the plan doesn't contain without asking first. This includes a `HIGH` fix that changes how the UI looks (tokens, colors, layout, copy).

## Map

### Foundations

- [Project Overview](docs/agents/overview.md) — KeyFlow 연동 (better-auth) Next.js 템플릿의 목적과 경계
- [Tech Stack](docs/agents/tech-stack.md) — 언어/프레임워크/라이브러리 핀 버전 위치
- [Directory & Layout Rules](docs/agents/structure.md) — `src/` 트리, 도메인 추가 절차, `_layouts/` 규칙

### Conventions (`src/**/*.{ts,tsx}`)

- [Module & Path Aliases](docs/agents/conventions/module-aliases.md)
- [File Naming](docs/agents/conventions/naming.md)
- [TypeScript](docs/agents/conventions/typescript.md)
- [React Section Comments](docs/agents/conventions/react-sections.md)

### Library Patterns

- [Zustand Slice](docs/agents/libs/zustand-slice.md) — `SlicePattern`, action naming, immer
- [ky + React Query](docs/agents/libs/ky-react-query.md) — 공유 `api`, query key, mutation, Server fetch+cache, RQProvider, HydrationBoundary
- [Tailwind 4 + daisyUI 5](docs/agents/libs/tailwind-daisyui.md) — `classnames`, theme cookie
- [next-intl v4](docs/agents/libs/next-intl.md) — wiring, locale resolution, server/client usage
- [Theme](docs/agents/libs/theme.md) — `data-theme` cookie + `setTheme` server action
- [overlay-kit](docs/agents/libs/overlay-kit.md) — `overlay.open` + `close`/`unmount` cleanup timing

### Workflows

- [Dev Environment & Lint/Format](docs/agents/workflows/dev-env.md) — `mise`, `yarn`, lint 명령
- [Git Workflow](docs/agents/workflows/git.md) — branch, commit prefix, PR base
- [Build & Release](docs/agents/workflows/build-release.md) — Docker buildx bake, version pattern

### Testing

- [UI Testing](docs/agents/ui-testing.md) — `agent-browser` skill 로 실행 중인 앱 검증, P0 시나리오 `docs/ui-scenarios/`, 리포트 `.ui-test-results/`

## UI Testing (agent-browser)

- Look at or test the running app with the `agent-browser` skill ([vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser)); follow [UI Testing](docs/agents/ui-testing.md) for the session, login, scenarios, and report rules.
- Before the first `agent-browser` command in a session, run `agent-browser skills get core` and follow it.
- If the skill or CLI isn't installed, stop and tell the user; don't skip the test or switch to another browser tool.

## Auth (better-auth)

The app integrates directly with the KeyFlow Authorization Server via
[better-auth](https://www.better-auth.com/) (`genericOAuth` plugin + PKCE).

- `/login` and `/logout` are **route handlers** (`src/app/login/route.ts`,
  `src/app/logout/route.ts`), not pages — they redirect immediately without
  React rendering.
- `/logout` performs the better-auth session signOut, then redirects to the
  KeyFlow OIDC end session endpoint (`/connect/logout`) with `id_token_hint`.
- `/api/**` goes through a catch-all proxy (`src/app/api/[...path]/route.ts`)
  that resolves the access token server-side and forwards the request to
  `API_HOST` with an `Authorization: Bearer` header — the access token is never
  exposed to the browser.
- better-auth config: `src/shared/auth/index.ts` (server),
  `src/shared/auth/auth-client.ts` (client). Session guard: `src/proxy.ts`.

## Design & UI Work

- For any design or UI task, always check [`docs/design/`](docs/design/) first
  and follow its prompt templates and design guides.
- The design system is Astryx: [`docs/design/astryx-design.md`](docs/design/astryx-design.md)
  is the source for tokens and the daisyUI mapping.
- For any design or UI task, always show **at least 3 mockup designs** via the
  superpowers visual companion (brainstorming) before touching `src/`.
- Always use the `ui-ux-pro-max` skill when authoring UI mockup designs.

## How to use

- 새 도메인 추가 → `structure.md` → `libs/ky-react-query.md` → `libs/zustand-slice.md`
- 새 locale 추가 → `libs/next-intl.md` 의 "Adding a locale" 섹션
- 새 layout sub-component → `structure.md` 의 "App Router `_layouts/`" 섹션
- 새 page sub-component → `structure.md` 의 "Page sub-components" 섹션
- Modal 열기 → `libs/overlay-kit.md`
- Theme 전환 → `libs/theme.md`
- Server-side data fetch → `libs/ky-react-query.md` 의 "Server-side fetch" 섹션
- PR 올리기 → `workflows/git.md`
- 실행 중인 앱 보기 / UI 테스트 → `ui-testing.md` → `workflows/dev-env.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
