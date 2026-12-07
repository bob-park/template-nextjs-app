import { useLocale } from 'next-intl';
import TimeAgo from 'timeago-react';
import * as timeago from 'timeago.js';
import ko from 'timeago.js/lib/lang/ko';

timeago.register('ko', ko);

// timeago.js ships en_US built in; the name is kept so existing imports stay valid
export default function TimeAgoKo({ datetime }: Readonly<{ datetime: Date }>) {
  // hooks
  const locale = useLocale();

  return <TimeAgo locale={locale === 'ko' ? 'ko' : 'en_US'} datetime={datetime} />;
}
