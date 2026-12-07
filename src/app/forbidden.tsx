'use client';

import { useRouter } from 'next/navigation';

import ForbiddenLottie from '@/app/forbidden.json';

import { Lottie } from 'lottie-react';
import { useTranslations } from 'next-intl';

export default function Forbidden() {
  // hooks
  const router = useRouter();
  const t = useTranslations('common');

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center gap-3 px-6 py-10">
      <div className="bg-base-100 rounded-box flex flex-col items-center gap-3 p-10">
        <div role="img" aria-label={t('forbidden')} className="rounded-box w-96 max-w-full dark:bg-white dark:p-4">
          <Lottie src={ForbiddenLottie} autoplay loop />
        </div>

        <div className="">
          <button type="button" className="btn btn-primary px-10" onClick={() => router.push('/')}>
            {t('back')}
          </button>
        </div>
      </div>
    </div>
  );
}
