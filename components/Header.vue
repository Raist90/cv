<script setup lang="ts">
type NavLink = {
  label: string;
  href: string;
};

type Props = {
  links: NavLink[];
};
const props = defineProps<Props>();

function isExternal(href: string) {
  return /^(https?:|mailto:)/.test(href);
}

function isHttp(href: string) {
  return href.startsWith("http");
}

const homeLink = computed(() => (
  props.links.find(link => link.href === "/")
  ?? { label: "manueldetoma.it", href: "/" }
));
const routeLinks = computed(() => (
  props.links.filter(link => !isExternal(link.href) && link.href !== "/")
));
const contactLinks = computed(() => (
  props.links.filter(link => isExternal(link.href))
));
</script>

<template>
  <header class="sticky top-0 z-100 w-full border-b border-zinc-700 bg-zinc-950/80 px-4 backdrop-blur-md lg:px-0">
    <nav
      aria-label="Main"
      class="mx-auto flex min-h-[54px] w-full max-w-[900px] flex-wrap items-center gap-x-6 gap-y-2.5 py-2.5 min-[720px]:flex-nowrap min-[720px]:py-0"
    >
      <NuxtLink
        :to="homeLink.href"
        class="order-1 inline-flex items-center gap-2.5 focus-visible:underline focus-visible:underline-offset-2"
      >
        <span
          aria-hidden="true"
          class="grid size-[18px] shrink-0 place-items-center bg-cyan-300 text-[8px] font-extrabold tracking-[.02em] text-zinc-950"
        >
          MD
        </span>
        <span
          class="text-[11.5px] leading-none text-zinc-50"
          v-text="homeLink.label"
        />
      </NuxtLink>

      <ul
        v-if="routeLinks.length"
        class="order-3 -mx-4 flex w-[calc(100%+2rem)] items-center gap-5 overflow-x-auto px-4 text-[10px] font-bold uppercase tracking-[.1em] min-[720px]:order-2 min-[720px]:mx-0 min-[720px]:w-auto min-[720px]:overflow-visible min-[720px]:px-0"
      >
        <li
          v-for="link in routeLinks"
          :key="link.href"
          class="list-none shrink-0"
        >
          <NuxtLink
            :to="link.href"
            class="text-zinc-300 transition-colors hover:text-zinc-50 focus-visible:underline focus-visible:underline-offset-2"
            activeClass="nav-active"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>

      <div class="order-2 ml-auto hidden items-center gap-3.5 min-[720px]:order-3 min-[820px]:flex">
        <a
          v-for="link in contactLinks"
          :key="link.href"
          :href="link.href"
          :target="isHttp(link.href) ? '_blank' : undefined"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-0.5 text-[9.5px] font-bold uppercase tracking-[.08em] text-zinc-400 transition-colors hover:text-cyan-300 focus-visible:underline focus-visible:underline-offset-2"
        >
          {{ link.label }}
          <Icon
            v-if="isHttp(link.href)"
            name="lucide:arrow-up-right"
            mode="svg"
            aria-hidden="true"
            class="size-2.5 shrink-0 text-zinc-600"
          />
        </a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.nav-active {
  color: #fafafa;
}

.nav-active::before {
  content: "";
  display: inline-block;
  width: 4px;
  height: 4px;
  margin-right: 6px;
  vertical-align: middle;
  background: #67e8f9;
  box-shadow: 0 0 8px rgba(103, 232, 249, .38);
}
</style>
