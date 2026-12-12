<script setup lang="ts">
import Footer from "~/components/Footer.vue";
import Header from "~/components/Header.vue";

// The `"navigation"` key is read by `useNavigation()`, keep it stable.
const { data: navigation } = await useAsyncData("navigation", () => {
  return queryCollection("navigation").first();
});
</script>

<template>
  <main>
    <div class="pb-12">
      <Header
        v-if="navigation?.links"
        :links="navigation.links"
      />

      <div class="px-4 lg:px-0">
        <slot />
      </div>
    </div>

    <Footer
      v-if="navigation?.links.length"
      :links="navigation.links"
    />
  </main>
</template>
