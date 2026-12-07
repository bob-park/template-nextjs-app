'use client';

import { RoleType } from '@/domain/users/apis/users.dto';

import cx from 'classnames';
import { useTranslations } from 'next-intl';

export default function UserRoleBadge({ role }: Readonly<{ role: RoleType }>) {
  // hooks
  const t = useTranslations('users.roles');

  return (
    <div
      className={cx('badge', {
        'badge-info': role === 'ROLE_USER',
        'badge-soft badge-primary': role === 'ROLE_MANAGER',
        'badge-soft badge-neutral': role === 'ROLE_ADMIN',
      })}
    >
      {t(role)}
    </div>
  );
}
