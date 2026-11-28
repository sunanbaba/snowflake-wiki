import { hopeTheme } from "vuepress-theme-hope";
import navbar from "./navbar.js";
import sidebar from "./sidebar.js";

export default hopeTheme({
  hostname: "https://snowflake-wiki.pages.dev",

  author: {
    name: "雪花公益站",
  },

  logo: "/logo.svg",
  repo: "sunanbaba/snowflake-wiki",
  docsBranch: "main",
  docsDir: "docs",

  navbar,
  sidebar,

  displayFooter: true,
  footer: "雪花公益站 · 面向小白的开源公益文档",
  copyright: false,

  editLink: true,
  lastUpdated: true,
  contributors: false,

  pageInfo: ["ReadingTime", "Word"],
  toc: true,

  markdown: {
    hint: true,
    gfm: true,
    codeTabs: true,
    tabs: true,
  },

  plugins: {
    slimsearch: {
      indexContent: true,
    },
  },
});
