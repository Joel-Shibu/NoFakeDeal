/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#111111",
        secondary: "#666666",
        accent: "#F5F5F7", 
        risk: {
            low: "#00ff9d", // Neon Green
            medium: "#ffaa00", // Neon Amber
            high: "#ff003c" // Neon Red
        },
        glass: {
            DEFAULT: "rgba(255, 255, 255, 0.05)",
            border: "rgba(255, 255, 255, 0.1)",
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'], // Add Mono for tech look
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
};
