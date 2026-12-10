<script setup lang="ts">
import PostCardMetadata from "~/components/PostCard/PostCardMetadata.vue";
import { type Locale, useTranslation } from "~/composables/useTranslation";

const slug = String(useRoute().params.slug);
const { data: post } = await useAsyncData(`blog-${slug}`, () => queryCollection("content").path(`/${slug}`).first());

useSeoMeta({
  title: post.value?.title,
  description: post.value?.description,
});

const tags = computed(() => post.value?.tags.split(",").map(tag => tag.trim()) ?? []);

const { public: { locale } } = useRuntimeConfig();
const { t } = await useTranslation(locale as Locale);
</script>

<template>
  <article class="mx-auto mt-12 w-full max-w-[900px] space-y-8">
    <header
      v-if="post"
      class="space-y-5 border-b border-zinc-700 pb-6"
    >
      <NuxtLink
        class="inline-flex items-center gap-[9px] text-[11px] font-bold uppercase tracking-[.08em] text-zinc-400 transition-colors hover:text-cyan-300 focus-visible:underline focus-visible:underline-offset-2"
        to="/blog"
      >
        <span
          aria-hidden="true"
          class="block h-px w-[18px] shrink-0 bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,.38)]"
        />
        {{ t('blog.allPosts') }}
      </NuxtLink>

      <div class="space-y-3">
        <h1
          class="max-w-[24ch] text-balance text-[clamp(1.75rem,5vw,2.65rem)] font-bold leading-[1.04] tracking-[-.035em]"
          v-text="post.title"
        />

        <p
          v-if="post.description"
          class="max-w-[60ch] text-sm leading-[1.7] text-zinc-300 md:text-[.9rem]"
          v-text="post.description"
        />
      </div>

      <PostCardMetadata
        :dateTime="post.date"
        :tags="tags"
      />
    </header>

    <ContentRenderer
      v-if="post"
      class="max-w-[72ch] [&_a]:text-cyan-300 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-[-.02em] [&_h3]:mt-8 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-2.5 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:tracking-[-.02em] [&_h3]:before:block [&_h3]:before:h-px [&_h3]:before:w-[18px] [&_h3]:before:shrink-0 [&_h3]:before:bg-cyan-300 [&_h3]:before:shadow-[0_0_10px_rgba(103,232,249,.38)] [&_h3]:before:content-[''] [&_li]:text-[14px] [&_li]:leading-[1.7] [&_li]:text-zinc-300 [&_p]:mt-3 [&_p]:text-[14px] [&_p]:leading-[1.8] [&_p]:text-zinc-300 [&_strong]:text-white [&_ul]:mt-3 [&_ul]:space-y-1"
      :value="post"
    />

    <p
      v-else
      class="text-zinc-300"
      v-text="t('blog.postNotFound')"
    />
  </article>
</template>
