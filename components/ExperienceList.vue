<script setup lang="ts">
import type { Experience } from "~/composables/useExperiences";

type Props = {
  experiences: Experience[];
};
defineProps<Props>();

function formatDates(experience: Experience) {
  const start = experience.startDate.slice(0, 4);
  const end = experience.endDate === "Present" ? "now" : experience.endDate.slice(0, 4);

  return `${start} to ${end}`;
}

function isCurrent(experience: Experience) {
  return experience.endDate === "Present";
}
</script>

<template>
  <ol class="list-none">
    <li
      v-for="experience in experiences"
      :key="experience.name"
      class="group grid list-none grid-cols-[16px_minmax(0,1fr)] gap-x-3 border-b border-zinc-800 py-4 first:pt-2.5 last:border-b-0 last:pb-0 min-[720px]:grid-cols-[108px_26px_minmax(0,1fr)] min-[720px]:gap-x-3.5 min-[720px]:py-5 min-[720px]:first:pt-3.5"
    >
      <div class="col-start-2 row-start-2 min-w-0 min-[720px]:col-start-3 min-[720px]:row-start-1">
        <slot
          name="experience"
          :experience
        />
      </div>

      <p
        class="col-start-2 row-start-1 whitespace-nowrap pb-1.75 text-[9.5px] uppercase tracking-[.04em] text-zinc-400 min-[720px]:col-start-1 min-[720px]:row-start-1 min-[720px]:pb-0 min-[720px]:pt-0.5 min-[720px]:text-right min-[720px]:text-[10px]"
        :class="{ 'text-cyan-300': isCurrent(experience) }"
        v-text="formatDates(experience)"
      />

      <span
        aria-hidden="true"
        class="relative col-start-1 row-start-1 row-span-2 before:absolute before:inset-y-0 before:left-1/2 before:w-px before:translate-x-[-0.5px] before:bg-zinc-700 before:opacity-75 group-first:before:top-1 group-last:before:bottom-auto group-last:before:h-1 min-[720px]:col-start-2 min-[720px]:row-start-1 min-[720px]:group-first:before:top-5.5 min-[720px]:group-last:before:h-5.5"
      >
        <i
          v-if="isCurrent(experience)"
          class="absolute left-1/2 top-0 size-2 -translate-x-1/2 bg-cyan-300 shadow-[0_0_0_4px_#09090b,0_0_12px_rgba(103,232,249,.38)] min-[720px]:top-4.5"
        />
        <i
          v-else
          class="absolute left-1/2 top-0.5 size-1.25 -translate-x-1/2 bg-zinc-600 shadow-[0_0_0_4px_#09090b] min-[720px]:top-5"
        />
      </span>
    </li>
  </ol>
</template>
