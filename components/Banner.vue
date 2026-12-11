<script setup lang="ts">
import me from "~/public/me.jpg";
import { type Locale, useTranslation } from "~/composables/useTranslation";

const { public: { locale } } = useRuntimeConfig();
const { t } = await useTranslation(locale as Locale);
</script>

<template>
  <section
    class="relative grid grid-cols-[96px_minmax(0,1fr)] gap-x-[18px] border border-zinc-700 bg-[linear-gradient(180deg,rgba(24,24,27,.91),rgba(9,9,11,.94))] p-[18px] shadow-[0_28px_80px_rgba(0,0,0,.45)] before:pointer-events-none before:absolute before:-inset-x-px before:-top-px before:h-0.5 before:bg-[linear-gradient(90deg,#67e8f9,rgba(192,132,252,.75)_42%,transparent_78%)] before:content-[''] md:grid-cols-[minmax(0,1fr)_250px] md:grid-rows-[auto_auto_1fr] md:gap-x-[34px] md:p-7"
  >
    <figure
      class="relative col-start-1 row-span-2 row-start-1 m-0 self-start after:pointer-events-none after:absolute after:inset-[6px_-6px_-6px_6px] after:border after:border-cyan-300/40 after:content-[''] md:col-start-2 md:row-span-3 md:row-start-1 md:after:inset-[8px_-8px_-8px_8px]"
    >
      <img
        class="aspect-[4/5] w-full border border-zinc-700 object-cover object-top contrast-[1.02] saturate-[.92] md:aspect-auto md:h-[280px]"
        :alt="t('banner.authorName')"
        :src="me"
      >
    </figure>

    <p
      class="col-start-2 row-start-1 mb-[5px] flex items-center gap-[9px] self-end text-[11px] font-bold uppercase leading-[1.4] tracking-[.12em] text-cyan-300 before:block before:h-px before:w-[18px] before:shrink-0 before:bg-cyan-300 before:shadow-[0_0_10px_rgba(103,232,249,.38)] before:content-[''] md:col-start-1 md:row-start-1 md:mb-2"
      v-text="t('banner.authorRole')"
    />

    <h1
      class="col-start-2 row-start-2 m-0 text-balance text-[clamp(1.65rem,5.2vw,2.65rem)] font-bold leading-[1.04] tracking-[-.035em] md:col-start-1 md:row-start-2"
      v-text="t('banner.authorName')"
    />

    <div
      class="col-span-2 row-start-3 mt-[18px] md:col-span-1 md:col-start-1 md:row-start-3 md:mt-[22px] md:flex md:flex-col"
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
        class="mt-3.5 grid grid-cols-1 gap-x-[22px] gap-y-2 border-t border-zinc-800 min-[480px]:grid-cols-2 min-[480px]:gap-y-0 md:mt-auto"
      >
        <div class="pt-[9px]">
          <dt
            class="mb-[3px] text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400"
            v-text="t('banner.locationLabel')"
          />
          <dd
            class="m-0 text-[12px] leading-normal text-zinc-300 md:text-[12.5px]"
            v-text="t('banner.location')"
          />
        </div>

        <div class="pt-[9px]">
          <dt
            class="mb-[3px] text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400"
            v-text="t('banner.stackLabel')"
          />
          <dd
            class="m-0 text-[12px] leading-normal text-zinc-300 md:text-[12.5px]"
            v-text="t('banner.stack')"
          />
        </div>

        <div class="pt-[9px]">
          <dt
            class="mb-[3px] text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400"
            v-text="t('banner.languagesLabel')"
          />
          <dd
            class="m-0 text-[12px] leading-normal text-zinc-300 md:text-[12.5px]"
            v-text="t('banner.languages')"
          />
        </div>

        <div class="pt-[9px]">
          <dt
            class="mb-[3px] text-[10px] font-bold uppercase tracking-[.14em] text-zinc-400"
            v-text="t('banner.availabilityLabel')"
          />
          <dd
            class="m-0 text-[12px] leading-normal text-cyan-300 md:text-[12.5px]"
            v-text="t('banner.availability')"
          />
        </div>
      </dl>

      <div class="mt-4 flex flex-wrap gap-2">
        <a
          class="inline-flex items-center gap-2 border border-cyan-300 bg-cyan-300 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.1em] text-zinc-950 transition-colors hover:bg-cyan-200"
          href="mailto:manuel.detoma@gmail.com"
          v-text="t('banner.contactEmail')"
        />
        <a
          class="inline-flex items-center gap-2 border border-zinc-700 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.1em] text-zinc-200 transition-colors hover:border-cyan-300 hover:text-cyan-300"
          href="https://github.com/Raist90"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('banner.contactGithub') }}
          <Icon
            name="lucide:arrow-up-right"
            mode="svg"
            aria-hidden="true"
            class="size-3 shrink-0 opacity-60"
          />
        </a>
        <a
          class="inline-flex items-center gap-2 border border-zinc-700 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.1em] text-zinc-200 transition-colors hover:border-cyan-300 hover:text-cyan-300"
          href="https://www.linkedin.com/in/manuel-de-toma/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('banner.contactLinkedin') }}
          <Icon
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
