<script setup lang="ts">
import type { Post } from "~/composables/usePosts";

type Props = {
  posts: Post[];
};
defineProps<Props>();
</script>

<template>
  <ul class="grid gap-5 min-[560px]:grid-cols-2 min-[760px]:grid-cols-3">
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
