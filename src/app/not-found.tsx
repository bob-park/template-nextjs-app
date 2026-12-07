'use client';

import Link from 'next/link';

import { Lottie } from 'lottie-react';
import { useTranslations } from 'next-intl';

import NotFoundLottie from './not-found.json';

export default function NotFound() {
  // hooks
  const t = useTranslations('common');

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center gap-3 px-6 py-10">
      <div className="bg-base-100 rounded-box flex flex-col items-center gap-3 p-10">
        <div aria-hidden="true" className="rounded-box w-96 max-w-full dark:bg-white dark:p-4">
          <Lottie src={NotFoundLottie} autoplay loop={false} />
        </div>

        <h1 className="text-xl font-semibold">{t('notFound')}</h1>

        <Link href="/" className="btn btn-primary px-10">
          {t('home')}
        </Link>
      </div>
    </div>
  );
}
