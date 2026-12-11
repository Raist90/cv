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
  >
    <header
      class="flex items-center gap-3 border-b border-zinc-700 pb-3"
    >
      <span
        aria-hidden="true"
        class="h-px w-4.5 shrink-0 bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,.38)]"
      />
      <h2
        :id="id"
        class="text-2xl/tight font-bold tracking-tight"
        v-text="title"
      />

      <slot name="aside" />
    </header>

    <div class="mt-4.5">
      <slot />
    </div>
  </section>
</template>
