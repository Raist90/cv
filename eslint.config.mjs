import { createConfigForNuxt } from "@nuxt/eslint-config/flat";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";

export default createConfigForNuxt({
  // Your custom configs here
  features: {
    stylistic: {
      indent: 2,
      quotes: "double",
      semi: true,
    },
  },
})
  .override("nuxt/vue/rules", {
    rules: {
      "vue/attribute-hyphenation": ["error", "never"],
      "vue/html-self-closing": "off",
      "vue/multi-word-component-names": "off",
      "@typescript-eslint/no-explicit-any": "off",
    },
  })
  .append({
    files: ["**/*.{js,mjs,ts,vue}"],
    plugins: {
      "better-tailwindcss": betterTailwindcss,
    },
    settings: {
      "better-tailwindcss": {
        entryPoint: "./assets/css/main.css",
      },
    },
    rules: {
      // Rewrites classes to their canonical form, e.g. `w-[100%]` becomes
      // `w-full` and `mt-[16px]` becomes `mt-4`. Autofixable.
      "better-tailwindcss/enforce-canonical-classes": ["error", { rootFontSize: 16 }],
      "better-tailwindcss/no-duplicate-classes": "error",
      "better-tailwindcss/no-unnecessary-whitespace": "error",
    },
  });
