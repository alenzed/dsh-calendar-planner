# 日历计划 · Calendar planner

[GitHub 仓库](https://github.com/alenzed/dsh-calendar-planner)

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

一个把**项目拆解**与**日历待办**放在同一张桌面上的 DeepSeek Harness 插件。入口位于左侧导航栏的「日历计划 / Calendar planner」。

![日历计划：自动排期后的月历界面](screenshots/calendar-dark.webp)

## 安装

1. 下载仓库源码或 Release 中的 ZIP 并解压，得到 `calendar-planner` 文件夹。
2. 在 DeepSeek Harness 中打开 **插件 → 添加插件**，选择解压出的 `calendar-planner` 文件夹。
3. 确认插件已启用，然后点击左侧栏的 **日历计划**。

也可以直接在终端运行：

```powershell
git clone https://github.com/alenzed/dsh-calendar-planner.git
```

随后在 DSH 的 **插件 → 添加插件** 中选择克隆下来的 `dsh-calendar-planner` 文件夹。

## 能做什么

- **项目**：创建项目，记录目标、起止日期和项目色；在左侧项目列表切换并查看完成进度。
- **步骤拆解**：按阶段组织具体步骤，记录预计用时、优先级、备注和计划日期；支持勾选完成、编辑、删除。
- **月历待办**：按月查看当前项目或全部项目的步骤；点击任意一天查看当天待办。可直接给某天添加步骤、勾选完成、编辑改期。步骤名在日期格内最多显示两行，日期格的无障碍标签会读出当天全部步骤名；月历只占一个 Tab 停靠点，方向键切换日期，Home / End 到本周首尾，PageUp / PageDown 切换月份。
- **自动排期**：把未完成且未排期的步骤按顺序铺到工作日，支持起始日期、每日可用分钟数、跳过周末、重排已排期步骤。若所有未完成步骤都已有日期，页面会说明原因并提供「重排已排期步骤」一键入口。超出项目截止日期时会明确提示数量和最后日期。
- **助手协作**：注册 `calendar_planner` 工具，助手和页面读写同一份数据。可以直接对助手说：

  > 用日历计划帮我拆解「发布个人作品集」：先列阶段和步骤，给出预计用时，再按每天 60 分钟自动排到日历里。

- **持久化**：数据保存在 DSH 本机的 Storage Domain（`calendar_planner`）中，重启后保留。刷新页面、切换会话或助手修改后，页面会在重新聚焦或最多 15 秒内同步。

## 使用

1. 从左侧栏打开「日历计划」。
2. 新建项目：填写名称、目标、开始与截止日期，选择一个项目色。
3. 在「步骤」页添加具体步骤，填写阶段、预计用时、优先级和日期；也可以留空日期作为待排期。
4. 点击「自动排期」，或切到「日历」页逐日安排。点击日期后在右侧「在这一天添加步骤」，即可创建当天的待办。
5. 用步骤或待办前的复选框标记完成；点待办旁的铅笔可以改标题、阶段、日期、预计用时、优先级和备注。

## 助手工具 `calendar_planner`

工具动作：

| 动作 | 作用 |
|---|---|
| `get_state` | 读取项目与步骤，可按 `projectId`、`fromDate`、`toDate`、`includeDone` 过滤 |
| `create_project` | 创建项目；`title` 必填，可给 `goal`、`startDate`、`deadline`、`tone` |
| `update_project` | 用 `projectId` + `patch` 修改名称、目标、日期或项目色 |
| `delete_project` | 删除项目及其全部步骤 |
| `add_steps` | 用 `projectId` + `steps` 批量追加具体步骤（标题、备注、阶段、日期、预计分钟、优先级） |
| `update_step` | 用 `stepId` + `patch` 编辑步骤、改期、标记完成或取消完成 |
| `delete_step` | 删除单个步骤 |
| `auto_schedule` | 用 `projectId` 自动排期，支持 `fromDate`、`dailyMinutes`、`skipWeekends`、`includeScheduled` |

日期统一为 `YYYY-MM-DD`。步骤 `date: null` 表示待排期。自动排期默认只处理未完成且没有日期的步骤，不会移动已完成步骤；需要重新铺开时传 `includeScheduled: true`。工具返回的 ID 可用于后续操作。

## 数据与限制

- 这是插件内置的日历待办，**不会写入或同步系统日历、Outlook、Google Calendar 等外部服务**。
- 一个步骤是一个整体，自动排期不会把一个步骤拆分到多天。单步预计用时超过每日可用时间时，它会独占一个空工作日。
- 自动排期按步骤添加顺序处理；添加时按执行顺序写入，有助于得到更合理的日历。
- 自动排期只把「每天总用时不超过上限」作为约束，不识别法定节假日，也没有跨项目统一产能；「全部项目」月历用于总览，自动排期作用于一个项目。
- 新建项目默认从当天起 30 天为截止日期；助手可通过参数覆盖。
- 停用或卸载插件后入口和工具会消失，但本地存储中的数据不会被主动删除。
- 页面按 `zh` / `en` 显示，跟随 DSH 的语言设置。

## 样式与兼容性

- 插件页面通过 `main` 与 `sidebar.panellist` 插槽挂载，不替换应用根节点。
- 界面只使用 DSH 的 `--dsw-alias-*` 主题令牌与 `color-mix()` 派生色，随 DSH 的浅色/深色主题切换。
- 图标为插件原创 SVG；不依赖第三方图标包、字体或网络资源。
- 运行要求：DeepSeek Harness `^0.3.0-rc.4`，使用桌面版内置的 Storage Domain、Connection Fetch 与 Tools 服务。

## 许可证

本项目采用 [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)，SPDX 标识符为 `LicenseRef-MITNC-1.0`。它在 MIT 风格的宽松授权基础上，排除了 Anthropic, PBC 及其关联方、代表其行事的个人，以及由其运营或控制的模型、爬虫、训练与评测流程等；完整定义与条款以 [LICENSE](LICENSE) 为准。

> 说明：MITNC-1.0 属于 **source-available** 许可证，并非 OSI 开源定义（OSD）或 FSF 自由软件意义上的开源许可证；GitHub 会将其识别为自定义许可证。

## Development

This bundle is plain JavaScript with no build step:

- `index.js` — Host: durable state, validation, auto-scheduling, browser RPC route, and the `calendar_planner` tool.
- `client.js` — Web client: `window.__ModuleLoader__` factory registering the main page, sidebar entry, locale dictionaries and scoped styles.
- `locale/zh.json`, `locale/en.json` — Plugin Manager display metadata.
- `icon.svg` — Original calendar-and-check mark.
- `LICENSE` — MIT + NO CLAUDE License (MITNC-1.0), copyright 2026 alenzed.
- `test/host.test.mjs`, `test/client.test.mjs` — dependency-free Node checks for scheduling rules, validation, persistence reload, HTTP/tool sharing, locale key parity, CSS token purity, and slot registration. Run `npm test` from this directory.
- `screenshots/` — real DSH window captures from verification (demo data was removed afterwards).
