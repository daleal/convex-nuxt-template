import { query } from '~/convex/_generated/server';
import { validateUserPresence } from './utils/auth';

export const current = query({
  handler: async (ctx) => {
    return await validateUserPresence(ctx, { validate: { ignoreOrganizationPresence: true } });
  },
});
