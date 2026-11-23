'use client';

import { useTransition } from 'react';

import SegmentedControl from '@/shared/components/segmented/SegmentedControl';
import { DEFAULT_LOCALE, LOCALE_META, Locale, SUPPORTED_LOCALES, isSupportedLocale } from '@/shared/i18n/config';
import { setLocale } from '@/shared/i18n/localeAction';

import { useLocale, useTranslations } from 'next-intl';

const OPTIONS = SUPPORTED_LOCALES.map((locale) => ({ value: locale, label: LOCALE_META[locale].label }));

export default function LanguageSwitcher() {
  // hooks
  const t = useTranslations('language');
  const rawLocale = useLocale();
  const [isPending, startTransition] = useTransition();

  const currentLocale: Locale = isSupportedLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  // handle
  const handleChange = (target: Locale) => {
    startTransition(async () => {
      await setLocale(target);
    });
  };

  return (
    <SegmentedControl
      label={t('label')}
      options={OPTIONS}
      value={currentLocale}
      disabled={isPending}
      onChange={handleChange}
    />
  );
}
