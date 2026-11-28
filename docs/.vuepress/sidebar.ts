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
      text: "软件对接",
      collapsible: false,
      children: [
        "workbuddy.md",
        "cc-switch.md",
        "magpie.md",
      ],
    },
    {
      text: "排错与帮助",
      collapsible: false,
      children: [
        "faq.md",
      ],
    },
  ],
});
