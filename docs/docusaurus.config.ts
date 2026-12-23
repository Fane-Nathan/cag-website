import type {Config} from '@docusaurus/types';
import type {ThemeConfig} from '@docusaurus/preset-classic';
import {themes as prismThemes} from 'prism-react-renderer';

const config: Config = {
  title: 'Research Assistant',
  tagline: 'Questions and answers over arXiv papers',
  favicon: 'img/favicon.svg',

  // Built into the CAG site and served from its /docs/ path.
  url: 'https://cag-portfolio.vercel.app',
  baseUrl: '/docs/',
  trailingSlash: true,

  onBrokenLinks: 'throw',

  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  onBrokenAnchors: 'throw',

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/Fane-Nathan/cag-website/tree/main/docs/',
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      },
    ],
  ],

  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'Research Assistant',
      logo: {alt: '', src: 'img/favicon.svg'},
      items: [
        {
          href: 'https://cag-portfolio.vercel.app/',
          label: 'CAG site',
          position: 'right',
          target: '_self',
        },
        {
          href: 'https://github.com/Fane-Nathan/Research-Assistant',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash'],
    },
  } satisfies ThemeConfig,
};

export default config;
