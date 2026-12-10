<script setup lang="ts">
import type { Experience } from "~/composables/useExperiences";

type Props = {
  experiences: Experience[];
};
defineProps<Props>();
</script>

<template>
  <ul>
    <li
      v-for="experience in experiences"
      :key="experience.name"
      class="list-none border-t border-zinc-800 pt-[18px] first:border-t-0 first:pt-0 md:pt-[22px]"
    >
      <slot
        name="experience"
        :experience
      />
    </li>
  </ul>
</template>
