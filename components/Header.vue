<script setup lang="ts">
type Props = {
  links: {
    label: string;
    href: string;
  }[];
};
defineProps<Props>();
</script>

<template>
  <nav class="w-full mx-auto border-b border-zinc-700 py-2 px-4 lg:px-0 font-bold sticky top-0 bg-zinc-950/80 z-100 backdrop-blur-md">
    <ul class="flex items-center lg:w-10/12 mx-auto gap-x-3 uppercase">
      <li
        v-for="link in links"
        :key="link.href"
        class="list-none"
      >
        <NuxtLink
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
