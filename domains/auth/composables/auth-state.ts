import type { Resources } from '@clerk/types';
import { useSession } from '@clerk/vue';
import type { H3Event } from 'h3';

const sessionLoading = ref(true);
const storedSession = ref<Resources['session']>(undefined);

export const useSetupAuthState = () => {
  const { session } = useSession();

  watch(session, (newSession) => {
    storedSession.value = newSession;
    sessionLoading.value = false;
  }, { immediate: true });
};

export const useAuthState = ({ event }: { event: H3Event | undefined }) => {
  const isAuthenticated = computed(() => !!storedSession.value);
  const isLoading = computed(() => sessionLoading.value);
  const getToken = async ({ forceRefreshToken }: { forceRefreshToken: boolean }) => {
    try {
      if (import.meta.server && event) {
        return await event.context.auth().getToken({
          template: 'convex',
        });
      }

      return await storedSession.value?.getToken({
        template: 'convex',
        skipCache: forceRefreshToken,
      });
    } catch {
      return null;
    }
  };

  return { isAuthenticated, isLoading, getToken };
};
