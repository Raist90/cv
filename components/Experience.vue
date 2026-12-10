<script setup lang="ts">
import type { Experience } from "~/composables/useExperiences";

type Props = {
  experience: Experience;
};
const props = defineProps<Props>();

const fromToDate = computed(() => [props.experience.startDate.split("-")[0], props.experience.endDate.split("-")[0]].join(" - "));
const isCurrent = computed(() => props.experience.endDate === "Present");
</script>

<template>
  <article
    class="grid w-full grid-cols-1 gap-x-7 gap-y-[10px] pb-[18px] md:grid-cols-[180px_minmax(0,1fr)] md:gap-y-0 md:pb-[22px]"
  >
    <header>
      <h3
        class="text-[14px] font-bold uppercase leading-tight"
        v-text="experience.name"
      />
      <p
        class="mt-1 text-[12px] leading-normal text-zinc-400"
        v-text="experience.role"
      />
      <p
        class="mt-2.5 flex items-center gap-[7px] text-[11.5px] uppercase tracking-[.06em] text-zinc-400"
      >
        <span
          v-if="isCurrent"
          aria-hidden="true"
          class="size-[5px] shrink-0 bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,.38)]"
        />
        <span v-text="fromToDate" />
      </p>
    </header>

    <div>
      <p
        class="max-w-[66ch] text-[14px] leading-[1.7] text-zinc-300"
        v-text="experience.description"
      />

      <ul class="mt-2.5 grid gap-1.5">
        <li
          v-for="(item, index) in experience.achievements"
          :key="index"
          class="grid list-none grid-cols-[8px_minmax(0,1fr)] gap-x-1.5 text-[12.5px] leading-[1.6] text-zinc-300 before:text-cyan-300 before:content-['·']"
        >
          <span v-text="item" />
        </li>
      </ul>
    </div>
  </article>
</template>
