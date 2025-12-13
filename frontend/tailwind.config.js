// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6',
          dark: '#1e40af',
        },
        secondary: {
          DEFAULT: '#8b5cf6',
          dark: '#6d28d9',
        },
        accent: {
          DEFAULT: '#10b981',
          dark: '#047857',
        },
      }
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        light: {
          primary: '#3b82f6',
          secondary: '#8b5cf6',
          accent: '#10b981',
          neutral: '#374151',
          'base-100': '#ffffff',
          'base-200': '#f3f4f6',
          'base-300': '#e5e7eb',
        },
        dark: {
          primary: '#60a5fa',
          secondary: '#a78bfa',
          accent: '#34d399',
          neutral: '#d1d5db',
          'base-100': '#1f2937',
          'base-200': '#111827',
          'base-300': '#374151',
        },
      },
    ],
  },
}