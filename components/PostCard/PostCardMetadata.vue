<script setup lang="ts">
type Props = {
  dateTime: string;
  tags: string[];
};
defineProps<Props>();
</script>

<template>
  <div class="flex justify-between gap-x-4 text-[9.5px]/normal tracking-[.07em] text-zinc-400 uppercase">
    <div class="flex flex-wrap gap-1">
      <span
        v-for="tag in tags"
        :key="tag"
        class="bg-zinc-900 px-1.5 py-px"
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
