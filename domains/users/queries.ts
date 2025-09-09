import { useConvexQuery } from '@adinvadim/convex-vue';
import { api } from '~/convex/_generated/api';

export const useCurrentUser = (options?: { enabled: Ref<boolean> }) => {
  const { enabled } = options ?? { enabled: true };
  return useConvexQuery(api.users.current, {}, { enabled });
};
