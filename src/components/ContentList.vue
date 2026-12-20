<script lang="ts" setup>
const { items } = defineProps<{
  items: {
    prepend?: string
    label: string
  }[]
}>()
</script>
<template>
  <ul class="space-y-1.5">
    <li
      v-for="(item, index) in items"
      :key="`${item.prepend ?? ''}-${item.label}-${index}`"
      class="relative pl-4 leading-relaxed text-slate-700 before:content-[''] before:absolute before:left-0 before:top-[0.65rem] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-light/70">
      <span
        v-if="item.prepend"
        class="text-amber-700 font-semibold mr-1.5">
        {{ item.prepend }}
      </span>
      {{ item?.label }}
    </li>
  </ul>
</template>
