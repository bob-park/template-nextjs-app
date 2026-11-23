---
title: Theme — cookie + server action
scope: src/shared/providers/theme/**, src/app/themeAction.ts, src/app/layout.tsx
applies_to: theme switching, cookie-driven dark mode, theme bridge for UI libraries
related:
  - ./next-intl.md
  - ./tailwind-daisyui.md
---

# Theme — cookie + server action

> 테마는 `theme` cookie 에 저장되어 `<html data-theme={theme}>` 에 적용된다. 변경은 `setTheme` server action 통해서만. 패턴은 [next-intl](./next-intl.md) 의 locale 변경과 동일 구조.

## Storage

- Cookie 이름: `theme` (상수는 root layout, `_layouts/Header.tsx`, server action 에 각각 `COOKIE_NAME_THEME` 으로 정의).
- 값: `'light' | 'dark'` (`Theme` 타입과 `resolveTheme(value)` 는 `src/shared/providers/theme/ThemeProvider.tsx`). cookie 값은 항상 `resolveTheme` 으로 읽는다 — `'dark'` 외의 값은 `'light'`.
- Default: cookie 가 없으면 `'light'`.
- 적용 위치: root layout 의 `<html data-theme={theme}>` — Tailwind `@custom-variant dark` 와 daisyUI theme 둘 다 이 attribute 로 분기.

## Server action

```ts
// src/app/themeAction.ts
'use server';

import { cookies } from 'next/headers';

import { Theme } from '@/shared/providers/theme/ThemeProvider';

const COOKIE_NAME_THEME = 'theme';

export async function setTheme(theme: Theme) {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME_THEME, theme, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365, // 365 days
    sameSite: 'lax',
  });
}
```

- Client 에서 cookie 를 직접 set 하지 않는다 — 항상 `setTheme(...)` server action 을 호출.
- Server action 안에서 cookie 를 set 하면 Next.js 가 현재 page 와 layout 을 다시 렌더링하므로, root layout 이 새 값을 읽어 `<html data-theme>` 을 바로 업데이트한다. `router.refresh()` 는 필요 없다.

## Reading in root layout

```tsx
// src/app/layout.tsx (Server Component)
import { cookies } from 'next/headers';

import { resolveTheme } from '@/shared/providers/theme/ThemeProvider';

const COOKIE_NAME_THEME = 'theme';

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();

  const theme = resolveTheme(cookieStore.get(COOKIE_NAME_THEME)?.value);

  return (
    <html lang={htmlLang} data-theme={theme}>
      {' '}
      {/* htmlLang: see next-intl.md */}
      <body>{children}</body>
    </html>
  );
}
```

## Bridging into UI libraries

3rd-party UI library 가 자체 테마 시스템을 가지면 (예: antd `ConfigProvider`), root layout 에서 cookie 로 읽은 `theme` 값을 해당 provider 에 전달해 SSR 부터 동기 적용한다. 컴포넌트 트리 안에서는 React context 가 아니라 root-supplied prop 으로 받는다.

## Why server action (not client cookie write)

- Cookie 를 client 에서 write 하면 root layout 이 다시 렌더링되지 않아 `<html data-theme>` 이 즉시 갱신되지 않는다.
- Server action 으로 cookie 를 갱신하면 Next.js 가 현재 page 와 layout 을 서버에서 다시 렌더링해 새 값을 바로 반영한다.
- 같은 이유로 [next-intl](./next-intl.md) 의 `setLocale` 도 동일 패턴을 따른다. 새 cookie-driven 글로벌 상태가 추가되면 이 패턴을 재사용한다.
