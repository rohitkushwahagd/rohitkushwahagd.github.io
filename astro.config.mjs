import {defineConfig} from 'astro/config'
import sitemap from '@astrojs/sitemap'
export default defineConfig({outDir:'./docs',site:process.env.SITE_URL || 'https://rohitkushwahagd.github.io', integrations:[sitemap()],trailingSlash:'always', build:{inlineStylesheets:'always'}})

