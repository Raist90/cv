<script setup lang="ts">
import type { Post } from "~/composables/usePosts";

type Props = {
  posts: Post[];
};
defineProps<Props>();
</script>

<template>
  <ul class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    <li
      v-for="post in posts"
      :key="post.id"
      class="list-none"
    >
      <slot
        name="post"
        :post="post"
      />
    </li>
  </ul>
</template>
