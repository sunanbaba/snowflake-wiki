---
title: Magpie 配置教程
order: 6
---

**Magpie**（官网：[usemagpie.ai](https://usemagpie.ai)，开源项目 `yetone/magpie`）是一款本地 AI 网关与多 Agent 模型管理工具。它会在你的电脑本地运行一个轻量转发网关（默认 `127.0.0.1:3425`），**自动完成 OpenAI / Anthropic / Gemini 之间的协议互转**，把雪花公益站的模型统一分发给 **Claude Code、Codex、OpenCode、Cursor** 等各种 Agent 使用。

::: tip 什么时候选 Magpie？
如果你发现某个编程 Agent（比如 Claude Code）直接连 OpenAI 格式模型容易遇到协议不兼容，或者你想**在一个界面里自动拉取雪花公益站全部 19 个模型、随手切着给不同 Agent 用**，选 Magpie 特别顺手！
:::

## 第 1 步：下载并启动 Magpie

1. 前往官网 [usemagpie.ai](https://usemagpie.ai) 下载对应系统（Windows / macOS / Linux）的客户端并安装。
2. 安装完成后启动一次 **Magpie**，它会自动在后台托盘 / 菜单栏中运行本地网关。

## 第 2 步：添加「雪花公益」自定义供应商

1. 打开 Magpie 主界面，点击进入 **「供应商（Providers）」** 页面。
2. 点击 **「添加供应商（Add provider）」**，在列表中选择 **「自定义供应商（Custom Provider）」**。
3. 对照下表逐项填写参数：

| Magpie 表单字段 | 填写内容 | 小白避坑提醒 |
| :--- | :--- | :--- |
| **名称（Name）** | `snowflake`（或 `雪花公益`） | 随便起个好认的英文/中文名 |
| **主协议（Protocol）** | 选择 **OpenAI 兼容（OpenAI-compatible）** | Magpie 会自动帮你把 OpenAI 协议转换给其他 Agent 使用 |
| **API 地址（Base URL）** | `https://api.209422.xyz/v1` | 只填到 `/v1`，**千万不要**在末尾加 `/chat/completions` |
| **密钥（API Key）** | 粘贴你在站内 [API 密钥](https://api.209422.xyz/keys) 页复制的 `sk-...` 密钥 | 粘贴后检查首尾不要多出空格 |

4. 点击 **「获取模型（Fetch Models）」**，Magpie 会自动从雪花公益站拉取当前开放的模型列表（共 19 个模型）。
5. 勾选你常用的模型（推荐先勾 `smart`、`balanced`、`fast`、`deepseek/deepseek-v4.1-flash:free`、`z-ai/glm-5.3:free`、`moonshotai/kimi-k3.1-pro:free`），点击 **「保存」**。

> *（可选配图位置：Magpie「添加供应商」表单填好 `https://api.209422.xyz/v1` 并点「获取模型」后的截图）*

## 第 3 步：在「Agent」页面一键绑定模型

添加好供应商后，把模型分配给你电脑上装好的 Agent 就大功告成：

1. 切换到 Magpie 的 **「Agent（Agents）」** 页面，界面会自动识别出你本机已安装的 AI 工具（如 Claude Code、Codex、OpenCode、Cursor 等）。
2. 找到你想接雪花公益站的 Agent（例如 **Claude Code**），点击它后面的模型下拉框。
3. 在列表里选中你刚添加的雪花公益站模型（例如 `snowflake/smart` 或 `snowflake/deepseek/deepseek-v4.1-flash:free`）并保存。

> *（可选配图位置：Magpie「Agents」页面为 Claude Code 选择雪花公益站模型的截图）*

## 第 4 步：重新打开 Agent 开始使用

::: warning 新手最容易忘的一点：保持 Magpie 在后台运行！
Magpie 是通过本机网关（`127.0.0.1:3425`）帮你的 Agent 做协议转换和转发的。**使用 Agent 对话期间，请不要把 Magpie 彻底退出**（最小化到系统托盘/菜单栏即可）；如果关掉了 Magpie，Agent 会提示连接失败。
:::

1. 保存绑定后，**重新打开一个终端窗口**（或重启对应的编辑器/Agent 会话）。
2. 像平时一样启动你的工具（例如输入 `claude`），请求就会自动经由 Magpie 网关走雪花公益站额度了！

::: info 命令行快捷玩法（进阶可选，小白可跳过）
如果你习惯在终端里敲命令，也可以用 Magpie CLI 快速配置或看实时请求日志：

```bash
# 添加雪花公益站为自定义供应商
magpie provider add snowflake --base-url "https://api.209422.xyz/v1" --key "sk-你的API密钥"

# 一键把 Claude Code 切换到雪花公益站模型
magpie claude snowflake/deepseek/deepseek-v4.1-flash:free

# 遇到报错时打开实时监控日志排查
magpie tui
```
:::

---

如果在连接或调用过程中遇到报错，请前往 [常见报错与问题排查](./faq.md) 对症解决。
