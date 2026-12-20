<script lang="ts" setup>
const { href } = defineProps<{
  href?: string
}>()
</script>
<template>
  <template v-if="href">
    <a :href="href" class="inline-flex items-center hover:underline decoration-brand/40 underline-offset-4">
      <slot />
    </a>
  </template>
  <template v-else>
    <slot />
  </template>
</template>
