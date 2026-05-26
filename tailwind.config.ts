import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E40AF',
        accent: '#06B6D4',
        dark: '#0B1120',
        'dark-card': '#111827',
        'dark-surface': '#1F2937',
      },
    },
  },
  plugins: [],
};
export default config;
