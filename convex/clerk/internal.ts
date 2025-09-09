import { v } from 'convex/values';
import { internalMutation } from '~/convex/_generated/server';

export const handleUserCreated = internalMutation({
  args: {
    externalId: v.string(),
    email: v.string(),
    name: v.string(),
    imageUrl: v.string(),
  },
  handler: async (ctx, { externalId, email, name, imageUrl }) => {
    const existingUserById = await ctx.db.query('users').withIndex('by_external_id', (q) => q.eq('externalId', externalId)).unique();
    const existingUserByEmail = await ctx.db.query('users').withIndex('by_email', (q) => q.eq('email', email)).unique();

    if (existingUserById) {
      console.warn(`User already exists with external id '${externalId}', skipping creation`);
      return;
    }

    if (existingUserByEmail) {
      console.warn(`User already exists with email '${email}', skipping creation`);
      return;
    }

    const parts = email.split('@');
    const domain = parts[parts.length - 1];
    const username = parts[parts.length - 2];

    if (!domain || !username) {
      console.warn(`Invalid email '${email}' yielded domain '${domain}' and username '${username}', skipping creation`);
      return;
    }

    const organization = await ctx.db.query('organizations').withIndex('by_domain', (q) => q.eq('domain', domain)).unique();
    let role: 'member' | 'admin';
    if (!organization) {
      console.warn(`Organization not found for email '${email}', creating without organization`);
      role = 'member';
    } else {
      const otherOrganizationUser = await ctx.db.query('users').withIndex('by_organization', (q) => q.eq('organizationId', organization._id)).first();
      role = otherOrganizationUser ? 'member' : 'admin';
    }

    await ctx.db.insert('users', {
      externalId,
      email,
      name,
      username,
      imageUrl,
      organizationId: organization?._id,
      role,
    });
  },
});

export const handleUserDeleted = internalMutation({
  args: {
    externalId: v.string(),
  },
  handler: async (ctx, { externalId }) => {
    const existingUser = await ctx.db.query('users').withIndex('by_external_id', (q) => q.eq('externalId', externalId)).unique();

    if (!existingUser) {
      console.warn(`User not found with external id '${externalId}', skipping deletion`);
      return;
    }

    await ctx.db.delete(existingUser._id);
  },
});
