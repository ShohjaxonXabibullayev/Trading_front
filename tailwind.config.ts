import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "error": "#ffb4ab",
        "surface-container-lowest": "#050718",
        "on-tertiary": "#1a1e00",
        "background": "#080c25",
        "on-error": "#690005",
        "surface-container-high": "#13172d",
        "surface-dim": "#080c25",
        "surface-container-highest": "#1c213e",
        "on-surface-variant": "#a1a5b7",
        "primary-fixed": "#e2dfff",
        "inverse-surface": "#dee0ff",
        "on-primary-container": "#ffffff",
        "on-secondary-container": "#c4abff",
        "outline": "#464555",
        "on-primary-fixed-variant": "#321ed2",
        "on-error-container": "#ffdad6",
        "surface-variant": "#1a1e37",
        "on-primary-fixed": "#0f0069",
        "primary-container": "#4c42e9",
        "secondary": "#9d7aff",
        "primary": "#635bff",
        "surface-bright": "#2b2f49",
        "on-secondary-fixed": "#23005b",
        "error-container": "#93000a",
        "on-tertiary-fixed-variant": "#3a4d00",
        "surface-tint": "#635bff",
        "on-tertiary-container": "#1a1e00",
        "surface": "#080c25",
        "surface-container": "#0d112a",
        "tertiary-container": "#c9ff35",
        "outline-variant": "#2a2a3a",
        "inverse-on-surface": "#080c25",
        "primary-fixed-dim": "#c3c0ff",
        "on-secondary": "#ffffff",
        "tertiary-fixed": "#c9ff35",
        "secondary-container": "#4c00b0",
        "tertiary-fixed-dim": "#a5d700",
        "on-background": "#ffffff",
        "on-primary": "#ffffff",
        "on-surface": "#ffffff",
        "inverse-primary": "#4c42e9",
        "tertiary": "#c9ff35",
        "secondary-fixed-dim": "#d0bcff",
        "secondary-fixed": "#e9ddff",
        "on-secondary-fixed-variant": "#5600c9",
        "surface-container-low": "#0d112a",
        "on-tertiary-fixed": "#151f00"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
        "full": "9999px"
      },
      fontFamily: {
        "headline": ["Inter", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'neon-breath': {
          '0%, 100%': { 
            textShadow: '0 0 5px rgba(201, 255, 53, 0.4), 0 0 10px rgba(201, 255, 53, 0.2)',
            opacity: '0.8',
          },
          '50%': { 
            textShadow: '0 0 15px rgba(201, 255, 53, 0.9), 0 0 25px rgba(201, 255, 53, 0.6)',
            opacity: '1',
          },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease-out forwards',
        'neon-breath': 'neon-breath 3s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      }
    },
  },
  plugins: [],
};

export default config;
