# Kraken 스타일 적용 (A · 미니멀) — Design

- 날짜: 2026-11-23
- 근거 문서: `docs/design/kraken-design.md`
- 목업: `.superpowers/brainstorm/23105-1795397318/content/shell-variants.html` 의 A 안

## 의도

이 템플릿으로 시작하는 앱이 처음부터 Kraken 스타일 (보라 `#7132f5`, 12px 버튼,
옅은 그림자, 굵고 자간이 좁은 제목) 을 갖추게 한다. 지금 화면은 daisyUI 기본
테마에 글자만 놓여 있다.

## 목표 / 비목표

- 목표: 색·폰트·radius·그림자를 daisyUI 테마로 심는다. Header, 홈, Footer,
  not-found / forbidden 을 A 안 (상단 바 + 가운데 hero) 으로 다시 꾸민다.
  light / dark, ko / en 모두 동작한다.
- 비목표: 새 페이지·사이드바·새 의존성 추가. `src/domain/users/**` 컴포넌트와
  Toast 의 재디자인 (테마 색만 따라간다).
- 하면 안 되는 것: 컴포넌트에 hex 색을 직접 적는 것. pill 버튼 (`rounded-full`).

## 접근 방법

1. **daisyUI 테마 덮어쓰기 (선택)** — `globals.css` 에서 `@plugin "daisyui/theme"`
   로 기본 `light` / `dark` 를 Kraken 값으로 덮어쓴다. 기존 `btn`, `badge`, `card`
   클래스가 그대로 Kraken 스타일이 되고, `data-theme` cookie 전환도 그대로 동작한다.
   `tailwind-daisyui.md` 의 "daisyUI 토큰 우선" 규칙과 맞는다.
2. Tailwind `@theme` 토큰을 따로 정의 — daisyUI 컴포넌트가 기본 색으로 남아 두
   체계가 섞인다. 기각.
3. 컴포넌트마다 색 직접 지정 — 템플릿을 쓰는 앱이 색을 바꾸려면 전 파일을 고쳐야
   한다. 기각.

## 정해진 것

### 토큰 (`src/app/globals.css`)

| daisyUI 변수 | light | dark (제안값) |
| --- | --- | --- |
| `--color-base-100` | `#ffffff` | `#101114` |
| `--color-base-200` | `#f6f6f8` | `#17181d` |
| `--color-base-300` | `#dedee5` | `#2c2d36` |
| `--color-base-content` | `#101114` | `#f3f3f6` |
| `--color-primary` / `-content` | `#7132f5` / `#ffffff` | 동일 |
| `--color-secondary` / `-content` | `#5741d8` / `#ffffff` | `#855bfb` / `#ffffff` |
| `--color-neutral` / `-content` | `#686b82` / `#ffffff` | `#9497a9` / `#101114` |
| `--color-success` / `-content` | `#149e61` / `#ffffff` | 동일 |
| `--radius-field` (버튼·입력) | `0.75rem` (12px) | 동일 |
| `--radius-box` (카드) | `1rem` (16px) | 동일 |
| `--radius-selector` (배지) | `0.5rem` (8px) | 동일 |
| `--depth` / `--noise` | `0` / `0` | 동일 |

- 문서에 없는 info / warning / error / accent 는 daisyUI 기본값을 그대로 둔다.
- 그림자 `rgba(0,0,0,0.03) 0 4px 24px`, `rgba(16,24,40,0.04) 0 1px 4px` 는 Tailwind
  `@theme` 의 `--shadow-subtle`, `--shadow-micro` 로 등록한다.
- 보조 글자색: 문서의 `#9497a9` 는 흰 배경 대비가 약 2.9:1 이라 light 에서는
  `#686b82` (neutral) 를 쓰고, `#9497a9` 는 dark 에서만 쓴다. (내 판단)
- dark 의 링크·강조 글자는 `#a78bfa`. 문서 보라 스케일 밖이지만 `#855bfb` 는
  `#101114` 위 대비가 4.5:1 에 못 미친다. (내 판단, 사용자에게 알림)

### 폰트 (`src/app/layout.tsx`)

- Kraken-Brand / Kraken-Product 는 전용 폰트라 쓸 수 없다. `next/font/google` 의
  IBM Plex Sans (400 / 500 / 600 / 700) 를 본문·제목 공통으로 쓴다. 한글은 시스템
  폰트로 fallback.
- 제목: weight 700, hero 48px / letter-spacing -1px (좁은 화면 36px).

### 화면

- **Header** (`_layouts/Header.tsx`): 왼쪽 로고 (보라 사각형 + 앱 이름), 오른쪽에
  언어 스위처 · 테마 스위처 · 아바타 (이름 첫 글자) + 이름 · 로그아웃. 아래 1px
  border. 좁은 화면에서는 줄바꿈.
- **홈** (`page.tsx`): 가운데 정렬 hero — success 배지, 제목, 설명 한 줄, primary
  버튼 (토스트 띄우기, 기존 동작 유지). 목업의 "문서 보기" 버튼은 연결할 곳이
  없어 넣지 않는다. (내 판단)
- **Footer** (`_layouts/Footer.tsx`): 위 1px border, 왼쪽 copyright, 오른쪽
  `package.json` 의 version.
- **not-found / forbidden**: Lottie 는 유지, 버튼을 `btn btn-primary` (12px radius)
  로 바꾼다.
- **LanguageSwitcher / ThemeSwitcher**: 어두운 배경 전제 색 (`border-white/10`,
  `text-gray-300`) 을 테마 토큰 기반 segmented control 로 바꾼다. ThemeSwitcher 에
  `role="radio"` / `aria-checked` 를 넣는다.

### 문구 (`messages/ko.json`, `messages/en.json`)

새 문구와 기존 하드코딩 문구 (`logout`, `돌아가기`, `username:`) 를 모두 message 로
옮긴다. 테마 버튼 라벨 (`light` / `dark`) 도 message 로 옮긴다.

### 함께 고치는 문서

- `docs/agents/ui-testing.md` 의 "Known issues" 에서 해결된 항목 제거.
- `docs/ui-scenarios/02-logout.md`, `03-theme.md`, `05-not-found.md`: 바뀐 접근성
  이름 (ko / en) 과 ThemeSwitcher `aria-checked` 반영. `01-auth-redirect.md` 의
  "header shows `username:`" 기대값도 새 Header 에 맞춘다.
- `docs/agents/libs/tailwind-daisyui.md`: 테마 토큰이 `globals.css` 에 있다는 한 줄.

## 제약

- 컴포넌트 규칙: `react-sections.md` 섹션 주석, `classnames`, props `Readonly<{}>`.
- `main` 에서 작업한다 (사용자 지시). 커밋은 요청받을 때만.
- 브랜치 마무리 전 `better-interface` 리뷰 (`AGENTS.md` "Before finishing a branch").

## 검증

- `yarn lint`, `yarn build`.
- `agent-browser` 로 `yarn dev` 화면 확인: light / dark × ko / en 스크린샷, 스위처
  `aria-checked`. 로그인 이후 화면은 테스트 계정이 있어야 볼 수 있다.

## 구현자에게 맡기는 것

- hero 의 정확한 여백, 좁은 화면에서 Header 줄바꿈 방식.
- message key 이름과 namespace 구성.

## 추가 결정 (2026-11-23, 구현 중)

- **Toast 재디자인 (목업 `toast-variants.html` 의 B 안)**: 색 배경 아이콘 + 굵은 제목 +
  회색 본문 + 남은 시간 막대. level 은 `message` / `success` / `error` 만 남긴다
  (`info`, `warning` 제거). 제목과 닫기 버튼 이름은 message (`toast.*`). error 빨강
  `#d1293d` 는 문서에 없어 제안한 값이다. "Toast 는 재디자인하지 않는다" 는 비목표를
  대체한다.
- **스위처의 선택된 칸은 보라 배경 + 흰 글자** (`bg-primary text-primary-content`).
  흰 칸은 바탕과 대비가 1.08:1 이라 선택 상태가 잘 보이지 않았다.
- daisyUI 내장 테마는 끈다 (`themes: false`). 덮어쓰기만으로는 내장 light 가 우선했다.
- 다크 전용 `#a78bfa` 는 쓰지 않는다. 다크의 강조 아이콘은 스케일 안의 `#855bfb`.
