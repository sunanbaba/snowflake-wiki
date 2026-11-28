import { sidebar } from "vuepress-theme-hope";

export default sidebar({
  "/guide/": [
    {
      text: "新手入门",
      collapsible: false,
      children: [
        "",
        "rules.md",
        "get-key.md",
      ],
    },
    {
      text: "软件对接与排错",
      collapsible: false,
      children: [
        "workbuddy.md",
        "faq.md",
      ],
    },
  ],
});
