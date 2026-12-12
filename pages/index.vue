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
import { useNavigation } from "~/composables/useNavigation";
import banner from "~/public/banner.jpg";

const experiences = await useExperiences();
const posts = await usePosts();
const links = useNavigation();

const { public: { locale } } = useRuntimeConfig();
const { t } = await useTranslation(locale as Locale);

const experienceSummary = computed(() => {
  if (!experiences.length) {
    return "";
  }

  const startYear = Math.min(...experiences.map(experience => Number(experience.startDate.slice(0, 4))));
  const hasCurrent = experiences.some(experience => experience.endDate === "Present");
  const endYear = hasCurrent
    ? "now"
    : Math.max(...experiences.map(experience => Number(experience.endDate.slice(0, 4))));
  const roleLabel = experiences.length === 1 ? "role" : "roles";

  return `${experiences.length} ${roleLabel} · ${startYear} to ${endYear}`;
});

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
        class="absolute left-1/2 top-1/2 size-[124%] max-w-none -translate-1/2 scale-[1.04] object-cover opacity-30 saturate-[1.05]"
      />
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(760px_420px_at_18%_8%,rgba(103,232,249,.10),transparent_62%),linear-gradient(180deg,rgba(9,9,11,.50)_0%,rgba(9,9,11,.72)_55%,#09090b_96%)]"
      />
      <div class="relative z-10 mx-auto w-full max-w-225">
        <Banner :links />
      </div>
    </div>

    <Section
      class="mx-auto w-full max-w-225"
      :title="t('experience.title')"
    >
      <template #aside>
        <span
          class="ml-auto hidden text-[10px] uppercase tracking-[.08em] text-zinc-400 sm:inline"
          v-text="experienceSummary"
        />
      </template>

      <ExperienceList :experiences>
        <template #experience="{ experience }">
          <Experience :experience="experience" />
        </template>
      </ExperienceList>
    </Section>

    <Section
      class="mx-auto w-full max-w-225"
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

    <section
      aria-labelledby="contact-title"
      class="mx-auto w-full max-w-225"
    >
      <div
        class="grid gap-5 border border-zinc-700 bg-[linear-gradient(180deg,rgba(24,24,27,.6),rgba(9,9,11,.6))] p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8 md:p-7"
      >
        <div>
          <h2
            id="contact-title"
            class="text-xl/tight font-bold tracking-tight md:text-2xl"
            v-text="t('contact.title')"
          />
          <p
            class="mt-1.5 max-w-[52ch] text-sm text-zinc-400"
            v-text="t('contact.description')"
          />
        </div>

        <a
          class="justify-self-start border-b border-cyan-300/40 pb-px text-[15px] text-cyan-300 transition-colors hover:border-cyan-300 md:justify-self-end"
          href="mailto:manuel.detoma@gmail.com"
        >
          manuel.detoma@gmail.com
        </a>
      </div>
    </section>
  </div>
</template>
