import { v } from 'convex/values';
import { internalQuery } from '~/convex/_generated/server';
import { validateUserPresence as validateUserPresenceFunction } from '~/convex/utils/auth';

export const validateUserPresence = internalQuery({
  handler: async (ctx) => {
    return await validateUserPresenceFunction(ctx);
  },
});

export const getUserByEmail = internalQuery({
  args: { email: v.string() },
  handler: async (ctx, { email }) => {
    return await ctx.db.query('users').withIndex('by_email', (q) => q.eq('email', email)).first();
  },
});
