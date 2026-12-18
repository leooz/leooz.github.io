import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Léonard",
  description: "Mon blog d'ingénierie",
  head: [['link', {rel : 'icon', href: '/logo/leooz.png'}]],
  // Pages encore au stade de modèle : gardées dans le repo mais pas publiées.
  // Pour publier un projet : remplir sa page, la retirer d'ici et remettre son lien dans index.md.
  srcExclude: [
    '*/{technologies,challenges,fonctionnalites,apprentissages}.md',
    'ppcc/**',
    'projet-mod-3d/**',
    'api-examples.md',
    'markdown-examples.md'
  ],
  themeConfig: {
    logo: '/logo/leooz.png',
    // https://vitepress.dev/reference/default-theme-config
    nav: [],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/leooz' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/leonardcorre/' }
    ]
  }
})

