// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Untangled Documentation",
  tagline: "Institutional-grade credit investment on-chain",
  favicon: "img/small_logo.png",

  // Set the production url of your site here
  url: "https://app.untangled.finance",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "", // Usually your GitHub org/user name.
  projectName: "", // Usually your repo name.

  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          //editUrl:
          //'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          //editUrl:
          //'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  plugins: [
    [
      "@docusaurus/plugin-client-redirects",
      {
        // Prime Vault "Deposit and withdraw" became two pages.
        redirects: [
          {
            from: "/docs/Prime/prime-vault/deposit-and-withdraw",
            to: "/docs/Prime/prime-vault/deposit",
          },
          // Prime on EVM became the Prime on Ethereum section.
          {
            from: "/docs/Prime/prime-on-evm",
            to: "/docs/Prime/prime-on-ethereum",
          },
        ],
        // The Products section was renamed Solutions (/docs/products ->
        // /docs/solutions). Keep old links working, including any subpath.
        createRedirects(existingPath) {
          if (existingPath.startsWith("/docs/solutions")) {
            return [existingPath.replace("/docs/solutions", "/docs/products")];
          }
          return undefined;
        },
      },
    ],
  ],

  themes: [
    [
      "@docusaurus/theme-mermaid",
      {
        mermaid: {
          theme: { light: "neutral", dark: "dark" },
        },
      },
    ],
  ],

  stylesheets: [
    {
      href: "https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css",
      type: "text/css",
      integrity:
        "sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM",
      crossorigin: "anonymous",
    },
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "img/docusaurus-social-card.jpg",
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: "Untangled",
        logo: {
          alt: "Untangled",
          src: "img/small_logo.png",
        },
        items: [
          {
            type: "docSidebar",
            sidebarId: "intro",
            position: "left",
            label: "Welcome",
          },
          {
            type: "dropdown",
            label: "Solutions",
            to: "/docs/solutions",
            position: "left",
            items: [
              { type: "docSidebar", sidebarId: "prime", label: "Untangled Prime" },
              { type: "docSidebar", sidebarId: "payfi", label: "Prime PayFi" },
            ],
          },
          {
            type: "dropdown",
            label: "Protocols",
            to: "/docs/protocols",
            position: "left",
            items: [
              { type: "docSidebar", sidebarId: "octogate", label: "OctoGate" },
              { type: "docSidebar", sidebarId: "lend", label: "OctoLend" },
              { type: "docSidebar", sidebarId: "vault", label: "OctoVault" },
              { type: "docSidebar", sidebarId: "gear", label: "OctoGear" },
              { type: "docSidebar", sidebarId: "octopos", label: "OctoPos" },
              { type: "docSidebar", sidebarId: "loop", label: "Untangled Loop" },
            ],
          },
          {
            href: "https://github.com/untangledfinance",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ["bash"],
      },
    }),
};

export default config;
