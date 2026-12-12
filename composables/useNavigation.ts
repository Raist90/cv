export type NavLink = {
  label: string;
  href: string;
  type?: "route" | "contact";
  target?: string;
};

/**
 * Reads the navigation links cached by `layouts/default.vue`.
 * The layout owns the `"navigation"` query, this only picks the result from the payload.
 */
export function useNavigation() {
  const { data } = useNuxtData<{ links: NavLink[] }>("navigation");
  return computed(() => data.value?.links ?? []);
}
