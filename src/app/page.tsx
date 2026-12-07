'use client';

import { use } from 'react';

import { ToastContext } from '@/shared/components/toast/ToastProvider';

import { useTranslations } from 'next-intl';

export default function Home() {
  // context
  const { push } = use(ToastContext);

  // hooks
  const t = useTranslations('home');

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-24">
      <div className="bg-base-100 rounded-box px-6 py-16 text-center">
        <span className="badge bg-success/16 text-success-strong border-0">{t('badge')}</span>

        <h1 className="mt-4 text-4xl leading-tight font-semibold sm:text-5xl">{t('title')}</h1>

        <p className="text-neutral mt-4 text-pretty break-keep">{t('description')}</p>

        <button type="button" className="btn btn-primary mt-6" onClick={() => push(t('toastMessage'), 'message')}>
          {t('toastButton')}
        </button>
      </div>
    </div>
  );
}
