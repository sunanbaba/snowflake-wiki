import { navbar } from "vuepress-theme-hope";

export default navbar([
  {
    text: "首页",
    link: "/",
  },
  {
    text: "新手上手",
    link: "/guide/",
  },
  {
    text: "站内规则",
    link: "/guide/rules.html",
  },
  {
    text: "软件对接",
    prefix: "/guide/",
    children: [
      { text: "WorkBuddy（日常办公主力）", link: "workbuddy.html" },
      { text: "CC Switch（编程工具一键切换）", link: "cc-switch.html" },
      { text: "Magpie（本地多 Agent 网关）", link: "magpie.html" },
    ],
  },
  {
    text: "报错排查",
    link: "/guide/faq.html",
  },
]);
