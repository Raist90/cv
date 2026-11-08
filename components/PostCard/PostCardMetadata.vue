<script setup lang="ts">
type Props = {
  dateTime: string;
  tags: string[];
};
defineProps<Props>();
</script>

<template>
  <div class="flex justify-between gap-x-6 text-xs/loose text-zinc-300 uppercase">
    <div class="flex flex-wrap gap-2">
      <span
        v-for="tag in tags"
        :key="tag"
        class="bg-zinc-900 px-2 group-hover:bg-inherit"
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
