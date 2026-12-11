<script setup lang="ts">
type Props = {
  links?: {
    label: string;
    href: string;
  }[];
};
const props = defineProps<Props>();

const contactLinks = computed(() => (props.links || []).filter(link => /^(https?:|mailto:)/.test(link.href)));

function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
</script>

<template>
  <footer class="border-t border-zinc-700 text-[11px] uppercase tracking-[.06em] text-zinc-400">
    <div class="mx-auto flex w-full max-w-[900px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4">
      <p v-text="`Copyright © ${new Date().getFullYear()} Manuel De Toma`" />

      <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          v-for="link in contactLinks"
          :key="link.href"
          class="transition-colors hover:text-cyan-300 focus-visible:underline focus-visible:underline-offset-2"
          :href="link.href"
          :target="link.href.startsWith('http') ? '_blank' : undefined"
          rel="noopener noreferrer"
          v-text="link.label"
        />

        <button
          type="button"
          class="cursor-pointer text-cyan-300 hover:underline hover:underline-offset-2 focus-visible:underline focus-visible:underline-offset-2"
          @click="scrollToTop"
        >
          Back to top ↑
        </button>
      </div>
    </div>
  </footer>
</template>
