import { internal } from '~/convex/_generated/api';
import { migrations } from '~/convex/migrations/utils';

export const all = migrations.runner([
  // 000
  internal.migrations['000_example_migration'].alterData.migrate,
  internal.migrations['000_example_migration'].importData.migrate,

  // 001
  // ...
]);
