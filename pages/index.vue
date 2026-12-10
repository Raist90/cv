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
    <div class="relative overflow-hidden border-b-0 border-zinc-700 py-10 md:border-b md:py-14">
      <img
        :src="banner"
        alt=""
        aria-hidden="true"
        class="absolute left-1/2 top-1/2 h-[124%] w-[124%] max-w-none -translate-x-1/2 -translate-y-1/2 scale-[1.04] object-cover opacity-30 saturate-[1.05]"
      />
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(760px_420px_at_18%_8%,rgba(103,232,249,.10),transparent_62%),linear-gradient(180deg,rgba(9,9,11,.50)_0%,rgba(9,9,11,.72)_55%,#09090b_96%)]"
      />
      <div class="relative z-10 mx-auto w-full max-w-[900px]">
        <Banner />
      </div>
    </div>

    <Section
      class="mx-auto w-full max-w-[900px]"
      :title="t('experience.title')"
    >
      <ExperienceList :experiences>
        <template #experience="{ experience }">
          <Experience :experience="experience" />
        </template>
      </ExperienceList>
    </Section>

    <Section
      class="mx-auto w-full max-w-[900px]"
      :title="t('blog.latestPosts')"
    >
      <template #aside>
        <NuxtLink
          class="ml-auto text-[11px] uppercase tracking-[.08em] text-zinc-400 transition-colors hover:text-cyan-300 focus-visible:underline focus-visible:underline-offset-2"
          to="/blog"
        >
          {{ t('blog.allPosts') }} →
        </NuxtLink>
      </template>

      <PostList :posts="posts.slice(0, 3)">
        <template #post="{ post }">
          <PostCard :post />
        </template>
      </PostList>
    </Section>
  </div>
</template>
