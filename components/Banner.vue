<script setup lang="ts">
import me from "~/public/me.jpg";
import { type Locale, useTranslation } from "~/composables/useTranslation";
import type { NavLink } from "~/composables/useNavigation";

const { links } = defineProps<{ links: NavLink[] }>();

const { public: { locale } } = useRuntimeConfig();
const { t } = await useTranslation(locale as Locale);

function isEmail(link: NavLink) {
  return link.href.startsWith("mailto:");
}

const contactLabelKeys = {
  Email: "banner.contactEmail",
  GitHub: "banner.contactGithub",
  LinkedIn: "banner.contactLinkedin",
} as const;

type ContactLabel = keyof typeof contactLabelKeys;

function contactLabel(link: NavLink) {
  return link.label in contactLabelKeys
    ? t(contactLabelKeys[link.label as ContactLabel])
    : link.label;
}

const contacts = computed(() => links
  .filter(link => link.type === "contact")
  .sort((a, b) => Number(isEmail(b)) - Number(isEmail(a))));
</script>

<template>
  <section
    class="relative grid grid-cols-[96px_minmax(0,1fr)] gap-x-4.5 border border-zinc-700 bg-[linear-gradient(180deg,rgba(24,24,27,.91),rgba(9,9,11,.94))] p-4.5 shadow-[0_28px_80px_rgba(0,0,0,.45)] before:pointer-events-none before:absolute before:-inset-x-px before:-top-px before:h-0.5 before:bg-[linear-gradient(90deg,#67e8f9,rgba(192,132,252,.75)_42%,transparent_78%)] before:content-[''] md:grid-cols-[minmax(0,1fr)_250px] md:grid-rows-[auto_auto_1fr] md:gap-x-8.5 md:p-7"
  >
    <figure
      class="relative col-start-1 row-span-2 row-start-1 m-0 self-start after:pointer-events-none after:absolute after:inset-[6px_-6px_-6px_6px] after:border after:border-cyan-300/40 after:content-[''] md:col-start-2 md:row-span-3 md:row-start-1 md:after:inset-[8px_-8px_-8px_8px]"
    >
      <img
        class="aspect-4/5 w-full border border-zinc-700 object-cover object-top contrast-[1.02] saturate-[.92] md:aspect-auto md:h-70"
        :alt="t('banner.authorName')"
        :src="me"
      >
    </figure>

    <p
      class="col-start-2 row-start-1 mb-1.25 flex items-center gap-2.25 self-end text-[11px] font-bold uppercase leading-[1.4] tracking-[.12em] text-cyan-300 before:block before:h-px before:w-4.5 before:shrink-0 before:bg-cyan-300 before:shadow-[0_0_10px_rgba(103,232,249,.38)] before:content-[''] md:col-start-1 md:row-start-1 md:mb-2"
      v-text="t('banner.authorRole')"
    />

    <h1
      class="col-start-2 row-start-2 m-0 text-balance text-[clamp(1.65rem,5.2vw,2.65rem)] font-bold leading-[1.04] tracking-[-.035em] md:col-start-1 md:row-start-2"
      v-text="t('banner.authorName')"
    />

    <div
      class="col-span-2 row-start-3 mt-4.5 md:col-span-1 md:col-start-1 md:row-start-3 md:mt-5.5 md:flex md:flex-col"
    >
      <p
        class="m-0 max-w-[60ch] text-sm leading-[1.7] text-zinc-300 md:text-[.9rem]"
        v-text="t('banner.authorDescription')"
      />
      <p
        class="m-0 mt-2.5 max-w-[60ch] text-sm leading-[1.7] text-zinc-300 md:text-[.9rem]"
        v-text="t('banner.authorDescriptionSecondary')"
      />

      <dl
        class="mt-3.5 grid grid-cols-1 gap-x-5.5 gap-y-2 border-t border-zinc-800 min-[480px]:grid-cols-2 min-[480px]:gap-y-0 md:mt-auto"
      >
        <div class="pt-2.25">
          <dt
            class="mb-0.75 text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400"
            v-text="t('banner.locationLabel')"
          />
          <dd
            class="m-0 text-xs/normal text-zinc-300 md:text-[12.5px]"
            v-text="t('banner.location')"
          />
        </div>

        <div class="pt-2.25">
          <dt
            class="mb-0.75 text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400"
            v-text="t('banner.stackLabel')"
          />
          <dd
            class="m-0 text-xs/normal text-zinc-300 md:text-[12.5px]"
            v-text="t('banner.stack')"
          />
        </div>

        <div class="pt-2.25">
          <dt
            class="mb-0.75 text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400"
            v-text="t('banner.languagesLabel')"
          />
          <dd
            class="m-0 text-xs/normal text-zinc-300 md:text-[12.5px]"
            v-text="t('banner.languages')"
          />
        </div>

        <div class="pt-2.25">
          <dt
            class="mb-0.75 text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400"
            v-text="t('banner.availabilityLabel')"
          />
          <dd
            class="m-0 text-xs/normal text-cyan-300 md:text-[12.5px]"
            v-text="t('banner.availability')"
          />
        </div>
      </dl>

      <div class="mt-4 flex flex-wrap gap-2">
        <a
          v-for="link in contacts"
          :key="link.href"
          class="inline-flex items-center gap-2 border px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-colors"
          :class="isEmail(link)
            ? 'border-cyan-300 bg-cyan-300 text-zinc-950 hover:bg-cyan-200'
            : 'border-zinc-700 text-zinc-200 hover:border-cyan-300 hover:text-cyan-300'"
          :href="link.href"
          :target="link.target"
          :rel="link.target ? 'noopener noreferrer' : undefined"
        >
          {{ contactLabel(link) }}
          <Icon
            v-if="link.target === '_blank'"
            name="lucide:arrow-up-right"
            mode="svg"
            aria-hidden="true"
            class="size-3 shrink-0 opacity-60"
          />
        </a>
      </div>
    </div>
  </section>
</template>
