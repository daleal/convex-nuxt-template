import { clerkPlugin } from '@clerk/vue';
import { useSetupAuthState } from '~/domains/auth/composables/auth-state';
import { defineNuxtPlugin, useRuntimeConfig } from '#app';

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  if (!config.public.clerk.publishableKey) {
    console.error('Clerk publishable key is not configured. Please add it to your nuxt.config.ts');
    throw new Error('Missing Clerk publishable key configuration');
  }

  nuxtApp.vueApp.use(clerkPlugin, {
    publishableKey: config.public.clerk.publishableKey,
  });

  useSetupAuthState();

  return { provide: { clerk: clerkPlugin } };
});
