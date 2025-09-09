<script setup lang="ts">
import { Building2 } from 'lucide-vue-next';
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen text-center px-4">
    <Building2 class="h-16 w-16 text-primary mb-6" />
    <h1 class="text-2xl font-bold mb-2">
      No Organization Found
    </h1>
    <p class="mb-4 text-gray-600 max-w-md">
      You are not currently associated with any organization.
      Please contact your organization owner to be added, or
      reach out to the team to request a new organization.
    </p>
  </div>
</template>
