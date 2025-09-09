<script setup lang="ts">
import { ClerkLoaded, SignedIn, SignedOut, RedirectToSignIn, useAuth } from '@clerk/vue';
import { Loader2 } from 'lucide-vue-next';
import NoOrganization from '~/domains/organization/components/NoOrganization.vue';
import { useCurrentUser } from '~/domains/users/queries';

const { isSignedIn } = useAuth();
const signedIn = computed(() => !!isSignedIn.value);

const { data: currentUser, isLoading: isLoadingCurrentUser } = useCurrentUser({ enabled: signedIn });

const userWithoutOrganization = computed(() => currentUser.value?.organizationId === undefined);
</script>

<template>
  <div class="min-h-screen">
    <ClerkLoaded>
      <SignedIn>
        <div
          v-if="isLoadingCurrentUser && !currentUser"
          class="w-screen h-screen flex items-center justify-center"
        >
          <Loader2 class="size-16 animate-spin" />
        </div>

        <NoOrganization v-else-if="userWithoutOrganization" />

        <template v-else>
          <slot />
        </template>
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </ClerkLoaded>
  </div>
</template>
