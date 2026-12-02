import { meta } from './shared/utils/meta';
import { defineNuxtConfig, type NuxtConfig } from 'nuxt/config';

const config: NuxtConfig = {
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  css: ['~/assets/styles/index.css'],
  features: { inlineStyles: true },
  modules: ['@nuxt/image', '@nuxtjs/sitemap', '@desource/phone-mask-nuxt', '@desource/context7-widget-nuxt'],

  image: { ipx: { maxAge: 2592000 } },
  routeRules: {
    '/fonts/**': { headers: { 'cache-control': 'public, max-age=2592000' } }
  },

  context7Widget: {
    lazy: true,
    defaults: {
      widgetId: 'phone-mask-docs',
      title: 'Phone Mask AI Assistant',
      launcherLabel: 'Ask Docs AI',
      placeholder: 'Ask about phone-mask...',
      initialMessage: 'Ask about **phone-mask** setup, country detection, formatting, or framework integrations.',
      position: 'anchor',
      closeOnOutsideClick: true,
      theme: 'dark',
      preset: 'glass',
      color: '#ffffff'
    }
  },

  vite: {
    optimizeDeps: {
      include: ['ogl', 'gsap']
    }
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: meta.title,
      link: [
        { rel: 'preload', href: '/fonts/nunito.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/logo/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
        { rel: 'icon', href: '/logo/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
        { rel: 'apple-touch-icon', href: '/logo/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ],
      meta: [
        // TODO: Uncomment fields below when ready
        {
          name: 'description',
          content: meta.description
        },
        {
          name: 'keywords',
          content: meta.keywords
        },
        {
          name: 'twitter:title',
          content: meta.title
        },
        {
          name: 'twitter:description',
          content: meta.description
        },
        {
          name: 'twitter:image',
          content: meta.ogImage
        },
        {
          name: 'twitter:image:alt',
          content: meta.title
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image'
        },
        {
          name: 'twitter:site',
          content: meta.x
        },
        {
          property: 'og:title',
          content: meta.title
        },
        {
          property: 'og:description',
          content: meta.description
        },
        {
          property: 'og:url',
          content: meta.url
        },
        {
          property: 'og:image',
          content: meta.ogImage
        },
        {
          property: 'og:image:secure_url',
          content: meta.ogImage
        },
        {
          property: 'og:image:alt',
          content: meta.title
        },
        {
          property: 'og:image:width',
          content: meta.ogImageWidth
        },
        {
          property: 'og:image:height',
          content: meta.ogImageHeight
        },
        {
          property: 'og:url',
          content: meta.url
        },
        {
          property: 'og:type',
          content: 'website'
        }
      ]
    }
  }
};

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig(config) as NuxtConfig;
