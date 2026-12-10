<script setup lang="ts">
import { type Locale, useTranslation } from "~/composables/useTranslation";

const { public: { locale } } = useRuntimeConfig();
const { t } = await useTranslation(locale as Locale);
</script>

<template>
  <div class="mb-8 space-y-1 border border-amber-300/40 bg-amber-300/[.04] p-4 text-xs">
    <h4
      class="text-sm font-semibold uppercase text-amber-200"
      v-text="t('misc.warning')"
    />

    <div class="text-zinc-300">
      <slot />
    </div>
  </div>
</template>
