import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', 'shadcn-nuxt'],

  ssr: false,

  imports: {
    dirs: ['components/ui'],
  },

  devtools: { enabled: true },

  css: ['~/assets/css/tailwind.css'],

  runtimeConfig: {
    public: {
      convexUrl: 'http://localhost:3210',
      clerk: {
        publishableKey: '',
      },
    },
  },

  dir: {
    app: '/',
  },

  compatibilityDate: '2025-07-15',

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  shadcn: {
    prefix: '',
    componentDir: './components/ui',
  },
});
