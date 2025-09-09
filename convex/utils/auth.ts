import { internal } from '~/convex/_generated/api';
import type { Id } from '~/convex/_generated/dataModel';
import type { QueryCtx, MutationCtx, ActionCtx } from '~/convex/_generated/server';
import type { User, UserWithoutOrganization } from '~/domains/users/types';
import { convexError } from './errors';
import type { Role } from './roles';

type ValidateOpts = {
  id?: Id<'users'>
  role?: Role
  organizationId?: Id<'organizations'>
  ignoreOrganizationPresence?: boolean
};

export async function validateUserPresence(
  ctx: QueryCtx,
  opts: { validate: ValidateOpts & { ignoreOrganizationPresence: true } }
): Promise<UserWithoutOrganization>;

export async function validateUserPresence(
  ctx: QueryCtx,
  opts?: { validate: ValidateOpts & { ignoreOrganizationPresence?: false } }
): Promise<User>;

export async function validateUserPresence(
  ctx: QueryCtx | MutationCtx | ActionCtx,
  opts: { validate: ValidateOpts } = { validate: {} },
): Promise<User | UserWithoutOrganization> {
  const identity = await ctx.auth.getUserIdentity();
  const { email } = identity ?? {};
  if (!email) {
    throw convexError({ code: 'unauthorized' });
  }

  const user = await ctx.runQuery(internal.internal.users.getUserByEmail, { email });
  if (!user) {
    throw convexError({ code: 'user_not_found' });
  }

  if (opts.validate.id && user._id !== opts.validate.id) {
    throw convexError({ code: 'unauthorized' });
  }

  if (!opts.validate.ignoreOrganizationPresence && user.organizationId === undefined) {
    throw convexError({ code: 'user_without_organization' });
  }

  if (opts.validate.organizationId && user.organizationId !== opts.validate.organizationId) {
    throw convexError({ code: 'unauthorized' });
  }

  if (opts.validate.role && user.role !== opts.validate.role) {
    throw convexError({ code: 'unauthorized' });
  }

  return user;
}
