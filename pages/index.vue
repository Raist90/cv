<script setup lang="ts">
import Banner from "~/components/Banner.vue";
import Experience from "~/components/Experience.vue";
import ExperienceList from "~/components/ExperienceList.vue";
import PostCard from "~/components/PostCard/index.vue";
import PostList from "~/components/PostList.vue";
import Section from "~/components/Section.vue";
import { usePosts } from "~/composables/usePosts";
import { type Locale, useTranslation } from "~/composables/useTranslation";
import { useExperiences } from "~/composables/useExperiences";
import banner from "~/public/banner.jpg";

const experiences = await useExperiences();
const posts = await usePosts();

const { public: { locale } } = useRuntimeConfig();
const { t } = await useTranslation(locale as Locale);

// useSeoMeta({
//   title: t("banner.authorName"),
//   description: t("banner.authorDescription"),
// });
</script>

<template>
  <div class="space-y-12">
    <div class="relative min-h-75 py-12 border-b border-zinc-700">
      <img
        :src="banner"
        alt=""
        class="absolute inset-0 size-full object-cover grayscale opacity-10"
      />
      <div class="lg:w-10/12 mx-auto">
        <Banner class="relative z-10 bg-zinc-950 lg:max-w-2xl border border-zinc-700 p-4" />
      </div>
    </div>

    <Section
      class="lg:w-10/12 mx-auto"
      :title="t('experience.title')"
    >
      <ExperienceList :experiences>
        <template #experience="{ experience }">
          <Experience :experience="experience" />
        </template>
      </ExperienceList>
    </Section>

    <Section
      class="lg:w-10/12 mx-auto"
      :title="t('blog.latestPosts')"
    >
      <PostList :posts>
        <template #post="{ post }">
          <PostCard :post />
        </template>
      </PostList>
    </Section>
  </div>
</template>
