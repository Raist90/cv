<script setup lang="ts">
import type { Experience } from "~/composables/useExperiences";

type Props = {
  experiences: Experience[];
};
defineProps<Props>();
</script>

<template>
  <ul class="space-y-8 pb-8">
    <li
      v-for="experience in experiences"
      :key="experience.name"
      class="list-none"
    >
      <slot
        name="experience"
        :experience
      />
    </li>
  </ul>
</template>
