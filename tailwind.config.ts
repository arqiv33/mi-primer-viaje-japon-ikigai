import type { Config } from 'tailwindcss';

// Los colores leen variables CSS definidas en src/styles/globals.css (paleta Washi & Torii).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fondo: 'var(--fondo)',
        tarjeta: 'var(--tarjeta)',
        superficie: 'var(--superficie)',
        tinta: 'var(--tinta)',
        tinta2: 'var(--tinta2)',
        borde: 'var(--borde)',
        acento: 'var(--acento)',
        'acento-texto': 'var(--acento-texto)',
        indigo: 'var(--indigo)',
        'indigo-texto': 'var(--indigo-texto)',
        ok: 'var(--ok)',
        tokio: 'var(--tokio)',
        hakone: 'var(--hakone)',
        kioto: 'var(--kioto)',
        osaka: 'var(--osaka)',
        vuelo: 'var(--vuelo)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        jp: ['"Noto Sans JP"', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
