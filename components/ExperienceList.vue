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
  <ol class="timeline list-none">
    <li
      v-for="experience in experiences"
      :key="experience.name"
      class="tl-item grid list-none grid-cols-[16px_minmax(0,1fr)] gap-x-3 border-b border-zinc-800 pb-4 pt-4 first:pt-2.5 last:border-b-0 last:pb-0 min-[720px]:grid-cols-[108px_26px_minmax(0,1fr)] min-[720px]:gap-x-3.5 min-[720px]:pb-5 min-[720px]:pt-5 min-[720px]:first:pt-3.5"
    >
      <div class="col-start-2 row-start-2 min-w-0 min-[720px]:col-start-3 min-[720px]:row-start-1">
        <slot
          name="experience"
          :experience
        />
      </div>

      <p
        class="col-start-2 row-start-1 whitespace-nowrap pb-[7px] text-[9.5px] uppercase tracking-[.04em] text-zinc-400 min-[720px]:col-start-1 min-[720px]:row-start-1 min-[720px]:pb-0 min-[720px]:pt-0.5 min-[720px]:text-right min-[720px]:text-[10px]"
        :class="{ 'text-cyan-300': isCurrent(experience) }"
        v-text="formatDates(experience)"
      />

      <span
        aria-hidden="true"
        class="tl-axis relative col-start-1 row-start-1 row-span-2 min-[720px]:col-start-2 min-[720px]:row-start-1"
      >
        <i
          v-if="isCurrent(experience)"
          class="absolute left-1/2 top-0 size-2 -translate-x-1/2 bg-cyan-300 shadow-[0_0_0_4px_#09090b,0_0_12px_rgba(103,232,249,.38)] min-[720px]:top-[18px]"
        />
        <i
          v-else
          class="absolute left-1/2 top-0.5 size-[5px] -translate-x-1/2 bg-zinc-600 shadow-[0_0_0_4px_#09090b] min-[720px]:top-5"
        />
      </span>
    </li>
  </ol>
</template>

<style scoped>
.tl-axis::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  background: #3f3f46;
  opacity: .75;
  transform: translateX(-.5px);
}

.tl-item:first-child .tl-axis::before {
  top: 4px;
}

.tl-item:last-child .tl-axis::before {
  bottom: auto;
  height: 4px;
}

@media (min-width: 720px) {
  .tl-item:first-child .tl-axis::before {
    top: 22px;
  }

  .tl-item:last-child .tl-axis::before {
    height: 22px;
  }
}
</style>
