import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17212f",
        muted: "#6c7889",
        canvas: "#f6f8fb",
        brand: "#6558e8",
      },
      boxShadow: {
        card: "0 8px 30px rgba(31, 45, 70, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
