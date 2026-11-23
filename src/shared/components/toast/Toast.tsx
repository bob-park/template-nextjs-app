'use client';

import { useState } from 'react';

import { IoClose } from 'react-icons/io5';
import { RiCheckboxCircleLine, RiErrorWarningLine, RiInformationLine } from 'react-icons/ri';

import { MessageLevel, ToastMessage } from '@/shared/components/toast/ToastProvider';

import cx from 'classnames';
import { useTranslations } from 'next-intl';

interface ToastProps {
  message: ToastMessage;
  timeout: number;
  onRemove?: () => void;
}

const LEVEL_STYLES: Record<MessageLevel, { icon: string; bar: string }> = {
  message: { icon: 'bg-primary/16 text-message-strong', bar: 'bg-primary' },
  success: { icon: 'bg-success/16 text-success-strong', bar: 'bg-success' },
  error: { icon: 'bg-error/12 text-error-strong', bar: 'bg-error' },
};

const LEVEL_ICONS = {
  message: RiInformationLine,
  success: RiCheckboxCircleLine,
  error: RiErrorWarningLine,
} satisfies Record<MessageLevel, unknown>;

export default function Toast({ message, timeout, onRemove }: Readonly<ToastProps>) {
  // state
  const [isLeaving, setIsLeaving] = useState<boolean>(false);

  // hooks
  const t = useTranslations('toast');

  const levelStyle = LEVEL_STYLES[message.level];
  const LevelIcon = LEVEL_ICONS[message.level];

  // handle
  const handleClose = () => {
    setIsLeaving(true);
  };

  const handleTransitionEnd = () => {
    if (isLeaving) onRemove?.();
  };

  return (
    <div
      className={cx(
        'group rounded-field pointer-events-auto relative flex w-[340px] max-w-full cursor-pointer items-start gap-3 overflow-hidden p-3.5 pb-4',
        'border-base-300 bg-base-100 text-base-content shadow-toast dark:bg-base-200 border',
        'animate-[toast-in_0.35s_cubic-bezier(0.2,0.9,0.3,1)] motion-reduce:animate-none',
        'transition-[opacity,translate] duration-300',
        { 'opacity-0 motion-safe:translate-x-6': isLeaving },
      )}
      role={message.level === 'error' ? 'alert' : 'status'}
      // Click anywhere to dismiss; the ✕ button stays for keyboard users.
      onClick={handleClose}
      onTransitionEnd={handleTransitionEnd}
    >
      <span className={cx('flex size-8 flex-none items-center justify-center rounded-[10px]', levelStyle.icon)}>
        <LevelIcon aria-hidden="true" className="size-[18px]" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold">{t(message.level)}</div>
        <p className="text-neutral text-[13px] text-pretty break-keep">{message.message}</p>
      </div>
      <button
        aria-label={t('close')}
        className="text-neutral hover:bg-base-300/60 flex size-7 flex-none cursor-pointer items-center justify-center rounded-lg"
        type="button"
        onClick={handleClose}
      >
        <IoClose aria-hidden="true" className="size-4" />
      </button>
      <div className="absolute inset-x-0 bottom-0 h-[3px]">
        {/* animation 은 class, duration 만 inline — shorthand 를 inline 으로 합치면 animation-play-state:running 이 인라인으로 박혀 hover pause 가 깨진다 */}
        <div
          className={cx(
            'h-full animate-[toast-shrink_linear_forwards] group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]',
            levelStyle.bar,
          )}
          style={{ animationDuration: `${timeout}s` }}
          onAnimationEnd={handleClose}
        />
      </div>
    </div>
  );
}
