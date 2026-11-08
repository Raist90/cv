<script setup lang="ts">
import { type Locale, useTranslation } from "~/composables/useTranslation";

const { public: { locale } } = useRuntimeConfig();
const { t } = await useTranslation(locale as Locale);
</script>

<template>
  <div class="border border-amber-200 p-4 mb-8 space-y-1 text-xs">
    <h4
      class="text-sm font-semibold uppdercase text-amber-200"
      v-text="t('misc.warning')"
    />

    <div class="text-zinc-300">
      <slot />
    </div>
  </div>
</template>
