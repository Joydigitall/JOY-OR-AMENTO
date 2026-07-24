import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#2D1D17", cream: "#F5EFE7", gold: "#C7A15A", ice: "#FAF9F6" }, fontFamily: { display: ["var(--font-cormorant)"], sans: ["var(--font-manrope)"] } } },
  plugins: []
} satisfies Config;
