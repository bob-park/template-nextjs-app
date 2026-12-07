'use client';

import { BsThreeDotsVertical } from 'react-icons/bs';
import { IoTrashOutline } from 'react-icons/io5';
import { TbArrowBack } from 'react-icons/tb';

import { User } from '@/domain/users/apis/users.dto';
import UserAvatar from '@/domain/users/components/UserAvatar';
import UserRoleBadge from '@/domain/users/components/UserRoleBadge';
import TimeAgoKo from '@/shared/components/timeago';

import cx from 'classnames';
import { useTranslations } from 'next-intl';

const UserItem = ({
  isMe = false,
  user,
  onClick,
  onDelete,
  onRestore,
}: Readonly<{
  isMe?: boolean;
  user: User;
  onClick?: (id: string) => void;
  onDelete?: (id: string) => void;
  onRestore?: (id: string) => void;
}>) => {
  // hooks
  const t = useTranslations('users');

  // handle
  const canRestore = !isMe && user.isDeleted;
  const canDelete = !isMe && !user.isDeleted;

  return (
    <tr className="hover:bg-base-100 transition-colors duration-150">
      <td>
        <div className="flex flex-row items-center gap-3">
          <div className="w-12 flex-none">
            <UserAvatar username={user.username} />
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-row flex-wrap items-center gap-2">
              <button
                type="button"
                className={cx(
                  'cursor-pointer text-left text-base font-semibold hover:underline',
                  user.isDeleted && 'line-through decoration-double',
                )}
                onClick={() => onClick?.(user.id)}
              >
                {user.username}
              </button>
              {isMe && <span className="badge badge-sm badge-soft badge-success">{t('me')}</span>}
              {user.isDeleted && <span className="badge badge-sm badge-warning">{t('deleted')}</span>}
            </div>
            <p
              className={cx('text-neutral text-xs', user.isDeleted && 'line-through decoration-double')}
            >{`@${user.userId}`}</p>
          </div>
        </div>
      </td>
      <td className="hidden text-center sm:table-cell">
        <UserRoleBadge role={user.role.type} />
      </td>
      <td className="text-neutral hidden text-center md:table-cell">
        <TimeAgoKo datetime={user.createdDate} />
      </td>
      <td className="text-neutral hidden text-center md:table-cell">
        {user.lastModifiedDate && <TimeAgoKo datetime={user.lastModifiedDate} />}
      </td>
      <td className="w-12">
        <div className="dropdown dropdown-end">
          <button
            type="button"
            className="btn btn-ghost btn-circle text-neutral"
            aria-label={t('actions', { name: user.username })}
            tabIndex={0}
          >
            <BsThreeDotsVertical aria-hidden="true" className="size-6" />
          </button>
          <ul tabIndex={0} className="menu dropdown-content rounded-box bg-base-100 z-[1] mt-1 w-36 p-2 shadow">
            <li className={cx(!canRestore && 'menu-disabled')}>
              <button type="button" disabled={!canRestore} onClick={() => onRestore?.(user.id)}>
                <TbArrowBack aria-hidden="true" className="size-5" />
                {t('restore')}
              </button>
            </li>
            <li className={cx(!canDelete && 'menu-disabled')}>
              <button
                type="button"
                className={cx(canDelete && 'text-error hover:bg-error/10')}
                disabled={!canDelete}
                onClick={() => onDelete?.(user.id)}
              >
                <IoTrashOutline aria-hidden="true" className="size-5" />
                {t('delete')}
              </button>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
};

export default function UserList({
  me,
  users,
  onRowClick,
  onRowDelete,
  onRowRestore,
}: Readonly<{
  me?: User;
  users: User[];
  onRowClick?: (id: string) => void;
  onRowDelete?: (id: string) => void;
  onRowRestore?: (id: string) => void;
}>) {
  // hooks
  const t = useTranslations('users.columns');

  // dates hide below md and role below sm, so the table fits a 320px screen without a scroll wrapper that would clip the row menu
  return (
    <table className="table">
      <thead>
        <tr>
          <th scope="col">{t('user')}</th>
          <th scope="col" className="hidden text-center sm:table-cell">
            {t('role')}
          </th>
          <th scope="col" className="hidden text-center md:table-cell">
            {t('created')}
          </th>
          <th scope="col" className="hidden text-center md:table-cell">
            {t('modified')}
          </th>
          <th scope="col">
            <span className="sr-only">{t('actions')}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <UserItem
            key={`user-item-${user.id}`}
            isMe={me?.id === user.id}
            user={user}
            onClick={onRowClick}
            onDelete={onRowDelete}
            onRestore={onRowRestore}
          />
        ))}
      </tbody>
    </table>
  );
}
