import { version } from '@/package.json';

import { getTranslations } from 'next-intl/server';

export default async function Footer() {
  const t = await getTranslations('footer');

  return (
    <footer className="border-base-300 text-neutral flex w-full flex-wrap justify-between gap-2 border-t px-6 py-4 text-sm">
      <span>{t('copyright', { year: new Date().getFullYear() })}</span>
      <span>v{version}</span>
    </footer>
  );
}
