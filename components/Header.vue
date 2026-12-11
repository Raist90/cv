<script setup lang="ts">
type Props = {
  links: {
    label: string;
    href: string;
  }[];
};
defineProps<Props>();

function isExternal(href: string) {
  return /^(https?:|mailto:)/.test(href);
}
</script>

<template>
  <nav class="w-full mx-auto border-b border-zinc-700 py-2 px-4 lg:px-0 font-bold sticky top-0 bg-zinc-950/80 z-100 backdrop-blur-md">
    <ul class="flex flex-wrap items-center lg:w-10/12 mx-auto gap-x-3 gap-y-1 text-[10px] sm:text-[11px] lg:text-base uppercase">
      <li
        v-for="link in links"
        :key="link.href"
        class="list-none"
      >
        <a
          v-if="isExternal(link.href)"
          class="hover:underline hover:underline-offset-2 block"
          :href="link.href"
          :target="link.href.startsWith('http') ? '_blank' : undefined"
          rel="noopener noreferrer"
        >
          {{ link.label }}
        </a>
        <NuxtLink
          v-else
          class="hover:underline hover:underline-offset-2 block"
          :class="{ 'lowercase text-xs': link.href === '/' }"
          :to="link.href"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
