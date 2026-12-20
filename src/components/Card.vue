<script lang="ts" setup>
defineOptions({
  name: 'PortfolioCard',
})

const { href, reverse = false } = defineProps<{
  href?: string
  reverse?: boolean
}>()
</script>
<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href || undefined"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener noreferrer' : undefined"
    class="group flex flex-col bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden w-full relative transition-all duration-300"
    :class="[
      {
        'md:flex-row-reverse': reverse,
        'cursor-pointer hover:shadow-xl hover:-translate-y-1 hover:border-slate-300': Boolean(href),
        'hover:shadow-md hover:border-slate-300/90': !href,
      },
    ]">
    <slot />
  </component>
</template>
