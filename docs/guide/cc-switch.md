---
title: CC Switch 配置教程
order: 5
---

**CC Switch**（官网：[ccswitch.io](https://ccswitch.io)）是一款跨平台桌面端管理助手，专门用来帮 **Claude Code、Codex、OpenCode、Gemini CLI** 等命令行 AI 编程工具一键切换 API 供应商。用它之后，小白再也不用手动去改复杂的 `settings.json` 或 `config.toml` 文件了。

::: tip 什么时候选 CC Switch？
如果你平时在终端里用 **Claude Code / Codex / OpenCode** 写代码，想要**点一下就切线路、不用常驻后台代理**，选 CC Switch 最省事！而且雪花公益站后台已经内置了 CC Switch 一键导入入口。
:::

## 准备工作

1. 前往 [ccswitch.io](https://ccswitch.io) 下载并安装对应系统的 **CC Switch** 客户端，先打开一次完成初始化。
2. 在雪花公益站 [API 密钥](https://api.209422.xyz/keys) 页面创建好你的专属 `sk-...` 密钥（参考 [创建 API 密钥](./get-key.md)）。

---

## 方法一：站内「一键导入」（最推荐、零手动输入）

雪花公益站已经集成 CC Switch 快捷接入支持，网页上点一下就能把地址和密钥直接传进客户端：

1. 登录雪花公益站，进入左侧边栏 **「常规 → API 密钥」**（`https://api.209422.xyz/keys`）。
2. 找到你刚创建好的密钥，点击该行右侧的操作菜单，在快捷导入列表里选择 **「CC Switch」**。
3. 浏览器会弹窗提示 **“打开 CC Switch”**，点击允许，客户端会自动弹出配置导入窗口。
4. 在弹窗中核对以下信息：
   - **目标应用**：选择你要接入的工具（如 `Claude Code`、`Codex` 或 `OpenCode`）。
   - **配置名称**：起个好记的名字，比如 `雪花公益`。
   - **接口地址与 API Key**：系统已自动填好，直接确认即可。
   - **模型映射**：把模型名称对齐为雪花公益站 [模型广场](https://api.209422.xyz/pricing) 里实际存在的模型 ID（例如主模型/强模型填 `smart` 或 `deepseek/deepseek-v4.1-flash:free`，轻量快模型填 `fast` 或 `z-ai/glm-5.3-flash:free`）。
5. 点击 **保存并启用**，立刻生效！

> *（可选配图位置：雪花公益站「API 密钥」右侧菜单选择 CC Switch，以及客户端弹出的导入确认窗口截图）*

---

## 方法二：在 CC Switch 里手动添加自定义供应商

如果浏览器没有成功唤起客户端，或者你想分别给不同工具单独配一套，按下面 4 步手动添加也很快：

### 步骤 1：选择目标工具并新建配置

1. 打开 **CC Switch** 客户端，在左侧边栏切换到你要配置的工具标签页（例如 **Claude Code**、**Codex** 或 **OpenCode**）。
2. 点击右上角的 **`+`（添加供应商 / Add Provider）** 按钮，选择 **Custom（自定义供应商）**。

### 步骤 2：填写接口地址与密钥（⚠️ 注意 `/v1` 区别！）

不同工具对接口地址末尾 `/v1` 的要求略有不同，照下表填最不容易踩坑：

| 目标工具标签页 | 接口地址（Base URL / Endpoint） | API Key | 备注 |
| :--- | :--- | :--- | :--- |
| **Claude Code** | `https://api.209422.xyz` | 你的 `sk-...` 密钥 | **通常不加 `/v1`、末尾不带 `/`**（客户端会自动拼接路径） |
| **Codex / OpenCode** | `https://api.209422.xyz/v1` | 你的 `sk-...` 密钥 | OpenAI 兼容格式，以 `/v1` 结尾 |

### 步骤 3：配置模型名称（Model Mapping）

在模型配置栏中，**务必填写雪花公益站实际开放的模型 ID**（不要留着默认的不存在的官方模型名，否则会报 `404`）：

- **主力 / 强思考模型**：`smart`、`deepseek/deepseek-v4.1-flash:free`、`moonshotai/kimi-k3.1-pro:free`
- **日常均衡模型**：`balanced`、`z-ai/glm-5.3:free`
- **轻量快速模型**：`fast`、`z-ai/glm-5.3-flash:free`

### 步骤 4：保存并点击「启用（Enable）」

1. 点击 **Add / 保存** 完成创建。
2. 回到供应商列表，找到刚建好的 `雪花公益` 卡片，**点击「启用（Enable）」**（让它变成使用中状态）。
3. **重启一次终端窗口**，重新运行你的命令行工具（例如输入 `claude`）即可生效。

::: info 小白验证与进阶提示
- **如何确认配置已生效**：在 Claude Code 对话框中输入 `/status`，如果看到接口地址已经变成 `https://api.209422.xyz` 且不再提示网页登录，说明已经成功接通！
- **背后原理（了解即可）**：点完「启用」后，CC Switch 会自动帮你把配置写入对应工具的本地配置文件（如 `~/.claude/settings.json`、`~/.config/opencode/opencode.json` 或 Codex 的 `config.toml`），平时不需要手动改这些文件，关掉 CC Switch 也不影响继续使用。
:::

---

想把雪花公益站的 OpenAI 兼容模型自动做协议转换、统一分发给多个 Agent 使用？可以接着看 [Magpie 配置教程](./magpie.md)，遇到报错请查阅 [常见报错与问题排查](./faq.md)。
