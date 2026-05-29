/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        "primary-light": "var(--primary-light)",
        "primary-pale": "var(--primary-pale)",
        "text-dark": "var(--text-dark)",
        "text-mid": "var(--text-mid)",
        bg: "var(--bg)",
      },
      fontFamily: {
        heading: "var(--font-heading)",
      },
    },
  },
  plugins: [],
};
