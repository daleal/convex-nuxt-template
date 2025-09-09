import { migrations } from '~/convex/migrations/utils';

export const migrate = migrations.define({
  table: 'bulkMigrationsHelper',
  migrateOne: async (_ctx) => {
    for (let i = 0; i < 1000; i++) {
      // insert something into a table.
      // can import some data from a file or something.
    }
  },
});
