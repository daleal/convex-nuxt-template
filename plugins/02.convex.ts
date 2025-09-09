import { createConvexVue } from '@adinvadim/convex-vue';
import { useAuthState } from '~/domains/auth/composables/auth-state';

export default defineNuxtPlugin((nuxtApp) => {
  const event = useRequestEvent();
  const config = useRuntimeConfig();

  if (!config.public.convexUrl) {
    console.error('Convex URL is not configured. Please add it to your nuxt.config.ts');
    throw new Error('Missing Convex URL configuration');
  }

  const ssrConvexState = useState('convex', () => ({}));
  const authState = useAuthState({ event });

  const convex = createConvexVue({
    convexUrl: config.public.convexUrl,
    auth: authState,
    ssr: {
      payloadStorage() {
        return ssrConvexState;
      },
    },
  });

  nuxtApp.vueApp.use(convex);
});
