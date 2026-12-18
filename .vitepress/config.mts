import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Léonard",
  description: "Mon blog d'ingénierie",
  head: [['link', {rel : 'icon', href: '/logo/leooz.png'}]],
  // Pages encore au stade de modèle : gardées dans le repo mais pas publiées.
  // Pour publier un projet : remplir sa page, la retirer d'ici et remettre son lien dans index.md.
  srcExclude: [
    'partipark/**',
    'ppcc/**',
    'projet-mod-3d/**',
    'reddit-tiktok-story/**',
    'vinted-discord-bot/**',
    'iot-games/**',
    'diacter/{challenges,fonctionnalites,apprentissages}.md',
    'api-examples.md',
    'markdown-examples.md'
  ],
  themeConfig: {
    logo: '/logo/leooz.png',
    // https://vitepress.dev/reference/default-theme-config
    nav: [],

    sidebar: {
      '/diacter/': [
        { text: 'Introduction', link: '/diacter/' },
        { text: 'Technologies utilisées', link: '/diacter/technologies' }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/leooz' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/leonardcorre/' }
    ]
  }
})

