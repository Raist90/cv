<script setup lang="ts">
</script>

<template>
  <div class="mb-6 max-w-xs border border-zinc-700">
    <div class="border-b border-zinc-700 py-2 pl-4">
      <p
        class="flex items-center gap-[9px] text-[11px] font-bold uppercase tracking-[.08em]"
      >
        <span
          aria-hidden="true"
          class="block h-px w-[18px] shrink-0 bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,.38)]"
        />
        Table of contents
      </p>
    </div>

    <nav class="[&>ul]:space-y-2 [&_li]:text-sm [&_a]:text-cyan-300 p-4 pb-5">
      <slot />
    </nav>
  </div>
</template>
