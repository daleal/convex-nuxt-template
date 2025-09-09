import type { Doc, Id } from '~/convex/_generated/dataModel';

export type User = Doc<'users'> & { organizationId: Id<'organizations'> };
export type UserWithoutOrganization = Doc<'users'>;
