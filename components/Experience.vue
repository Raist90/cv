<script setup lang="ts">
import type { Experience } from "~/composables/useExperiences";

type Props = {
  experience: Experience;
};
const props = defineProps<Props>();

const fromToDate = computed(() => [props.experience.startDate.split("-")[0], props.experience.endDate.split("-")[0]].join(" - "));
</script>

<template>
  <article
    class="flex flex-col lg:flex-row gap-x-8 gap-y-4 w-full py-2 px-4 place-self-end"
  >
    <header class="space-y-1 text-base/tight lg:text-end shrink-0 flex-2/12">
      <h3
        class="uppercase"
        v-text="experience.name"
      />
      <p
        class="text-xs text-zinc-300"
        v-text="fromToDate"
      />
    </header>

    <div>
      <p
        class="text-sm"
        v-text="experience.description"
      />

      <ul class="text-xs space-y-1 mt-2">
        <li
          v-for="(item, index) in experience.achievements"
          :key="index"
        >
          <span v-text="item" />
        </li>
      </ul>
    </div>
  </article>
</template>
