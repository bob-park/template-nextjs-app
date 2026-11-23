import { betterAuth } from 'better-auth';
import { nextCookies } from 'better-auth/next-js';
import { genericOAuth } from 'better-auth/plugins';

const { OAUTH_PROVIDER_ID, OAUTH_HOST, OAUTH_CLIENT_ID, OAUTH_CLIENT_SECRET, OAUTH_SCOPES } = process.env;

export type Session = typeof auth.$Infer.Session;
export type SessionUser = Session['user'];

export const providerId = OAUTH_PROVIDER_ID || 'default';
export const scopes = (OAUTH_SCOPES || '').split(' ').map<string>((s) => s.trim());

export const auth = betterAuth({
  user: {
    additionalFields: {
      sub: {
        type: 'string',
        required: true,
      },
      userId: {
        type: 'string',
        required: true,
      },
      role: {
        type: 'string',
        required: true,
      },
    },
  },
  plugins: [
    genericOAuth({
      config: [
        {
          providerId,
          clientId: OAUTH_CLIENT_ID || '',
          clientSecret: OAUTH_CLIENT_SECRET,
          discoveryUrl: `${OAUTH_HOST}/.well-known/openid-configuration`,
          scopes,
          overrideUserInfo: true,
          mapProfileToUser: (profile) => {
            const sub = profile.sub;
            const userId = profile.userId as string;
            const role = profile.role as string;

            return {
              sub,
              userId,
              role,
            };
          },
        },
      ],
    }),
    nextCookies(),
  ],
});
