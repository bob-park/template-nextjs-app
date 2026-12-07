# Astryx 디자인 시스템 적용 — 설계

## 의도

템플릿의 디자인 기준을 Kraken 에서 [Astryx](https://astryx.atmeta.com/docs/tokens) 로 바꾼다.
문서(`docs/design/`)와 실제 토큰(`src/app/globals.css`)이 같은 기준을 가리키게 한다.

## 목표 / 비목표

- 목표: Astryx 의 색 · 폰트 · radius 값을 daisyUI `light` / `dark` 테마에 입힌다. 문서를 교체한다.
- 비목표: `@astryxdesign/core` 컴포넌트 · StyleX 도입, daisyUI 제거, 새 의존성 추가.
- 실패 조건: 컴포넌트에 hex 값이 새로 들어가는 것, light / dark 중 한쪽의 대비가 깨지는 것.

## 접근 방식

| 안                   | 내용                                             | 결과                         |
| -------------------- | ------------------------------------------------ | ---------------------------- |
| 토큰만 교체          | daisyUI 테마 값만 Astryx 값으로 바꾼다           | **선택** (사용자 결정)       |
| 문서만 교체          | `src/` 는 그대로                                 | 문서와 코드가 어긋나서 제외  |
| Astryx 컴포넌트 도입 | daisyUI 를 걷어내고 전 컴포넌트를 다시 쓴다      | 템플릿 전체 마이그레이션이라 제외 |

토큰 매핑은 목업 3안 중 **B (회색 바탕 + 카드)** 를 사용자가 골랐다.
accent 는 Astryx neutral 테마 그대로 쓰고, body / surface 구분을 살린다.

## 토큰 매핑 (`src/app/globals.css`)

| daisyUI 토큰                   | Astryx 토큰                   | light     | dark      |
| ------------------------------ | ----------------------------- | --------- | --------- |
| `base-100` (카드 · 헤더)       | `--color-background-surface`  | `#ffffff` | `#262626` |
| `base-200` (페이지 바탕)       | `--color-background-body`     | `#f1f1f1` | `#1b1b1b` |
| `base-300` (테두리)            | `--color-border-emphasized`   | `#d4d4d4` | `#525252` |
| `base-content`                 | `--color-text-primary`        | `#000000` | `#ffffff` |
| `primary`                      | `--color-accent`              | `#1b1b1b` | `#f1f1f1` |
| `primary-content`              | `--color-on-accent`           | `#ffffff` | `#111111` |
| `secondary`                    | `--color-accent-muted`        | `#d4d4d4` | `#474747` |
| `secondary-content`            | `--color-on-light` / `on-dark`| `#111111` | `#ffffff` |
| `neutral` (보조 텍스트)        | `--color-text-secondary`      | `#474747` | `#9e9e9e` |
| `neutral-content`              | `--color-on-accent`           | `#ffffff` | `#111111` |
| `info` / `info-content`        | `--color-info` / `on-info`    | `#0074e2` / `#ffffff` | `#6d9cfe` / `#111111` |
| `success` / `success-content`  | `--color-success` / `on-success` | `#198100` / `#ffffff` | `#64af4c` / `#111111` |
| `warning` / `warning-content`  | `--color-warning` / `on-warning` | `#ffce2f` / `#111111` | `#ffce2f` / `#111111` |
| `error` / `error-content`      | `--color-error` / `on-error`  | `#c9303a` / `#ffffff` | `#ff705d` / `#111111` |
| `--success-strong`             | `--color-text-success`        | `#2f7d33` | `#90ca90` |
| `--error-strong`               | `--color-text-error`          | `#c0262c` | `#ffaea7` |
| `--message-strong`             | `--color-text-accent`         | `#1b1b1b` | `#f1f1f1` |
| `radius-selector / field / box`| `--radius-inner / element / container` | 8 / 12 / 16px | 같음 (현재 값과 동일) |

- 폰트: IBM Plex Sans → **Figtree** (`next/font/google`, weight 400–700). 한글은 지금처럼 시스템 폰트.
- `info` / `warning` 은 지금 테마에 없어서 새로 넣는다 (`UserList` 가 이미 `badge-warning` 을 쓴다).

## 레이아웃 변경 (B 안)

- `layout.tsx` 의 `<body>`: `bg-base-100` → `bg-base-200`.
- `Header`: `bg-base-100` 추가 (회색 바탕 위의 흰 띠).
- `page.tsx`, `not-found.tsx`, `forbidden.tsx`: 본문을 `bg-base-100 rounded-box` 카드로 감싼다.
- `page.tsx` 의 `h1`: Kraken hero 값 (`font-bold`, `leading-[1.17]`, `tracking-[-1px]`) →
  Astryx display 값 (`font-semibold`, `leading-tight`, tracking 없음).

## 문서 변경

- `docs/design/kraken-design.md` 삭제.
- `docs/design/astryx-design.md` 추가: 기존 9개 섹션 형식을 유지하고, Astryx 토큰과 위 매핑 표를 담는다.
- `docs/design/README.md`, `docs/agents/libs/tailwind-daisyui.md`: Kraken 참조를 Astryx 로 바꾼다.
- `AGENTS.md` 의 "Design & UI Work": 디자인 시스템 기준 문서로 `astryx-design.md` 링크 한 줄 추가.

## 내가 정한 것 (반대하면 알려주세요)

- shadow 는 Astryx 가 값을 공개하지 않아 지금 값을 유지한다.
- 글자 크기는 Tailwind 기본 스케일(본문 16px)을 유지한다. Astryx 기준(14px)으로 줄이지 않는다.
- `UserList.tsx` 의 하드코딩 색 3개(`bg-[#f5f7ff]`, `bg-gray-50`, `text-gray-400`)를
  테마 토큰(`bg-base-100`, `bg-base-200`, `text-neutral`)으로 바꾼다. 새 팔레트에서 푸른 기가 튀기 때문이다.
- `loading.tsx` 는 카드로 감싸지 않는다.

## 검증

- `yarn lint`, `yarn build`.
- `agent-browser` 로 light / dark, ko / en 화면 확인 (`docs/agents/ui-testing.md`).
- 브랜치 마무리 전 `better-interface` 리뷰 (`AGENTS.md`).
