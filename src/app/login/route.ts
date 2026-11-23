import { NextRequest, NextResponse } from 'next/server';

import { auth, providerId } from '@/shared/auth';

export async function GET(request: NextRequest) {
  const callback = request.nextUrl.searchParams.get('callback') ?? '/';

  const { url } = await auth.api.signInSocial({
    body: {
      provider: providerId,
      callbackURL: callback,
    },
    headers: request.headers,
  });

  return NextResponse.redirect(url || '');
}
