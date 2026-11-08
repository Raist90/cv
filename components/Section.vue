<script setup lang="ts">
type Props = {
  title: string;
};
defineProps<Props>();

const id = useId();
</script>

<template>
  <section
    :aria-labelledby="id"
    class="space-y-6"
  >
    <h2
      :id="id"
      class="font-bold text-2xl"
      v-text="title"
    />

    <slot />
  </section>
</template>
