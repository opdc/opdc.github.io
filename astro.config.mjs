import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { unified } from '@astrojs/markdown-remark'
import { fileURLToPath } from 'url'

export default defineConfig({
  site: 'https://opdc.or.kr',
  // Astro 7 default is 'jsx'; keep previous whitespace handling so rendered HTML is unchanged
  compressHTML: true,
  // Astro 7 default (Sätteri) mis-curls an opening quote after Hangul; keep the remark pipeline used until v6
  markdown: {
    processor: unified(),
  },
  devToolbar: {
    enabled: false
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
  },
  integrations: [
    react(),
    mdx(),
    sitemap(),
  ],
})
