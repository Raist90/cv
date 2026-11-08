<script setup lang="ts">
import type { Post } from "~/composables/usePosts";
import PostCardMetadata from "~/components/PostCard/PostCardMetadata.vue";

type Props = {
  post: Post;
};
const props = defineProps<Props>();

const meta = computed(() => ({
  dateTime: props.post.date,
  tags: props.post.tags.split(","),
}));
</script>

<template>
  <NuxtLink
    :aria-labelledby="post.id"
    class="group flex gap-x-4 lg:items-center h-full"
    :to="`/blog${post.path}`"
  >
    <div class="border border-zinc-700 p-4 w-full hover:bg-zinc-900 h-full">
      <PostCardMetadata
        class="mb-2"
        :dateTime="meta.dateTime"
        :tags="meta.tags"
      />

      <div class="space-y-2">
        <h3
          :id="post.id"
          class="font-bold uppercase text-lg/tight"
          v-text="post.title"
        />
        <p
          class="mt-1 text-sm text-zinc-300"
          v-text="post.description"
        />
      </div>
    </div>
  </NuxtLink>
</template>
