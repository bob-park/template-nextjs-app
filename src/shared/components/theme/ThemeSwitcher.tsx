'use client';

import { useTransition } from 'react';

import { setTheme } from '@/app/themeAction';
import SegmentedControl from '@/shared/components/segmented/SegmentedControl';
import { Theme } from '@/shared/providers/theme/ThemeProvider';

import { useTranslations } from 'next-intl';

const THEMES: Theme[] = ['light', 'dark'];

export default function ThemeSwitcher({ current }: Readonly<{ current: Theme }>) {
  // hooks
  const t = useTranslations('theme');
  const [isPending, startTransition] = useTransition();

  // handle
  const handleChange = (theme: Theme) => {
    startTransition(async () => {
      await setTheme(theme);
    });
  };

  return (
    <SegmentedControl
      label={t('label')}
      options={THEMES.map((theme) => ({ value: theme, label: t(theme) }))}
      value={current}
      disabled={isPending}
      onChange={handleChange}
    />
  );
}
