# Astryx 디자인 시스템 적용 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 템플릿의 디자인 기준을 Kraken 에서 Astryx 로 바꾼다 — 문서와 daisyUI 테마 토큰 모두.

**Architecture:** daisyUI 5 `light` / `dark` 테마의 값만 Astryx 값으로 교체하고 컴포넌트는 daisyUI 그대로 둔다. 페이지는 회색 body 위에 흰 surface 카드를 올리는 구조(목업 B 안)로 바꾼다.

**Tech Stack:** Next.js 16, Tailwind 4, daisyUI 5, `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-12-07-astryx-design-system-design.md` — 토큰 매핑 표의 값은 spec 이 원본이다. 이 plan 은 값을 반복하지 않는다.

## Global Constraints

- 새 의존성 추가 금지. `@astryxdesign/*`, StyleX 설치 금지.
- 컴포넌트(`*.tsx`)에 hex 색을 쓰지 않는다. 색은 `globals.css` 의 테마 토큰으로만.
- shadow 값(`--shadow-subtle`, `--shadow-micro`, `--shadow-toast`)과 radius 값은 그대로 둔다.
- Tailwind 기본 글자 크기 스케일 유지 (본문 16px).
- 브랜치: `feature/astryx-design-system` (`main` 에서 분기). 커밋 형식: `prefix: 한국어 설명`.
- 테스트 스크립트가 없는 저장소다. 검증은 `yarn lint`, `yarn build`, `agent-browser` 로 한다.

## Review Focus

- dark 테마의 `btn-primary`: 배경 `#f1f1f1` 위 글자가 `#111111` 로 나와야 한다 (흰 글자면 안 보인다).
- Toast 아이콘 틴트 `bg-primary/16` + `text-message-strong`: light / dark 모두 아이콘이 보여야 한다.
- 한글 텍스트: Figtree 에 한글 글리프가 없으므로 시스템 폰트로 대체되어야 하고, 깨진 글자가 없어야 한다.
- `SegmentedControl` (`bg-base-200`) 이 흰 Header 위에서 트랙으로 구분되어 보여야 한다.
- 404 / 403 의 Lottie 박스 (`dark:bg-white`) 가 dark 카드 안에서도 그대로 보여야 한다.

위 5개는 Task 4 의 브라우저 확인 항목이다.

---

### Task 1: 디자인 문서 교체

**Files:**
- Delete: `docs/design/kraken-design.md`
- Create: `docs/design/astryx-design.md`
- Modify: `docs/design/README.md:10`, `docs/agents/libs/tailwind-daisyui.md:15`, `AGENTS.md` ("Design & UI Work" 섹션)

- [ ] **Step 1:** `git switch -c feature/astryx-design-system`
- [ ] **Step 2:** `git rm docs/design/kraken-design.md`
- [ ] **Step 3:** `docs/design/astryx-design.md` 작성. 삭제한 문서의 9개 섹션 제목을 그대로 쓴다 (`1. Visual Theme & Atmosphere` … `9. Agent Prompt Guide`). 내용:
  - 출처 링크 `https://astryx.atmeta.com/docs/tokens`.
  - 색: accent / surface / text / border / status 토큰을 light · dark 값과 함께. hue 팔레트, data-viz, syntax 토큰은 싣지 않고 출처 링크로 넘긴다.
  - 타이포: Figtree, weight 400 / 500 / 600 / 700, Astryx type scale 표 (Display 1–3, H1–H6, Body, Label, Supporting).
  - spacing (`--spacing-0` … `--spacing-12`), radius (inner 8 / element 12 / container 16 / page 32 / full), control 높이 (28 / 32 / 36px), focus ring (2px solid accent, offset 3px), motion (duration · easing).
  - `6. Depth & Elevation`: Astryx 는 shadow 값을 공개하지 않으며 이 템플릿은 기존 3개 값을 유지한다고 적는다.
  - `8. Responsive Behavior`: Astryx 에 breakpoint 토큰이 없으며 Tailwind 기본 breakpoint 를 쓴다고 적는다.
  - "daisyUI 매핑" 절: spec 의 토큰 매핑 표를 그대로 옮긴다.
  - Do / Don't: accent 는 neutral, 색 있는 CTA 금지, 버튼 radius 12px, 페이지 바탕은 `base-200` 이고 내용은 `base-100` 카드에.
- [ ] **Step 4:** `docs/design/README.md` 의 템플릿 목록 항목을 `astryx-design.md` — "Astryx 디자인 시스템 토큰과 daisyUI 매핑" 으로 교체.
- [ ] **Step 5:** `docs/agents/libs/tailwind-daisyui.md:15` 의 "Kraken palette" → "Astryx palette", Source 경로 → `docs/design/astryx-design.md`. 같은 bullet 에 "페이지 바탕은 `bg-base-200`, 내용은 `bg-base-100` 카드" 한 문장 추가.
- [ ] **Step 6:** `AGENTS.md` "Design & UI Work" 첫 bullet 뒤에 추가: `- The design system is Astryx: [`docs/design/astryx-design.md`](docs/design/astryx-design.md) is the source for tokens and the daisyUI mapping.`
- [ ] **Step 7:** `grep -rni kraken docs AGENTS.md CLAUDE.md --exclude-dir=superpowers` → 결과 없음.
- [ ] **Step 8:** 커밋 `docs: 디자인 기준 문서를 Kraken 에서 Astryx 로 교체` (spec · plan 파일 포함).

### Task 2: 테마 토큰과 폰트

**Files:**
- Modify: `src/app/globals.css`, `src/app/layout.tsx:3,25-30,58`

**Interfaces:**
- Produces: daisyUI 색 유틸리티 (`bg-base-100/200/300`, `text-neutral`, `btn-primary`, `badge-warning`, `text-success-strong` …) 가 Astryx 값을 낸다. CSS 변수 `--font-figtree`.

- [ ] **Step 1:** `globals.css` 의 `light` / `dark` 두 `@plugin 'daisyui/theme'` 블록 색 값을 spec 매핑 표대로 교체. `--color-info`, `--color-info-content`, `--color-warning`, `--color-warning-content` 를 두 블록에 추가. radius · `--depth` · `--noise` 는 그대로.
- [ ] **Step 2:** `:root` 와 `[data-theme='dark']` 의 `--success-strong`, `--error-strong`, `--message-strong` 을 spec 값으로 교체.
- [ ] **Step 3:** 주석 정리: `/* Astryx tokens — source: docs/design/astryx-design.md */`. "dark values are this template's proposal" 주석과 "Kraken Green Dark" 주석은 삭제 (dark 값도 이제 Astryx 공식 값이다).
- [ ] **Step 4:** `--font-sans` 를 `var(--font-figtree), 'Helvetica Neue', Helvetica, Arial, sans-serif` 로.
- [ ] **Step 5:** `layout.tsx`: `IBM_Plex_Sans` → `Figtree` (`next/font/google`), 상수 이름 `figtree`, `variable: '--font-figtree'`, weight · subsets · display 는 그대로. `<html className>` 도 `figtree.variable` 로.
- [ ] **Step 6:** `grep -rn "plex\|Plex\|7132f5\|Kraken" src` → 결과 없음.
- [ ] **Step 7:** `yarn lint` → 오류 0.
- [ ] **Step 8:** 커밋 `feat: daisyUI 테마와 폰트에 Astryx 토큰 적용`.

### Task 3: body / surface 레이아웃

**Files:**
- Modify: `src/app/layout.tsx:59`, `src/app/_layouts/Header.tsx:23`, `src/app/page.tsx:17-20`, `src/app/not-found.tsx:16`, `src/app/forbidden.tsx:16`, `src/domain/users/components/UserList.tsx:95,98,151` (+ 같은 파일의 나머지 `text-gray-400`)

- [ ] **Step 1:** `layout.tsx` `<body>`: `bg-base-100` → `bg-base-200`.
- [ ] **Step 2:** `Header.tsx` `<header>`: `bg-base-100` 추가.
- [ ] **Step 3:** `page.tsx`: 바깥 `div` 는 `mx-auto w-full max-w-2xl px-6 py-24` 로 두고, 그 안에 `bg-base-100 rounded-box px-6 py-16 text-center` 카드 `div` 를 넣어 기존 내용을 감싼다. `h1` 은 `font-bold` → `font-semibold`, `leading-[1.17]` → `leading-tight`, `tracking-[-1px]` 삭제.
- [ ] **Step 4:** `not-found.tsx`, `forbidden.tsx`: Lottie 박스와 버튼을 `bg-base-100 rounded-box flex flex-col items-center gap-3 p-10` 카드 `div` 하나로 감싼다. 두 파일을 똑같이 바꾼다. 빈 `className=""` `div` 는 그대로 둔다.
- [ ] **Step 5:** `UserList.tsx`: `bg-[#f5f7ff]` → `bg-base-100`, `bg-gray-50` → `bg-base-100`, 파일 안의 모든 `text-gray-400` → `text-neutral`. (목록 헤더는 회색 body 위에 놓이므로 `base-100` 이다.)
- [ ] **Step 6:** `grep -rnE "#[0-9a-fA-F]{6}|gray-[0-9]" src --include='*.tsx'` → 결과 없음.
- [ ] **Step 7:** `yarn lint` → 오류 0. `yarn build` → 성공.
- [ ] **Step 8:** 커밋 `feat: 회색 body 위 surface 카드 레이아웃 적용`.

### Task 4: 검증과 마무리

- [ ] **Step 1:** `docs/agents/ui-testing.md` 를 읽고 `agent-browser skills get core` 실행. `yarn dev` 로 앱을 띄운다.
- [ ] **Step 2:** 홈, 404 (`/없는-경로`) 를 light / dark × ko / en 로 열어 스크린샷. Review Focus 5개 항목을 각각 확인. 리포트는 `.ui-test-results/` 에.
- [ ] **Step 3:** 로그인이 안 되어 화면을 못 여는 경우: 멈추고 사용자에게 알린다. 확인을 건너뛰지 않는다.
- [ ] **Step 4:** `git diff main...HEAD --name-only` 로 UI 파일 목록을 뽑고 `better-interface` 스킬을 그 화면들에만 실행. `HIGH` 는 고치되, 겉모습(토큰 · 색 · 레이아웃 · 문구)이 바뀌는 수정은 먼저 사용자에게 묻는다. 나머지는 목록으로 보고.
- [ ] **Step 5:** `HIGH` 를 고쳤으면 `yarn lint` 와 Step 2 를 다시 한다.
