import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "bg-base": "#30362F",
        "text-primary": "#FFFBDB",
        "accent-primary": "#DA7422",
        "accent-secondary": "#A59132",
      },
      fontFamily: {
        headings: ["var(--font-suse)", "monospace"],
        body: ["var(--font-body-mono)", "monospace"],
      },
    },
  },
} satisfies Config;
