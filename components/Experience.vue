<script setup lang="ts">
import type { Experience } from "~/composables/useExperiences";

type Props = {
  experience: Experience;
};
const props = defineProps<Props>();

const isCurrent = computed(() => props.experience.endDate === "Present");
const achievements = computed(() => (
  isCurrent.value
    ? props.experience.achievements
    : props.experience.achievements.slice(0, 2)
));
</script>

<template>
  <article
    class="min-w-0"
    :class="{ 'border border-zinc-700 bg-[linear-gradient(180deg,rgba(24,24,27,.58),rgba(9,9,11,.58))] p-4 min-[720px]:p-5': isCurrent }"
  >
    <div class="flex items-center gap-2.5">
      <h3
        class="font-bold uppercase leading-tight tracking-[.04em]"
        :class="isCurrent ? 'text-[13.5px]' : 'text-[12.5px]'"
        v-text="experience.name"
      />
      <span
        v-if="isCurrent"
        class="ml-auto shrink-0 border border-cyan-300/40 px-1.5 py-px text-[8px] font-bold uppercase tracking-[.12em] text-cyan-300"
      >
        current
      </span>
    </div>

    <p
      class="mt-1.25 text-[11px] leading-normal text-zinc-400"
      :class="{ 'min-[720px]:text-[11.5px]': isCurrent }"
      v-text="experience.role"
    />

    <p
      class="max-w-[66ch]"
      :class="isCurrent
        ? 'mt-2.75 text-[13px] leading-[1.7] text-zinc-300 min-[720px]:text-[14px]'
        : 'mt-2 text-[12px] leading-[1.65] text-zinc-400 min-[720px]:text-[12.5px]'"
      v-text="experience.description"
    />

    <ul
      class="grid gap-1.5"
      :class="isCurrent ? 'mt-2.5' : 'mt-2 gap-1.25'"
    >
      <li
        v-for="(item, index) in achievements"
        :key="index"
        class="grid list-none grid-cols-[8px_minmax(0,1fr)] gap-x-1.5 leading-[1.6] before:content-['·']"
        :class="isCurrent ? 'text-[12.5px] text-zinc-300 before:text-cyan-300' : 'text-[12px] text-[#c4c4cc] before:text-zinc-600'"
      >
        <span v-text="item" />
      </li>
    </ul>
  </article>
</template>
