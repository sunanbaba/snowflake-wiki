import { viteBundler } from "@vuepress/bundler-vite";
import { defineUserConfig } from "vuepress";
import theme from "./theme.js";

export default defineUserConfig({
  base: "/",
  lang: "zh-CN",
  title: "雪花公益站 Wiki",
  description: "雪花公益站新手保姆级使用指南：站内规则、令牌创建与 WorkBuddy 对接教程",
  head: [
    ["link", { rel: "icon", href: "/logo.svg" }],
  ],
  bundler: viteBundler({
    viteOptions: {
      ssr: {
        noExternal: ["@vuepress/search-helper", "@vuepress/plugin-slimsearch"],
      },
    },
  }),
  theme,
});
