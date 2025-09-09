<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next';
import { useCurrentUser } from '~/domains/users/queries';

const { data: currentUser } = useCurrentUser();
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold">
      Home
    </h1>
    <pre v-if="currentUser">Hello, {{ currentUser.username }}!</pre>
    <pre
      v-else
      class="flex items-center"
    >Hello, <Loader2 class="inline-block size-4 animate-spin" />!</pre>
  </div>
</template>
