<script setup lang="ts">
import type { Post } from "~/composables/usePosts";
import PostCardMetadata from "~/components/PostCard/PostCardMetadata.vue";

type Props = {
  post: Post;
};
const props = defineProps<Props>();

const meta = computed(() => ({
  dateTime: props.post.date,
  tags: props.post.tags.split(",").map(tag => tag.trim()),
}));
</script>

<template>
  <NuxtLink
    :aria-labelledby="post.id"
    class="group flex h-full flex-col border border-zinc-700 p-4 transition-colors hover:border-cyan-300/45 hover:bg-zinc-900/60"
    :to="`/blog${post.path}`"
  >
    <PostCardMetadata
      class="mb-3"
      :dateTime="meta.dateTime"
      :tags="meta.tags"
    />

    <div class="space-y-1.5">
      <h3
        :id="post.id"
        class="text-[15px] font-bold uppercase leading-[1.3]"
        v-text="post.title"
      />
      <p
        class="text-[12.5px] leading-[1.65] text-zinc-300"
        v-text="post.description"
      />
    </div>
  </NuxtLink>
</template>
