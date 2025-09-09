import { migrations } from '~/convex/migrations/utils';

export const migrate = migrations.define({
  table: 'users',
  parallelize: true,
  migrateOne: async (_ctx, _user) => {
    // alter each row in the table, one by one.
  },
});
