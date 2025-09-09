import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';
import { roles } from './utils/roles';

export default defineSchema({
  organizations: defineTable({
    name: v.string(),
    domain: v.string(),
  }).index('by_domain', ['domain']),

  users: defineTable({
    email: v.string(),
    username: v.string(),
    imageUrl: v.string(),
    name: v.string(),
    externalId: v.string(),
    organizationId: v.optional(v.id('organizations')),
    role: v.union(...roles.map((role) => v.literal(role))),
  }).index('by_external_id', ['externalId'])
    .index('by_email', ['email'])
    .index('by_organization_and_username', ['organizationId', 'username'])
    .index('by_organization', ['organizationId']),

  bulkMigrationsHelper: defineTable({}),
});
