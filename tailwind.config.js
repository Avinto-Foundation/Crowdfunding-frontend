/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary — warm terracotta (soft, friendly)
        "light-primary": "#c2683a",
        "light-on-primary": "#ffffff",
        "light-primary-container": "#f4dcc8",
        "light-on-primary-container": "#3a1a08",
        // Secondary — deep forest green (trust, nature)
        "light-secondary": "#2d4a3e",
        "light-on-secondary": "#ffffff",
        // Surfaces — soft cream and warm whites
        "light-surface": "#fbf6ef",
        "light-on-surface": "#1f1b16",
        "light-surface-variant": "#f0e8da",
        "light-on-surface-variant": "#504538",
        "light-surface-container-lowest": "#ffffff",
        "light-surface-container-low": "#f7f1e8",
        "light-surface-container": "#f1ebdf",
        "light-surface-container-high": "#ebe5d9",
        "light-surface-container-highest": "#e5dfd3",
        // Outlines — soft warm gray
        "light-outline": "#82766a",
        "light-outline-variant": "#d3c7b8",
        // Error — soft red
        "light-error": "#a83232",
        "light-on-error": "#ffffff",
        "light-error-container": "#f8d8d8",
        "light-on-error-container": "#4a0a0a",
        // Success — sage green
        "light-success": "#5a7a4a",
        "light-on-success": "#ffffff",
        // Accent — warm amber for highlights
        "light-accent": "#d4a04c",
        "light-on-accent": "#1f1b16",
      },
      fontFamily: {
        headline: ['"Fraunces"', "serif"],
        title: ['"Fraunces"', "serif"],
        body: ['"Inter"', "sans-serif"],
        label: ['"Inter"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      fontSize: {
        "headline-lg": ["2.5rem", { lineHeight: "3.25rem", fontWeight: "400" }],
        "headline-lg-mobile": ["2rem", { lineHeight: "2.75rem", fontWeight: "400" }],
        "headline-md": ["2rem", { lineHeight: "2.5rem", fontWeight: "400" }],
        "title-lg": ["1.375rem", { lineHeight: "1.75rem", fontWeight: "500" }],
        "title-md": ["1rem", { lineHeight: "1.5rem", fontWeight: "500" }],
        "title-sm": ["0.875rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75rem", fontWeight: "400" }],
        "body-md": ["1rem", { lineHeight: "1.5rem", fontWeight: "400" }],
        "body-sm": ["0.875rem", { lineHeight: "1.25rem", fontWeight: "400" }],
        "label-lg": ["0.875rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        "label-sm": ["0.75rem", { lineHeight: "1rem", fontWeight: "500" }],
      },
      spacing: {
        "gutter-xs": "0.25rem",
        "gutter-sm": "0.5rem",
        "gutter-md": "1rem",
        "gutter-lg": "1.5rem",
        "gutter-xl": "2.5rem",
        "page-margin": "1.5rem",
        section: "4rem",
      },
      borderRadius: {
        "soft": "0.75rem",
        "softer": "1rem",
        "pill": "9999px",
      },
      boxShadow: {
        "soft": "0 1px 2px rgba(60, 40, 20, 0.04), 0 2px 8px rgba(60, 40, 20, 0.06)",
        "card": "0 1px 3px rgba(60, 40, 20, 0.06), 0 4px 12px rgba(60, 40, 20, 0.04)",
      },
      transitionDuration: {
        "state-change": "200ms",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
  ],
}