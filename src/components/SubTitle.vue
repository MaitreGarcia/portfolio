<template>
  <div class="relative flex flex-row border-b border-slate-200 pb-2.5 gap-2.5 text-brand items-center text-lg">
    <span class="text-amber-700 flex items-center">
      <slot name="icon" />
    </span>
    <h3 class="text-2xl font-bold tracking-tight">
      <slot />
    </h3>
    <span class="absolute bottom-0 left-0 h-0.5 w-14 bg-amber-600 rounded-full" />
  </div>
</template>
