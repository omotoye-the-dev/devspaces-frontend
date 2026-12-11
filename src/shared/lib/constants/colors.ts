/**
 * Color values are defined once, in the @theme blocks of src/styles/index.css.
 * Code that needs a color in TypeScript uses the theme variable or class from here.
 */

export const CATEGORY_COLORS: Record<string, string> = {
  frontend: "var(--color-category-frontend)",
  backend: "var(--color-category-backend)",
  devops: "var(--color-category-devops)",
  design: "var(--color-category-design)",
  mobile: "var(--color-category-mobile)",
  "data-science": "var(--color-category-data-science)",
  "machine-learning": "var(--color-category-machine-learning)",
  security: "var(--color-category-security)",
  database: "var(--color-category-database)",
  cloud: "var(--color-category-cloud)",
};

export const DEFAULT_CATEGORY_COLOR = "var(--color-primary)";

export const HISTORY_ACCENT_CLASSES = [
  "bg-primary",
  "bg-teal-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-violet-500",
];

export const AVATAR_ACCENT_CLASSES = [
  "bg-violet-500",
  "bg-emerald-500",
  "bg-sky-500",
  "bg-amber-500",
  "bg-rose-500",
];
