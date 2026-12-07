import { cookies } from 'next/headers';

import UserAvatar from '@/domain/users/components/UserAvatar';
import { getUserinfo } from '@/shared/auth/serverAction';
import LanguageSwitcher from '@/shared/components/i18n/LanguageSwitcher';
import ThemeSwitcher from '@/shared/components/theme/ThemeSwitcher';
import { resolveTheme } from '@/shared/providers/theme/ThemeProvider';

import { getTranslations } from 'next-intl/server';

const COOKIE_NAME_THEME = 'theme';

export default async function Header() {
  const t = await getTranslations('common');

  const cookieStore = await cookies();
  const theme = resolveTheme(cookieStore.get(COOKIE_NAME_THEME)?.value);

  const userinfo = await getUserinfo();
  const username = userinfo?.name?.trim();

  return (
    <header className="border-base-300 bg-base-100 flex w-full flex-wrap items-center justify-between gap-4 border-b px-6 py-3">
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className="bg-primary size-7 rounded-lg" />
        <span className="text-lg font-bold tracking-tight">{t('appName')}</span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <LanguageSwitcher />
        <ThemeSwitcher current={theme} />

        {username && (
          <div className="flex items-center gap-2">
            <UserAvatar size="md" username={username} src={userinfo?.image} />
            <span className="max-w-40 truncate text-sm font-medium" title={username}>
              {username}
            </span>
          </div>
        )}

        <a className="btn btn-ghost btn-sm" href="/logout">
          {t('logout')}
        </a>
      </div>
    </header>
  );
}
