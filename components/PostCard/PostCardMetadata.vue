<script setup lang="ts">
type Props = {
  dateTime: string;
  tags: string[];
};
defineProps<Props>();
</script>

<template>
  <div class="flex justify-between gap-x-4 text-[11px]/normal tracking-[.05em] text-zinc-400 uppercase">
    <div class="flex flex-wrap gap-1">
      <span
        v-for="tag in tags"
        :key="tag"
        class="border border-zinc-700 bg-zinc-900/60 px-2 py-0.5 text-zinc-300 transition-colors group-hover:border-zinc-600 group-hover:text-zinc-200"
        v-text="tag"
      />
    </div>

    <p class="shrink-0">
      <NuxtTime
        :datetime="dateTime"
        month="short"
        year="numeric"
        locale="en"
      />
    </p>
  </div>
</template>
