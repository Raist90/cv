<script setup lang="ts">
import PostCard from "~/components/PostCard/index.vue";
import PostList from "~/components/PostList.vue";
import Section from "~/components/Section.vue";
import { usePosts } from "~/composables/usePosts";
import { type Locale, useTranslation } from "~/composables/useTranslation";

const posts = await usePosts();

const { public: { locale } } = useRuntimeConfig();
const { t } = await useTranslation(locale as Locale);
</script>

<template>
  <Section
    class="mx-auto mt-12 w-full max-w-[900px]"
    :title="t('blog.allPosts')"
  >
    <PostList
      :posts
    >
      <template #post="{ post }">
        <PostCard :post />
      </template>
    </PostList>
  </Section>
</template>
