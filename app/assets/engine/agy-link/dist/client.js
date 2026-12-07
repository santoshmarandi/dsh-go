window.__ModuleLoader__.load({
	id: "dsh-agy-link",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region src/client/locales/zh.ts
		/** Simplified Chinese is preserved as the original UI language and key source. */
		const zh = {
			"section.label": "Antigravity",
			"code.title": "代码",
			"code.inspect": "检查",
			"tv.command": "命令",
			"tv.write": "写入",
			"tv.edit": "编辑",
			"tv.read": "读取",
			"tv.search": "搜索",
			"tv.webSearch": "网页搜索",
			"tv.list": "列表",
			"tv.delete": "删除",
			"tv.tool": "工具",
			"tv.checklist": "检查清单",
			"tv.focus": "当前焦点",
			"tv.checklistProgress": "{done}/{total} 步",
			"tv.checklistInProgress": "{count} 进行中",
			"tv.checklistSkipped": "{count} 已跳过",
			"tv.checklistFailed": "{count} 失败",
			"tv.noOutput": "(无输出)",
			"tv.noMatches": "(无匹配)",
			"tv.noChanges": "(无文本变更)",
			"tv.emptyDir": "(空目录)",
			"tv.noDetail": "(无详情)",
			"tv.mirrorReloadSkipped": "步骤已在 agy 中执行完成（插件重载期间跳过结果回放，非工具报错）",
			"tv.hint.expandInspect": "点击展开 · 右键检查",
			"tv.hint.collapseInspect": "点击收起 · 右键检查",
			"tv.hint.expand": "点击展开",
			"tv.hint.collapse": "点击收起",
			"tv.diffMore": "… 其余 {count} 行未渲染",
			"code.copy": "复制",
			"code.copied": "已复制",
			"console.title": "Antigravity 管理控制台",
			"status.ready": "就绪",
			"status.needsAuth": "待认证",
			"status.loading": "正在加载 Antigravity 状态...",
			"status.authRequired": "需重新登录",
			"status.cooldown": "冷却中",
			"status.tosBanned": "已封禁 (ToS)",
			"status.validationRequired": "需安全验证",
			"status.authReview": "认证复核中",
			"status.authReviewHint": "后台正在复核此账号，通常几分钟内自动恢复，无需重新登录",
			"account.setActive": "设为当前",
			"account.settingActive": "切换中",
			"account.activeSet": "已切换当前使用账号",
			"account.activeSetFailed": "该模型组下此账号当前不可用（冷却中或需重新登录）",
			"account.reauth": "重新登录",
			"account.reauthing": "重登中",
			"account.reauthTitle": "原位重新登录此账号（保留别名、代理与优先级）",
			"status.proxy": "代理",
			"status.inUse": "当前使用",
			"account.predictedInUse": "预计使用",
			"account.add": "添加 Google 账号",
			"account.addCredential": "添加账号 / 密钥",
			"account.aliasDefault": "备用 Google 账号 {number}",
			"account.defaultAlias": "主账号（系统登录）",
			"account.rename": "重命名",
			"account.renameTitle": "编辑该账号的显示名称",
			"account.renameEmpty": "账号名称不能为空",
			"account.renamed": "账号名称已更新",
			"account.renamePlaceholder": "账号名称",
			"decision.quickFill": "💬 点击选项快速填入：",
			"decision.insertTooltip": "点击填入: {text}",
			"decision.insertPayload": "我选择 {choice}",
			"image.zoomHint": "{alt}（点击全屏放大）",
			"image.previewTitle": "预览图片（{name}）",
			"image.previewChip": "预览",
			"image.playTitle": "播放视频（{name}）",
			"image.playChip": "播放",
			"image.lightboxHint": "点击放大预览",
			"audio.toggleTitle": "播放/切换音频播放器（{name}）",
			"audio.listenChip": "试听",
			"audio.openBtn": "打开",
			"embed.collapse": "收起",
			"embed.expand": "展开",
			"embed.source": "源码",
			"file.openedInSidebar": "已在原生边栏打开：{name}",
			"file.openedInSystem": "已在系统程序中打开：{name}",
			"file.openFailed": "打开失败：{error}",
			"file.notFound": "未找到文件",
			"lightbox.zoomIn": "放大",
			"lightbox.zoomOut": "缩小",
			"lightbox.reset": "实际大小（1:1）",
			"lightbox.openWithApp": "用系统默认应用打开",
			"lightbox.reveal": "在访达 / 资源管理器中显示",
			"lightbox.copyPath": "复制完整文件路径",
			"lightbox.copyImage": "复制图片到剪贴板（⌘/Ctrl+C）",
			"lightbox.close": "关闭（ESC）",
			"lightbox.unavailableTitle": "无法直接预览媒体",
			"lightbox.unavailableHint": "文件可能正在生成中、已移动或格式需由外部应用呈现。",
			"lightbox.revealAction": "在访达/资源管理器中查找",
			"lightbox.revealed": "已在文件管理器中定位",
			"lightbox.revealFailed": "无法定位文件",
			"lightbox.revealFailedDetail": "定位失败：{error}",
			"lightbox.openedInApp": "已在系统应用中打开",
			"lightbox.openFailed": "打开失败：{error}",
			"lightbox.unknownError": "未知错误",
			"lightbox.pathCopied": "文件路径已复制到剪贴板",
			"lightbox.imageCopied": "图片已复制到剪贴板",
			"lightbox.copyImageFailed": "复制图片失败：{error}",
			"lightbox.hintClose": "ESC 退出 · 点击空白处关闭",
			"lightbox.hintZoom": "ESC 退出 · 滚轮缩放 · 拖拽平移 · ⌘/Ctrl+C 复制图片",
			"lightbox.loading": "加载媒体中…",
			"lightbox.zoomInChip": "放大",
			"lightbox.zoomOutChip": "缩小",
			"lightbox.openChip": "打开",
			"lightbox.revealChip": "定位",
			"lightbox.copyImageChip": "复制图片",
			"lightbox.copyChip": "复制路径",
			"lightbox.copiedChip": "✓ 已复制",
			"lightbox.closeChip": "关闭",
			"mermaid.viewSource": "查看源码",
			"mermaid.viewDiagram": "查看图表",
			"mermaid.toggle": "切换图表与原始代码",
			"mermaid.parseFailed": "⚠️ Mermaid 图表解析失败，已保留原始代码呈现",
			"compaction.contextCompacted": "上下文已压缩",
			"question.insert": "💬 填入对话框",
			"question.inserted": "✓ 已填入对话框",
			"question.recorded": "已记录：{value}",
			"account.proxyPlaceholder": "专属代理 URL（如 http://127.0.0.1:7890，留空则继承全局）",
			"account.aliasPlaceholder": "账号别名（例如：备用账号 2）",
			"account.removeTitle": "移除此账号",
			"aria.aliasInput": "账号别名",
			"aria.proxyInput": "专属代理 URL",
			"aria.authCodeInput": "授权码或回调 URL",
			"aria.closeToast": "关闭提示",
			"account.details": "明细",
			"account.collapse": "收起",
			"account.expandOthers": "展开查看 Claude & GPT-OSS 模型额度",
			"account.collapseOthers": "收起 Claude & GPT-OSS 模型额度",
			"account.otherModels": "Claude / GPT 额度",
			"account.expandModels": "展开查看模型明细",
			"account.collapseModels": "收起模型明细",
			"account.sync": "同步",
			"account.syncing": "同步中",
			"account.syncTitle": "刷新此账号（换号后立即同步 email / 额度 / 模型）",
			"account.models": "单模型明细：",
			"account.clearCooldown": "清除冷却",
			"account.clearCooldownDone": "已清除冷却限制",
			"account.collapsedCoolingHint": "（{families} 冷却中）",
			"account.poolHeading": "账号池 ({count})",
			"account.removed": "已移除账号：{alias}",
			"plan.ultra": "Ultra",
			"plan.pro": "Pro",
			"plan.free": "Free",
			"plan.enterprise": "Enterprise",
			"quota.modelPaused": "单模型暂停",
			"quota.fiveHour": "5 小时额度",
			"quota.weekly": "周额度",
			"quota.refreshed": "额度已刷新",
			"quota.refreshStarted": "正在同步额度，稍后自动更新",
			"quota.windowReset": "已重置 · 可用",
			"quota.windowResetStale": "窗口已重置 · 数据停留在 {time}",
			"quota.unactivated": "未激活",
			"quota.unactivatedTitle": "未激活 · 预热启动计时",
			"quota.refreshInProgress": "该账号正在刷新中，请稍候",
			"quota.unavailableTitle": "配额刷新失败",
			"quota.unavailable.no_license": "此账号无有效许可（接口 403）",
			"quota.unavailable.no_summary_access": "免费账号 · 仅限周配额（汇总接口被拒绝）",
			"quota.unavailable.no_summary_access_paid": "汇总接口被拒绝（403 PERMISSION_DENIED）· 5 小时/周汇总未更新",
			"quota.unavailable.validation_required": "Google 要求网页验证账号（VALIDATION_REQUIRED）",
			"quota.unavailable.tos_violation": "账号已被 Google 停用（TOS_VIOLATION）",
			"quota.verifyNow": "前往验证",
			"quota.unavailable.auth": "登录凭据已失效（401）",
			"quota.unavailable.unreachable": "配额接口不可达",
			"quota.unavailable.partial": "只取到模型级数据，5 小时/周额度未更新",
			"quota.unavailableSince": " · 数据停留在 {time}",
			"quota.paceSurplus": "节奏充裕（富裕 +{pct}%）",
			"quota.paceFast": "消耗较快（超耗 {pct}%）",
			"quota.paceOnTrack": "消耗均衡",
			"quota.timeMarkerTitle": "窗口时间剩余基准线",
			"proxy.button": "代理",
			"proxy.placeholder": "专属代理 URL（如：http://127.0.0.1:7890；留空则使用全局）",
			"proxy.save": "保存",
			"proxy.saved": "代理已保存",
			"cancel": "取消",
			"auth.openBrowser": "打开浏览器登录",
			"auth.openingBrowser": "正在打开浏览器...",
			"auth.importToken": "导入 Token",
			"auth.importingToken": "正在导入并验证 Token...",
			"auth.tokenPlaceholder": "粘贴 refresh_token 或 OAuth Token JSON...",
			"auth.importSuccess": "Token 导入成功",
			"auth.importFailed": "Token 导入失败",
			"auth.browserTab": "浏览器授权",
			"auth.tokenTab": "导入 Token",
			"auth.apiKeyTab": "Gemini API Key",
			"auth.browserOpened": "浏览器已打开 Google 授权页，完成授权后将自动同步",
			"auth.browserManual": "无法自动打开浏览器，请点击下方链接手动完成授权",
			"auth.startFailed": "无法启动 Google 授权。请检查网络或代理配置。",
			"auth.networkHint": "请检查网络或代理配置",
			"auth.activated": "账号已激活入池",
			"auth.failed": "授权失败",
			"auth.added": "成功添加并激活 Google 账号",
			"auth.codeFailed": "授权码验证失败",
			"auth.exchanging": "正在验证授权并激活账号，请稍候...",
			"auth.waiting": "等待浏览器中完成 Google 授权，成功后将自动激活。",
			"auth.openManual": "若浏览器未打开，请点击此处手动打开 Google 登录页",
			"auth.pasteHint": "未完成自动回调时，可粘贴授权码或回调 URL：",
			"auth.codePlaceholder": "授权码或 http://localhost:51121/oauth-callback?code=... 完整链接",
			"auth.activate": "手动激活",
			"auth.activating": "验证激活中...",
			"auth.code.browser_manual": "无法自动打开浏览器，请使用下方链接手动授权。",
			"auth.code.callback_failed": "授权回调失败。请重新开始授权。",
			"auth.code.no_active_flow": "当前没有进行中的授权流程。",
			"auth.code.invalid_code": "无法识别授权码。请粘贴授权码或完整回调 URL。",
			"auth.code.invalid_state": "授权链接不属于当前流程或已过期。请重新开始授权。",
			"auth.code.exchange_failed": "授权验证失败。请重新开始授权。",
			"auth.code.primary_activated": "主账号已登录。",
			"auth.code.account_activated": "账号已添加并激活。",
			"auth.code.missing_code": "请输入授权码。",
			"auth.code.identity_mismatch": "登录的 Google 账号与目标账号不一致，或已属于其他账号。",
			"auth.code.identity_unverified": "无法验证账号身份或获取长期凭据，请重试。",
			"auth.code.request_failed": "请求未完成。请重试。",
			"api.genericError": "操作未完成。请重试。",
			"duration.day": "天",
			"duration.hour": "小时",
			"duration.minute": "分钟",
			"duration.second": "秒",
			"permission.label": "权限模式：",
			"permission.plan": "plan（只读）",
			"permission.acceptEdits": "accept-edits（改代码）",
			"permission.skip": "skip（自动批准；AGY 内部保护仍生效）",
			"effort.label": "思考强度：",
			"effort.auto": "auto",
			"effort.low": "low",
			"effort.medium": "medium",
			"effort.high": "high",
			"effort.xhigh": "extra",
			"effort.max": "max",
			"pool.label": "号池调度：",
			"pool.sequential": "顺次耗尽",
			"pool.roundRobin": "轮询均衡",
			"models.label": "模型显示（已选 {selected} / {total}）：",
			"models.empty": "模型目录还没有可用模型，发一次对话或点“刷新额度”后再来管理",
			"models.deniedHint": "该模型在 hiddenModels 黑名单中（旧版本写入）。点击即可移出黑名单并在模型选择器中显示。",
			"models.hint": "点击勾选要显示的模型；一个都不勾表示全部显示。进行中的会话不受影响。",
			"header.refreshQuota": "刷新额度",
			"header.refreshing": "刷新中",
			"console.close": "关闭（Esc）",
			"header.badgeTitle": "Antigravity：{count} 个账号已就绪 · 点击打开控制台",
			"header.badgeLoading": "Antigravity · 点击打开控制台",
			"header.subagents": "{running}/{total} 子代理",
			"header.model": "模型",
			"header.quotaStale": "窗口已重置 · 数据偏旧",
			"header.familyNoAccount": "{family} 家族当前没有可用账号",
			"subagent.title": "子代理",
			"subagent.running": "运行中",
			"subagent.empty": "暂无子代理",
			"subagent.triggerTitle": "查看子代理",
			"account.type.agy": "Google Antigravity (CLI / OAuth)",
			"account.loginType": "登录方式：",
			"account.dragHandle": "拖拽调整优先级",
			"account.moveUp": "上移优先级",
			"account.moveDown": "下移优先级",
			"account.reordered": "账号优先级顺序已更新",
			"account.collapseAll": "全部折叠",
			"account.expandAll": "全部展开",
			"account.cardCollapse": "收起详情",
			"account.cardExpand": "展开详情",
			"account.draggingTarget": "放置至此成为优先级 #{num}",
			"account.dragBanner": "正在调整优先级：将【{alias}】移动至 #{num}",
			"account.dragHint": "拖拽卡片可实时调整调度优先级",
			"account.enable": "启用",
			"account.disable": "停用",
			"account.enableTitle": "启用此账号（加入自动切号与调度）",
			"account.disableTitle": "停用此账号（切号与调度时跳过）",
			"account.enabledToast": "已启用账号：{alias}",
			"account.disabledToast": "已停用账号：{alias}",
			"status.duplicate": "重复账号",
			"status.duplicateTitle": "同一个 Google 账号在池中重复出现（共享同一份配额与凭据）",
			"status.disabled": "已停用",
			"header.warmup": "一键预热",
			"header.warmingUp": "预热中",
			"account.warmup": "预热",
			"account.warmingUp": "预热中",
			"account.warmupTitle": "预热该账号（向 Google 发送极小探活请求，提前激活 7 天周配额计时器）",
			"warmup.success": "账号预热成功",
			"warmup.allSuccess": "一键预热任务已完成",
			"warmup.skipped": "当前账号或模型处于冷却中，无需预热",
			"warmup.started": "正在后台预热，可关闭窗口稍后查看",
			"warmup.alreadyRunning": "预热任务正在进行中，请稍候",
			"warmup.progress": "预热中 {completed}/{total}",
			"warmup.progressCurrent": "预热中 {completed}/{total} · {account}",
			"warmup.lastRun": "上次预热 {time} · {ok} 成功 · {skipped} 跳过 · {failed} 失败",
			"config.warmupWindows": "预热窗口",
			"config.warmupWindowsDesc": "参与预热的配额窗口：周窗口（默认）、5 小时窗口或两者；5h 触发更频繁、风控暴露更高",
			"config.warmupWindowWeekly": "周窗口",
			"config.warmupWindow5h": "5 小时",
			"config.warmupWindowBoth": "两者",
			"config.warmupModelsLabel": "预热模型",
			"config.warmupModelsDesc": "族内优先探哪条模型（逗号分隔）。留空 = 关闭预热。预热按模型族进行：每个有配额的族各探一条，与这里的条数无关",
			"config.warmupModelsPlaceholder": "如 gemini-4-hydrogen, claude-sonnet-5-5",
			"config.warmupMaxProbes": "单轮探针上限",
			"config.warmupMaxProbesDesc": "一次预热最多发多少条 CLI 探针（0 = 不限）；超出上限的账号本轮跳过、下次再来",
			"config.autoWarmup": "7天周配额自动预热",
			"config.autoWarmupDesc": "可激活时按族自动探活（周窗口 1 次/周，5h 约每 4h 1 次；账号间 30–120s 间隔）",
			"config.autoTranslate": "自动翻译",
			"config.autoTranslateDesc": "每个回合结束后，用 Gemini 把最后的回复翻成大白话，显示在该回复下方",
			"config.translateModel": "翻译模型",
			"config.translateModelDesc": "翻译调用使用哪个模型；默认自动从 Gemini Flash 里挑最新的一个",
			"config.translateModelAuto": "默认（自动）",
			"config.translateEffort": "思考强度",
			"config.translateEffortDesc": "翻译调用的思考档；默认 low（速度最快，且常驻热进程），medium/high 思考更久",
			"config.translateEffortAuto": "跟随默认",
			"config.image": "生图",
			"config.imageDesc": "agy 内置 generate_image；headless 用 dsh-agy-image，与主流程共用账号池，额度/地区失败自动换号",
			"config.imageModel": "生图模型",
			"config.imageModelDesc": "驱动 generate_image / image-generator 的模型；默认优先 Gemini 4 Hydrogen（免费号回退 Gemini 3.8 Flash）",
			"config.imageEffort": "生图思考档",
			"config.imageEffortDesc": "生图与看图自检的思考档；默认 medium（均衡画质规划、自检与速度），high/xhigh 耗时更长",
			"config.imageCopy": "复制命令",
			"config.imageCopied": "命令已复制",
			"config.imageCopyFailed": "复制失败，请手动选择命令",
			"config.showHeaderBadge": "会话状态徽标",
			"config.showHeaderBadgeDesc": "在会话头部工具栏显示 Antigravity 状态与账号徽标（窄屏/手机端会自动隐藏文字标签）",
			"config.showTranslateAction": "单条翻译按钮",
			"config.showTranslateActionDesc": "在助理消息下方操作栏显示「译成人话」按钮",
			"config.showOrchestration": "编排视图与编排模型",
			"config.showOrchestrationDesc": "显示会话头部「编排」按钮、右侧编排页签、编排模型设置与 Orchestrator 模型选项",
			"config.nativeSubagents": "AGY 原生子代理",
			"config.nativeSubagentsDesc": "允许 AGY 调用内置 subagent / browser_subagent 工具并显示子代理计数；关闭后将强制改由 DSH 调度",
			"config.translateDisplay": "译文显示方式",
			"config.translateDisplayDesc": "卡片展示在回复下方，替换直接用译文覆盖展示（可随时切回原文）",
			"config.translateDisplayCard": "卡片",
			"config.translateDisplayReplace": "替换原文",
			"config.poolWideCatalog": "号池全量模型并集",
			"config.poolWideCatalogDesc": "展示所有启用账号的模型并集，选中自动路由到对应账号",
			"config.on": "开启",
			"config.off": "关闭",
			"config.runtimeTitle": "运行方式",
			"config.runtimeDesc": "配置执行权限、终端沙箱、传输模式及默认思考强度；选定思考强度会作为模型下拉框的初始档位，仍可按模型单独覆盖。",
			"config.defaultEffort": "默认思考强度",
			"config.defaultEffortDesc": "auto = 各模型用自身默认档；选定后作为会话模型下拉框的初始档位，仍可按模型覆盖",
			"config.permissionMode": "执行权限模式",
			"config.permissionModeDesc": "控制 agy CLI 工具执行审批策略（auto 仅高危询问，skip 全自动免审）",
			"config.modeSkip": "跳过审批 (skip)",
			"config.modeAuto": "智能审查 (auto)",
			"config.modeAcceptEdits": "自动改文件",
			"config.modePlan": "仅规划 (plan)",
			"config.sandbox": "终端沙箱 (--sandbox)",
			"config.sandboxDesc": "开启 OS 级终端沙箱，隔离 ~/.ssh、凭据等敏感目录",
			"config.transport": "执行传输通道",
			"config.transportDesc": "cli = 单轮短进程 (-p)；acp = 常驻 JSON-RPC 服务（失败自动回退 CLI）",
			"config.transportCli": "CLI (-p)",
			"config.transportAcp": "ACP 常驻（默认）",
			"config.acpStats": "{procs} 进程 · {sessions} 会话",
			"config.acpStatsDraining": "· {draining} 回收中",
			"config.acpStatsStray": "· {stray} 残留",
			"config.acpStatsHint": "进程 = 常驻 ACP 进程实测数（含回收中与残留）",
			"config.imageTool": "对话内生图工具 (agy_image)",
			"config.imageToolDesc": "注册 agy_image 工具，让任意 DSH 模型都能直接调用 Antigravity 生图/改图",
			"config.syncCustomizations": "多账号定制同步",
			"config.syncCustomizationsDesc": "自动将主账号的 Plugins、MCP、Skills、Rules 与 Agents 镜像同步到隔离账号池",
			"config.backgroundWakeup": "跨回合后台自动唤醒",
			"config.backgroundWakeupDesc": "默认关闭。开启后，当定时任务到期、后台命令/子代理完成或 ACP 常驻推送更新时自动唤醒空闲的 DSH 会话",
			"config.mcpBridge": "反向 MCP 桥（实验性）",
			"config.mcpBridgeScope": "桥接工具范围",
			"config.mcpBridgeScopeDesc": "仅宿主工具会过滤基础文件和终端操作，并保留 PTC 模式的 run_code。",
			"config.mcpScopeAll": "全部工具",
			"config.mcpScopeHostOnly": "仅宿主工具",
			"config.mcpBridgeDesc": "默认关闭。开启后 agy 可以调用本插件的 DSH 工具（read/write/edit/skill 等），而不只是它自己的原生工具。实验性功能，下个会话生效。",
			"config.agent": "默认自定义 Agent (--agent)",
			"config.agentDesc": "指定 Markdown 自定义 Agent 名称，留空使用 agy 默认行为",
			"config.agentPlaceholder": "输入 agent 名称（留空默认）",
			"config.save": "保存",
			"config.clear": "清除",
			"eco.heading": "Antigravity 定制生态",
			"eco.desc": "主账号及工作区 Plugins · MCP · Agents · Skills · Rules（支持一键同步至隔离号池）",
			"eco.expand": "展开列表",
			"eco.collapse": "收起",
			"eco.syncNow": "同步至号池",
			"eco.syncing": "同步中…",
			"eco.synced": "已同步 {accounts} 个隔离账号（更新 {copied} / 清理 {removed}）",
			"eco.syncFailed": "生态同步失败",
			"eco.plugins": "插件 ({count})",
			"eco.mcp": "MCP 服务 ({count})",
			"eco.agents": "自定义 Agent ({count})",
			"eco.skills": "Skills ({count})",
			"eco.rules": "Rules ({count})",
			"eco.empty": "未发现已安装的自定义扩展或 MCP 服务",
			"eco.useAgent": "设为默认",
			"eco.activeAgent": "当前使用",
			"eco.pluginToggled": "插件 {id} 已更新",
			"eco.toggleFailed": "插件状态切换失败",
			"tsl.badge": "Gemini 译文",
			"tsl.plain": "人话版",
			"tsl.translate": "译成人话",
			"tsl.actionTip": "用 Gemini 把这条回复译成人话",
			"tsl.translating": "翻译中…",
			"tsl.done": "已生成译文",
			"tsl.pending": "Gemini 正在翻译…",
			"tsl.copy": "复制",
			"tsl.copied": "已复制",
			"tsl.original": "原文",
			"tsl.showOriginal": "查看原文",
			"tsl.hideOriginal": "收起原文",
			"tsl.showTranslation": "显示译文",
			"tsl.failed": "翻译失败",
			"tsl.retry": "重试",
			"tsl.empty": "没有可翻译的内容",
			"acp.reportBadge": "agy 后台汇报",
			"acp.reportHint": "agy 主动推送 · 未额外消耗回合",
			"acp.drainBadge": "agy 后台任务已中止",
			"acp.resetBadge": "agy 会话已重建",
			"acp.resetText": "原常驻会话已重置（agy 侧已找不到该会话），已自动携历史上下文重建新会话。",
			"acp.drainText": "因账号切换，旧账号上仍在运行的后台任务已被中止。",
			"acp.noticeHint": "agy 通道提示",
			"tsl.collapse": "收起",
			"tsl.expand": "展开",
			"config.orchestratorPlanner": "编排器 · 上级（Planner）",
			"config.orchestratorPlannerDesc": "为 Orchestrator 角色单独指定上级规划模型与思考档位（生效时自动走 CLI --settings）。",
			"config.orchestratorExecutor": "编排器 · 下级（Executor）",
			"config.orchestratorExecutorDesc": "为 Orchestrator 角色单独指定下级执行模型与思考档位（生效时自动走 CLI --settings）。",
			"config.orchestratorModelAuto": "自动（跟随 agy 默认）",
			"config.orchestratorPlannerModel": "编排器上级模型",
			"config.orchestratorPlannerEffort": "编排器上级思考档位",
			"config.orchestratorExecutorModel": "编排器下级模型",
			"config.orchestratorExecutorEffort": "编排器下级思考档位",
			"tab.accounts": "账号与配额",
			"tab.models": "模型与编排",
			"tab.features": "功能与界面",
			"tab.runtime": "运行与生态",
			"section.poolSchedule": "调度与预热",
			"section.warmupSettings": "预热参数",
			"section.modelCatalog": "模型目录与可见性",
			"section.thinkingOrchestrator": "思考强度与编排器",
			"section.translation": "人话翻译",
			"section.imageGen": "AI 生图",
			"section.btw": "/atw 旁路提问",
			"section.uiDisplay": "界面显示",
			"section.execution": "执行与安全",
			"section.ecosystem": "定制生态与多账号同步",
			"config.btw": "旁路提问模型",
			"config.btwDesc": "执行 /atw 只读旁路提问时使用的 Antigravity 模型与思考档位",
			"config.btwEnabled": "启用 /atw 旁路问答",
			"config.btwEnabledDesc": "默认开启；关闭后移除 /atw 入口，需重启生效。",
			"config.slashCommandsEnabled": "启用 /a* 快捷斜杠命令",
			"config.slashCommandsEnabledDesc": "默认开启；关闭后隐藏 /a* 菜单项（/agy 仍可用），需重启生效。",
			"config.tslEnabled": "启用 /tsl 命令",
			"config.tslEnabledDesc": "默认开启；关闭后隐藏 /tsl 菜单项，自动翻译照常工作，需重启生效。",
			"config.btwModel": "/atw 模型",
			"config.btwModelDesc": "选择 /atw 使用的模型；默认自动按默认模型 → Gemini 4 Hydrogen → Gemini Flash 回退",
			"config.btwEffort": "/atw 思考档",
			"config.btwEffortDesc": "/atw 旁路提问的思考强度；默认 medium（兼顾速度与理解深度）",
			"btw.badge": "/atw 旁路提问",
			"btw.thinking": "正在思考…",
			"btw.streaming": "正在输出…",
			"btw.aborted": "已停止",
			"btw.failed": "旁路提问失败",
			"btw.toolsRunning": "正在调用工具 ({count})",
			"btw.toolsCalled": "已调用 {count} 个只读工具",
			"btw.emptyHint": "在下方输入问题，随时向 Antigravity 旁路提问（不打断主回合，也不写入主对话历史）。",
			"btw.followUpPlaceholder": "继续在当前旁路会话追问…",
			"btw.newPlaceholder": "发起新的旁路问题…",
			"btw.send": "发送",
			"btw.newThread": "新会话",
			"btw.newThreadActive": "开启新旁路会话",
			"btw.newThreadTitle": "新旁路会话",
			"btw.backToThreads": "返回会话",
			"btw.stop": "停止",
			"btw.dismiss": "关闭 (Esc)",
			"btw.prev": "上一个会话",
			"btw.next": "下一个会话",
			"btw.escCancel": "Esc 停止",
			"btw.escDismiss": "Esc 关闭",
			"btw.copy": "复制",
			"btw.copied": "已复制",
			"btw.collapse": "收起",
			"btw.expand": "展开",
			"section.slashCommands": "快捷斜杠命令 (/a*)",
			"slash.directTitle": "直入当前会话",
			"slash.directDesc": "在输入框键入即直接发起主对话回合（无确认弹窗，支持附带图片）；/aplan 强制单轮只读，/agoal 自动立项并开跑。",
			"slash.directList": "/aplan · /agoal · /agrill · /aboost · /aswarm · /ateamwork · /aschedule · /abrowser · /acmd",
			"slash.metaTitle": "旁路与会话管理",
			"slash.metaDesc": "不污染主对话历史的只读旁路问答、译文卡片、上下文压缩、分支回溯与 Skill 提炼。",
			"slash.metaList": "/atw · /tsl · /acompact · /afork · /alearn",
			"config.builtInMediaPreviewOnly": "仅使用内置媒体预览",
			"config.builtInMediaPreviewOnlyDesc": "开启后隐藏“系统打开 / 定位文件”，所有媒体仅在 DSH 侧栏/全屏预览；远程访问自动强制开启。",
			"lightbox.sidebarChip": "侧栏预览",
			"lightbox.sidebarTitle": "在 DSH 右侧栏中预览",
			"lightbox.downloadChip": "下载",
			"lightbox.downloadTitle": "下载原始文件到当前设备",
			"lightbox.retryChip": "重试",
			"lightbox.transcoding": "正在转码以兼容浏览器播放…",
			"lightbox.errAuth": "访问未授权 (HTTP 401)：请刷新页面重新登录 DSH。",
			"lightbox.errForbidden": "拒绝访问 (HTTP 403)：文件不在允许的工作区目录或跨域受限。",
			"lightbox.errNotFound": "找不到文件 (HTTP 404)：文件可能尚未生成完成或已被移动。",
			"lightbox.errServer": "服务端读取或转码失败 (HTTP {status})。",
			"lightbox.errCodec": "浏览器无法直接解码该视频编码，可尝试下载原始文件查看。",
			"audio.downloadBtn": "下载",
			"audio.sidebarBtn": "侧栏",
			"file.remoteOpenBlocked": "当前为远程/内置预览模式，已禁用宿主机外部应用打开",
			"sidebarMedia.videoTitle": "视频预览",
			"sidebarMedia.audioTitle": "音频预览",
			"sidebarMedia.imageTitle": "扩展图像预览",
			"sidebarMedia.fullscreen": "全屏",
			"sidebarMedia.download": "下载",
			"sidebarMedia.copyPath": "复制路径",
			"sidebarMedia.openInApp": "外部打开",
			"sidebarMedia.transcoding": "正在自动转码为浏览器兼容 MP4…",
			"sidebarMedia.retry": "重新加载",
			"account.priorityTitle": "优先级 #{num}",
			"config.mcpSchemaDoctor": "MCP Schema 自动修复",
			"config.mcpSchemaDoctorDesc": "默认开启。启动前自动校验并归一化 MCP 工具 schema，避免 agy 因不支持的 JSON Schema 关键字报错。",
			"config.addDirs": "附加工作区目录 (--add-dir)",
			"config.addDirsDesc": "为所有 CLI / ACP 会话额外挂载的读写目录（用逗号或换行分隔；留空则仅使用当前工作区）。",
			"config.addDirsPlaceholder": "例如 D:/docs, D:/shared-libs",
			"account.warmupQueued": "排队中",
			"account.warmupQueuedTitle": "正在队列中等待执行预热",
			"warmup.cardFailed": "最近预热失败（可点击「预热」重试）",
			"warmup.cardFailedWithError": "最近预热失败: {error}",
			"authMode.googlePool": "Google 号池",
			"authMode.geminiKey": "Gemini API Key",
			"geminiKey.heading": "Gemini API Key 独立鉴权",
			"geminiKey.desc": "绕过 Google 号池，以独立 home 目录直连 Gemini Developer API。密钥仅本地 0600 保存。",
			"geminiKey.configured": "已配置 ({masked})",
			"geminiKey.unconfigured": "未配置",
			"geminiKey.keyLabel": "API Key",
			"geminiKey.keyPlaceholder": "输入或替换 Gemini API Key（AIza...）",
			"geminiKey.baseUrlLabel": "自定义 Base URL（可选）",
			"geminiKey.baseUrlPlaceholder": "默认官方地址；可填写中转/代理地址",
			"geminiKey.clearBtn": "清除密钥",
			"geminiKey.saved": "已保存 Gemini API Key",
			"geminiKey.cleared": "已清除 Gemini API Key",
			"account.moreActions": "更多操作",
			"account.creditsOverride": "AI Credits 开关",
			"account.creditsCheck": "查询 AI Credits 余额",
			"account.creditsInherit": "跟随全局",
			"account.creditsBadgeOn": "AI Credits",
			"account.creditsBadgeBalance": "Credits {count}",
			"account.creditsSaved": "已更新该账号的 AI Credits 设置",
			"account.creditsBalanceToast": "AI Credits 余额: {count}",
			"account.creditsCheckUnavailable": "未能读取 AI Credits 余额（需登录且 agy ≥ 1.5.22）",
			"account.resetCardDefault": "重置次数卡",
			"account.resetClaim": "领用重置次数",
			"account.resetClaimTitle": "消耗 1 次重置卡立即恢复当前受限模型的配额",
			"account.resetClaimed": "已消耗重置次数，配额已刷新",
			"account.resetIneligible": "暂无可重置的模型或请求未就绪",
			"config.useG1Credits": "默认启用 AI Credits",
			"config.useG1CreditsDesc": "允许调用消耗 Google One AI Credits（可在单账号「更多」中单独覆盖，仅传给开启项）。",
			"config.warmupAdvanced": "展开窗口 / 配额 / 延迟高级规则",
			"warmup.emptyModelsWarn": "已开启自动预热但尚未勾选任何预热模型，当前不会触发实际探活。",
			"config.autoCompact": "上下文自动压缩阈值",
			"config.autoCompactDesc": "透传 AGY_CLI_AUTO_COMPACT_OVERRIDE（支持百分比 50% 或 token 数值；留空不覆盖）。",
			"config.autoCompactPlaceholder": "留空默认（如 50% 或 120000）",
			"image.cliToggle": "查看 agy 生图 CLI 调用示例",
			"slash.docsToggle": "查看可用快捷命令说明",
			"convs.heading": "对话历史本地存储",
			"convs.scan": "检查占用",
			"convs.scanning": "扫描中...",
			"convs.previewClean": "清理残留",
			"convs.confirmClean": "确认清理 {count} 条残留",
			"convs.compact": "压缩索引",
			"convs.empty": "点击「检查占用」扫描 ~/.gemini 对话体积与可清理残留",
			"convs.summary": "共 {count} 条对话，占 {size}",
			"convs.cleaned": "清理完成",
			"convs.compacted": "索引压缩完成",
			"convs.error": "检查失败，请确认 CLI 环境可用",
			"orch.btn": "编排",
			"authMode.poolFallback": "OAuth + Key 混合池",
			"authMode.poolFallbackDesc": "支持 Google OAuth 账号与 Gemini API Key 平行编入同一混合池；在「手动顺次」下按卡片混排顺序从上往下切换，在「快过期优先」下先消耗 OAuth 免费额度再瀑布流兜底。",
			"config.authMode": "路由策略",
			"config.authModeDesc": "决定哪些类型的凭证卡片参与请求路由；上方列表始终展示全部 OAuth 与 API Key 卡片，查看或编辑不会改动此策略。",
			"authMode.needKeyFirst": "请先添加至少 1 个 Gemini API Key，再切换为仅 API Key 策略",
			"authMode.poolFallbackNoKeyHint": "当前尚未添加 Gemini API Key，混合池目前仅使用 OAuth 号池；可随时添加 API Key 参与顺次调度。",
			"config.poolSelectionPolicy": "凭证调度顺序",
			"config.poolSelectionPolicyDesc": "快过期优先：优先使用重置窗口最近的 OAuth 免费配额；手动顺次：严格按上方 OAuth 与 API Key 卡片的混排顺序从上往下切换（非 Gemini 模型自动跳过 Key）。",
			"config.policyExpiryFirst": "快过期优先",
			"config.policyManualOrder": "手动顺次",
			"config.poolFallbackOrder": "瀑布流兜底优先级",
			"config.poolFallbackOrderDesc": "L1 免费额度全部耗尽时的 L2/L3 降级顺序；非 Gemini 模型在 L3 不会静默降级，将跳过 Key 层。",
			"config.fallbackCreditsFirst": "Credits 优先 → Key",
			"config.fallbackKeyFirst": "Key 优先 → Credits",
			"geminiKey.fallbackHeading": "L3 Gemini API Key 备用池",
			"geminiKey.fallbackDesc": "仅在 Google 号池免费额度与优先兜底层不可用时接管（仅支持 Gemini 系列模型；Claude / Argon / Orchestrator 不会静默降级）。密钥仅本地 0600 保存。",
			"geminiKey.addBtn": "添加密钥",
			"geminiKey.editBtn": "编辑",
			"geminiKey.aliasLabel": "密钥备注名",
			"geminiKey.aliasPlaceholder": "如：备用 Key 1",
			"geminiKey.proxyLabel": "专属代理 URL（可选）",
			"geminiKey.proxyPlaceholder": "留空跟随全局代理；支持 http(s)/socks5",
			"geminiKey.emptyList": "暂未配置任何 Gemini API Key，可在下方添加多个密钥轮换备用。",
			"geminiKey.activeBadge": "当前优先",
			"geminiKey.setActive": "设为优先",
			"geminiKey.clearCooldown": "解除冷却",
			"geminiKey.statusReady": "可用",
			"geminiKey.statusCooling": "冷却中",
			"geminiKey.statusInvalid": "密钥失效",
			"geminiKey.statusDisabled": "已禁用",
			"geminiKey.keyAdded": "已添加 Gemini API Key",
			"geminiKey.keyUpdated": "已更新 Gemini API Key",
			"geminiKey.keyRemoved": "已移除 Gemini API Key",
			"geminiKey.cooldownCleared": "已清除 Gemini API Key 冷却状态",
			"geminiKey.defaultBaseUrl": "全局默认 Base URL",
			"credential.typeApiKey": "API Key",
			"credential.inactiveInStrategy": "未参与当前策略",
			"geminiKey.cardScopeHint": "仅支持 Gemini 系列模型（Claude / GPT / Orchestrator 自动跳过）",
			"geminiKey.replaceKeyPlaceholder": "留空保持原密钥不变；填写新值将替换密钥",
			"account.creditsCooling": "Credits 冷却",
			"status.tierCredits": "Credits",
			"status.tierKeyFallback": "Key 兜底"
		};
		//#endregion
		//#region src/client/locales/en.ts
		const en = {
			"section.label": "Antigravity",
			"console.title": "Antigravity Management Console",
			"code.title": "Code",
			"code.inspect": "Inspect",
			"tv.command": "Command",
			"tv.write": "Write",
			"tv.edit": "Edit",
			"tv.read": "Read",
			"tv.search": "Search",
			"tv.webSearch": "Web Search",
			"tv.list": "List",
			"tv.delete": "Delete",
			"tv.tool": "Tool",
			"tv.checklist": "Checklist",
			"tv.focus": "Focus",
			"tv.checklistProgress": "{done}/{total} steps",
			"tv.checklistInProgress": "{count} in progress",
			"tv.checklistSkipped": "{count} skipped",
			"tv.checklistFailed": "{count} failed",
			"tv.noOutput": "(no output)",
			"tv.noMatches": "(no matches)",
			"tv.noChanges": "(no textual changes)",
			"tv.emptyDir": "(empty directory)",
			"tv.noDetail": "(no detail)",
			"tv.mirrorReloadSkipped": "Step already executed in agy (result replay skipped during bridge reload — not a tool error).",
			"tv.hint.expandInspect": "Click to expand · right-click to inspect",
			"tv.hint.collapseInspect": "Click to collapse · right-click to inspect",
			"tv.hint.expand": "Click to expand",
			"tv.hint.collapse": "Click to collapse",
			"tv.diffMore": "… {count} more lines not rendered",
			"code.copy": "Copy",
			"code.copied": "Copied",
			"status.ready": "Ready",
			"status.needsAuth": "Authentication required",
			"status.loading": "Loading Antigravity status...",
			"status.authRequired": "Sign in again required",
			"status.cooldown": "Cooling down",
			"status.tosBanned": "Suspended (ToS)",
			"status.validationRequired": "Verification required",
			"status.authReview": "Verifying sign-in",
			"status.authReviewHint": "the plugin is re-checking this account in the background — it usually recovers within minutes and needs no sign-in",
			"account.setActive": "Set active",
			"account.settingActive": "Switching...",
			"account.activeSet": "Active account switched",
			"account.activeSetFailed": "Account not currently eligible for this family (cooling down or auth required)",
			"account.reauth": "Sign in again",
			"account.reauthing": "Signing in...",
			"account.reauthTitle": "Re-authenticate this account in place (keeps alias, proxy and priority)",
			"status.proxy": "Proxy",
			"status.inUse": "In use",
			"account.predictedInUse": "predicted",
			"account.add": "Add Google account",
			"account.addCredential": "Add account / key",
			"account.aliasDefault": "Backup Google account {number}",
			"account.defaultAlias": "Primary account (system sign-in)",
			"account.rename": "Rename",
			"account.renameTitle": "Edit this account label",
			"account.renameEmpty": "Account label must not be empty",
			"account.renamed": "Account label updated",
			"account.renamePlaceholder": "Account label",
			"decision.quickFill": "💬 Click an option to fill it in:",
			"decision.insertTooltip": "Insert: {text}",
			"decision.insertPayload": "I choose {choice}",
			"image.zoomHint": "{alt} (click to view full screen)",
			"image.previewTitle": "Preview ({name})",
			"image.previewChip": "Preview",
			"image.playTitle": "Play video ({name})",
			"image.playChip": "Play",
			"image.lightboxHint": "Click to open lightbox",
			"audio.toggleTitle": "Play/toggle audio player ({name})",
			"audio.listenChip": "Listen",
			"audio.openBtn": "Open",
			"embed.collapse": "Collapse",
			"embed.expand": "Expand",
			"embed.source": "Source",
			"file.openedInSidebar": "Opened in the sidebar: {name}",
			"file.openedInSystem": "Opened in the system app: {name}",
			"file.openFailed": "Could not open: {error}",
			"file.notFound": "file not found",
			"lightbox.zoomIn": "Zoom in",
			"lightbox.zoomOut": "Zoom out",
			"lightbox.reset": "Actual size (1:1)",
			"lightbox.openWithApp": "Open with the default app",
			"lightbox.reveal": "Reveal in the file manager",
			"lightbox.copyPath": "Copy the full file path",
			"lightbox.copyImage": "Copy image to clipboard (Ctrl/Cmd+C)",
			"lightbox.close": "Close (ESC)",
			"lightbox.unavailableTitle": "Preview unavailable",
			"lightbox.unavailableHint": "The file may still be generating, may have moved, or needs an external app.",
			"lightbox.revealAction": "Reveal in the file manager",
			"lightbox.revealed": "Revealed in the file manager",
			"lightbox.revealFailed": "Could not locate the file",
			"lightbox.revealFailedDetail": "Could not reveal: {error}",
			"lightbox.openedInApp": "Opened in the system app",
			"lightbox.openFailed": "Could not open: {error}",
			"lightbox.unknownError": "unknown error",
			"lightbox.pathCopied": "File path copied to the clipboard",
			"lightbox.imageCopied": "Image copied to the clipboard",
			"lightbox.copyImageFailed": "Could not copy image: {error}",
			"lightbox.hintClose": "ESC to exit · click the backdrop to close",
			"lightbox.hintZoom": "ESC to exit · scroll to zoom · drag to pan · Ctrl/Cmd+C to copy",
			"lightbox.loading": "Loading media…",
			"lightbox.zoomInChip": "Zoom in",
			"lightbox.zoomOutChip": "Zoom out",
			"lightbox.openChip": "Open",
			"lightbox.revealChip": "Reveal",
			"lightbox.copyImageChip": "Copy image",
			"lightbox.copyChip": "Copy path",
			"lightbox.copiedChip": "✓ Copied",
			"lightbox.closeChip": "Close",
			"mermaid.viewSource": "View source",
			"mermaid.viewDiagram": "View diagram",
			"mermaid.toggle": "Switch between the diagram and its source",
			"mermaid.parseFailed": "⚠️ This Mermaid diagram could not be rendered; the source is kept below.",
			"compaction.contextCompacted": "Context compacted",
			"question.insert": "💬 Insert into the chat",
			"question.inserted": "✓ Inserted into the chat",
			"question.recorded": "Recorded: {value}",
			"account.proxyPlaceholder": "Dedicated proxy URL (e.g. http://127.0.0.1:7890; leave blank to inherit global)",
			"account.aliasPlaceholder": "Account alias (for example: Backup account 2)",
			"account.removeTitle": "Remove this account",
			"aria.aliasInput": "Account alias",
			"aria.proxyInput": "Dedicated proxy URL",
			"aria.authCodeInput": "Authorization code or callback URL",
			"aria.closeToast": "Dismiss notification",
			"account.details": "Details",
			"account.collapse": "Collapse",
			"account.expandOthers": "Expand Claude & GPT-OSS quotas",
			"account.collapseOthers": "Collapse Claude & GPT-OSS quotas",
			"account.otherModels": "Claude / GPT quotas",
			"account.expandModels": "Expand model details",
			"account.collapseModels": "Collapse model details",
			"account.sync": "Sync",
			"account.syncing": "Syncing...",
			"account.syncTitle": "Refresh this account (sync email, quota, and models after switching accounts)",
			"account.models": "Per-model details:",
			"account.clearCooldown": "Clear cooldown",
			"account.clearCooldownDone": "Cooldown cleared",
			"account.collapsedCoolingHint": " ({families} cooling down)",
			"account.poolHeading": "Account Pool ({count})",
			"account.removed": "Account removed: {alias}",
			"plan.ultra": "Ultra",
			"plan.pro": "Pro",
			"plan.free": "Free",
			"plan.enterprise": "Enterprise",
			"quota.modelPaused": "Model paused",
			"quota.fiveHour": "5-hour quota",
			"quota.weekly": "Weekly quota",
			"quota.refreshed": "Quota refreshed",
			"quota.refreshStarted": "Syncing quota — figures update shortly",
			"quota.windowReset": "Reset · available",
			"quota.windowResetStale": "window already reset · data from {time}",
			"quota.unactivated": "Unactivated",
			"quota.unactivatedTitle": "Unactivated · warmup to start",
			"quota.refreshInProgress": "A refresh is already running for this account",
			"quota.unavailableTitle": "Quota refresh failed",
			"quota.unavailable.no_license": "this account has no valid license (HTTP 403)",
			"quota.unavailable.no_summary_access": "free-tier account · weekly quota only (the summary endpoint is refused)",
			"quota.unavailable.no_summary_access_paid": "the summary endpoint refused this account (403 PERMISSION_DENIED) · 5h/weekly summary not updated",
			"quota.unavailable.validation_required": "Google requires web account verification (VALIDATION_REQUIRED)",
			"quota.unavailable.tos_violation": "account disabled by Google (TOS_VIOLATION)",
			"quota.verifyNow": "Verify now",
			"quota.unavailable.auth": "the login credential is no longer valid (401)",
			"quota.unavailable.unreachable": "the quota endpoints are unreachable",
			"quota.unavailable.partial": "only per-model data arrived; 5-hour/weekly figures are stale",
			"quota.unavailableSince": " · figures last updated {time}",
			"quota.paceSurplus": "Surplus pace (+{pct}%)",
			"quota.paceFast": "Burning fast (-{pct}%)",
			"quota.paceOnTrack": "On pace",
			"quota.timeMarkerTitle": "Remaining time baseline",
			"proxy.button": "Proxy",
			"proxy.placeholder": "Dedicated proxy URL (e.g. http://127.0.0.1:7890; leave blank to use the global proxy)",
			"proxy.save": "Save",
			"proxy.saved": "Proxy saved",
			"cancel": "Cancel",
			"auth.openBrowser": "Open browser to sign in",
			"auth.openingBrowser": "Opening browser...",
			"auth.importToken": "Import Token",
			"auth.importingToken": "Verifying and importing token...",
			"auth.tokenPlaceholder": "Paste refresh_token or OAuth token JSON...",
			"auth.importSuccess": "Token imported successfully",
			"auth.importFailed": "Token import failed",
			"auth.browserTab": "Browser Login",
			"auth.tokenTab": "Import Token",
			"auth.apiKeyTab": "Gemini API Key",
			"auth.browserOpened": "The Google authorization page opened in your browser and will sync automatically after authorization",
			"auth.browserManual": "The browser could not be opened automatically; use the link below to authorize manually",
			"auth.startFailed": "Could not start Google authorization. Check your network or proxy configuration.",
			"auth.networkHint": "Check your network or proxy configuration",
			"auth.activated": "Account activated in the pool",
			"auth.failed": "Authorization failed",
			"auth.added": "Google account added and activated",
			"auth.codeFailed": "Authorization code validation failed",
			"auth.exchanging": "Verifying authorization and activating the account; please wait...",
			"auth.waiting": "Complete Google authorization in the browser. The account will activate automatically.",
			"auth.openManual": "If the browser did not open, click here to open the Google sign-in page manually",
			"auth.pasteHint": "If the automatic callback did not complete, paste the authorization code or callback URL:",
			"auth.codePlaceholder": "Authorization code or full http://localhost:51121/oauth-callback?code=... URL",
			"auth.activate": "Activate manually",
			"auth.activating": "Verifying and activating...",
			"auth.code.browser_manual": "The browser could not be opened automatically; use the link below to authorize manually.",
			"auth.code.callback_failed": "The authorization callback failed. Start authorization again.",
			"auth.code.no_active_flow": "There is no active authorization flow.",
			"auth.code.invalid_code": "The authorization code was not recognized. Paste the code or full callback URL.",
			"auth.code.invalid_state": "The authorization link does not belong to this flow or has expired. Start authorization again.",
			"auth.code.exchange_failed": "Authorization verification failed. Start authorization again.",
			"auth.code.primary_activated": "Primary account signed in.",
			"auth.code.account_activated": "Account added and activated.",
			"auth.code.missing_code": "Enter an authorization code.",
			"auth.code.identity_mismatch": "The Google account does not match the target or belongs to another account.",
			"auth.code.identity_unverified": "Could not verify the identity or obtain a refresh token. Try again.",
			"auth.code.request_failed": "The request did not complete. Try again.",
			"api.genericError": "The operation did not complete. Try again.",
			"duration.day": "d",
			"duration.hour": "h",
			"duration.minute": "m",
			"duration.second": "s",
			"permission.label": "Permission mode:",
			"permission.plan": "plan (read-only)",
			"permission.acceptEdits": "accept-edits (edit code)",
			"permission.skip": "skip (auto-approve; AGY internal protections remain)",
			"effort.label": "Thinking effort:",
			"effort.auto": "auto",
			"effort.low": "low",
			"effort.medium": "medium",
			"effort.high": "high",
			"effort.xhigh": "extra",
			"effort.max": "max",
			"pool.label": "Account-pool scheduling:",
			"pool.sequential": "Use sequentially",
			"pool.roundRobin": "Round-robin",
			"models.label": "Model visibility ({selected} of {total} selected):",
			"models.empty": "No models in the catalog yet — send a message or click \"Refresh quota\", then come back to manage them",
			"models.deniedHint": "This model is on the hiddenModels deny-list (set by an older version). Click to remove it from the list and show it in the picker.",
			"models.hint": "Click to tick the models to show; ticking none shows them all. Ongoing sessions are unaffected.",
			"header.refreshQuota": "Refresh quota",
			"header.refreshing": "Refreshing...",
			"console.close": "Close (Esc)",
			"header.badgeTitle": "Antigravity: {count} accounts ready · click to open the console",
			"header.badgeLoading": "Antigravity · click to open the console",
			"header.subagents": "{running}/{total} subagents",
			"header.model": "model",
			"header.quotaStale": "window reset · data is old",
			"header.familyNoAccount": "no account can serve the {family} family right now",
			"subagent.title": "Subagents",
			"subagent.running": "Running",
			"subagent.empty": "No subagents",
			"subagent.triggerTitle": "View subagents",
			"account.type.agy": "Google Antigravity (CLI / OAuth)",
			"account.loginType": "Login Method:",
			"account.dragHandle": "Drag to reorder priority",
			"account.moveUp": "Move up priority",
			"account.moveDown": "Move down priority",
			"account.reordered": "Account priorities reordered successfully",
			"account.collapseAll": "Collapse all",
			"account.expandAll": "Expand all",
			"account.cardCollapse": "Collapse",
			"account.cardExpand": "Expand details",
			"account.draggingTarget": "Drop here to set priority #{num}",
			"account.dragBanner": "Reordering: moving [{alias}] to priority #{num}",
			"account.dragHint": "Drag cards to reorder scheduling priority in real time",
			"account.enable": "Enable",
			"account.disable": "Disable",
			"account.enableTitle": "Enable this account (include in rotation)",
			"account.disableTitle": "Disable this account (skip in rotation)",
			"account.enabledToast": "Account enabled: {alias}",
			"account.disabledToast": "Account disabled: {alias}",
			"status.duplicate": "Duplicate",
			"status.duplicateTitle": "The same Google account appears twice in the pool (one quota, one credential)",
			"status.disabled": "Disabled",
			"header.warmup": "Auto Warmup",
			"header.warmingUp": "Warming up...",
			"account.warmup": "Warmup",
			"account.warmingUp": "Warming up...",
			"account.warmupTitle": "Warm up this account (trigger 7-day weekly reset timer)",
			"warmup.success": "Account warmed up successfully",
			"warmup.allSuccess": "Warmup completed for all accounts",
			"warmup.skipped": "Account or model is in cooldown, no warmup needed",
			"warmup.started": "Warmup running in background; you can close this window",
			"warmup.alreadyRunning": "Warmup is already running",
			"warmup.progress": "Warming up {completed}/{total}",
			"warmup.progressCurrent": "Warming up {completed}/{total} · {account}",
			"warmup.lastRun": "Last warmup {time} · {ok} ok · {skipped} skipped · {failed} failed",
			"config.warmupWindows": "Warmup windows",
			"config.warmupWindowsDesc": "Which quota windows warmup may activate: weekly (default), 5-hour, or both. The 5h window fires far more often and carries more risk-control exposure",
			"config.warmupWindowWeekly": "Weekly",
			"config.warmupWindow5h": "5-hour",
			"config.warmupWindowBoth": "Both",
			"config.warmupModelsLabel": "Warmup models",
			"config.warmupModelsDesc": "Preferred model per family (comma separated). Empty disables warmup. Probing is per family: every family with a quota window is probed once, regardless of how many models are listed here",
			"config.warmupModelsPlaceholder": "e.g. gemini-4-hydrogen, claude-sonnet-5-5",
			"config.warmupMaxProbes": "Probes per run",
			"config.warmupMaxProbesDesc": "Hard cap on CLI probes per warmup run (0 = unlimited); accounts past the cap are skipped this round and picked up next time",
			"config.autoWarmup": "7-Day Quota Auto-Warmup",
			"config.autoWarmupDesc": "Probe once when a quota window becomes activatable (per family: at most 1/week for the weekly window, ~every 4h in 5h mode; accounts are paced 30–120s apart)",
			"config.autoTranslate": "Auto translate",
			"config.autoTranslateDesc": "After each turn, Gemini rewrites the final answer in plain language and shows it under that reply",
			"config.translateModel": "Translation model",
			"config.translateModelDesc": "Model used for the translation call; the default picks the newest Gemini Flash automatically",
			"config.translateModelAuto": "Default (auto)",
			"config.translateEffort": "Thinking effort",
			"config.translateEffortDesc": "Effort for the translation call; default low (fastest, warm worker reuse) — medium/high think longer",
			"config.translateEffortAuto": "Follow default",
			"config.image": "Image generation",
			"config.imageDesc": "Built-in agy generate_image; headless via dsh-agy-image, sharing the main account pool and rotating on quota/region failures",
			"config.imageModel": "Image model",
			"config.imageModelDesc": "Model that drives generate_image / image-generator; auto prefers Gemini 4 Hydrogen (falls back to Gemini 3.8 Flash)",
			"config.imageEffort": "Image effort",
			"config.imageEffortDesc": "Thinking effort for prompt planning and visual self-review; default medium (balanced), high/xhigh take longer",
			"config.imageCopy": "Copy command",
			"config.imageCopied": "Command copied",
			"config.imageCopyFailed": "Copy failed — select the command manually",
			"config.showHeaderBadge": "Header status badge",
			"config.showHeaderBadgeDesc": "Show the Antigravity status badge in the conversation header toolbar (text hidden on small screens)",
			"config.showTranslateAction": "Translate button",
			"config.showTranslateActionDesc": "Show the \"Translate to plain text\" button under assistant messages",
			"config.showOrchestration": "Orchestration UI & models",
			"config.showOrchestrationDesc": "Show the header Orchestration chip, sidebar panel, orchestrator role settings, and Orchestrator models",
			"config.nativeSubagents": "Native AGY subagents",
			"config.nativeSubagentsDesc": "Allow AGY built-in subagent / browser_subagent tools and header counter; turn off so DSH owns delegation",
			"config.translateDisplay": "Translation display",
			"config.translateDisplayDesc": "Card: the translation sits in a card under the reply. Replace: the reply shows the translation in its place, with a switch back to the original (display only; the session keeps the original)",
			"config.translateDisplayCard": "Card",
			"config.translateDisplayReplace": "Replace",
			"config.poolWideCatalog": "Pool-wide model catalog",
			"config.poolWideCatalogDesc": "Show every model supported by any enabled account in the picker; the scheduler routes to an account that can serve it (default off: active account only)",
			"config.on": "On",
			"config.off": "Off",
			"config.runtimeTitle": "Runtime",
			"config.runtimeDesc": "Configure permission mode, terminal sandbox, transport, and default reasoning effort (which seeds the session model picker and stays overridable per model).",
			"config.defaultEffort": "Default thinking effort",
			"config.defaultEffortDesc": "auto = each model keeps its own default; a fixed level seeds the session model menu and can still be overridden per model",
			"config.permissionMode": "Permission mode",
			"config.permissionModeDesc": "Tool approval policy for agy CLI (auto checks risky ops; skip runs unattended)",
			"config.modeSkip": "Skip (unattended)",
			"config.modeAuto": "Auto (safe review)",
			"config.modeAcceptEdits": "Accept edits",
			"config.modePlan": "Plan (read-only)",
			"config.sandbox": "Terminal sandbox (--sandbox)",
			"config.sandboxDesc": "Enable OS terminal sandboxing to protect ~/.ssh and credential directories",
			"config.transport": "Execution transport",
			"config.transportDesc": "cli = per-turn -p subprocess; acp = persistent JSON-RPC daemon (falls back to CLI on startup failure)",
			"config.transportCli": "CLI (-p)",
			"config.transportAcp": "ACP Persistent (default)",
			"config.acpStats": "{procs} proc · {sessions} sess",
			"config.acpStatsDraining": "· {draining} draining",
			"config.acpStatsStray": "· {stray} stray",
			"config.acpStatsHint": "Processes = live agy acp servers (draining + stray included)",
			"config.imageTool": "In-chat image tool (agy_image)",
			"config.imageToolDesc": "Register the agy_image DSH tool so any model can generate or edit images via agy",
			"config.syncCustomizations": "Multi-account ecosystem sync",
			"config.syncCustomizationsDesc": "Automatically mirror primary Plugins, MCP servers, Skills, Rules, and Agents into isolated pool accounts",
			"config.backgroundWakeup": "Cross-turn background wakeup",
			"config.backgroundWakeupDesc": "Off by default. When on, idle DSH sessions wake up on their own when an agy timer fires or a background task / ACP session finishes",
			"config.mcpBridge": "Reverse MCP bridge (experimental)",
			"config.mcpBridgeScope": "Bridged tools",
			"config.mcpBridgeScopeDesc": "Host only omits basic file and terminal tools and keeps run_code in PTC mode.",
			"config.mcpScopeAll": "All tools",
			"config.mcpScopeHostOnly": "Host only",
			"config.mcpBridgeDesc": "Off by default. Lets agy call this plugin’s DSH tools (read/write/edit/skill/…) instead of only its own. Experimental; takes effect on the next session.",
			"config.agent": "Default custom agent (--agent)",
			"config.agentDesc": "Select a Markdown custom agent name; leave blank for the default agy agent",
			"config.agentPlaceholder": "Custom agent name (blank = default)",
			"config.save": "Save",
			"config.clear": "Clear",
			"eco.heading": "Antigravity Ecosystem",
			"eco.desc": "Primary & workspace Plugins · MCP · Agents · Skills · Rules (mirrorable to pool accounts)",
			"eco.expand": "Expand",
			"eco.collapse": "Collapse",
			"eco.syncNow": "Sync to pool",
			"eco.syncing": "Syncing…",
			"eco.synced": "Synced {accounts} isolated account(s) (+{copied} / -{removed})",
			"eco.syncFailed": "Ecosystem sync failed",
			"eco.plugins": "Plugins ({count})",
			"eco.mcp": "MCP Servers ({count})",
			"eco.agents": "Custom Agents ({count})",
			"eco.skills": "Skills ({count})",
			"eco.rules": "Rules ({count})",
			"eco.empty": "No custom plugins, MCP servers, skills, rules, or agents discovered",
			"eco.useAgent": "Use",
			"eco.activeAgent": "Active",
			"eco.pluginToggled": "Plugin {id} updated",
			"eco.toggleFailed": "Failed to toggle plugin",
			"tsl.badge": "Gemini translation",
			"tsl.plain": "Plain language",
			"tsl.translate": "Translate to plain language",
			"tsl.actionTip": "Rewrite this reply in plain language with Gemini",
			"tsl.translating": "Translating…",
			"tsl.done": "Translation ready",
			"tsl.pending": "Gemini is translating…",
			"tsl.copy": "Copy",
			"tsl.copied": "Copied",
			"tsl.original": "Original",
			"tsl.showOriginal": "Show original",
			"tsl.hideOriginal": "Hide original",
			"tsl.showTranslation": "Show translation",
			"tsl.failed": "Translation failed",
			"tsl.retry": "Retry",
			"tsl.empty": "Nothing to translate",
			"acp.reportBadge": "agy background report",
			"acp.reportHint": "Pushed by agy · no extra turn spent",
			"acp.drainBadge": "agy background task stopped",
			"acp.resetBadge": "agy session rebuilt",
			"acp.resetText": "The persistent ACP session was reset (agy could not find it any more); a new session was created and the conversation history was carried over.",
			"acp.drainText": "Background tasks on the previous account were stopped because the credential slot switched accounts.",
			"acp.noticeHint": "agy channel notice",
			"tsl.collapse": "Collapse",
			"tsl.expand": "Expand",
			"config.orchestratorPlanner": "Orchestrator · Planner",
			"config.orchestratorPlannerDesc": "Set a custom Planner model and thinking effort for Orchestrator sessions (routed via CLI --settings).",
			"config.orchestratorExecutor": "Orchestrator · Executor",
			"config.orchestratorExecutorDesc": "Set a custom Executor model and thinking effort for Orchestrator sessions (routed via CLI --settings).",
			"config.orchestratorModelAuto": "Auto (agy default)",
			"config.orchestratorPlannerModel": "Orchestrator planner model",
			"config.orchestratorPlannerEffort": "Orchestrator planner effort",
			"config.orchestratorExecutorModel": "Orchestrator executor model",
			"config.orchestratorExecutorEffort": "Orchestrator executor effort",
			"tab.accounts": "Accounts & Quota",
			"tab.models": "Models & Orchestrator",
			"tab.features": "Features & UI",
			"tab.runtime": "Runtime & Ecosystem",
			"section.poolSchedule": "Scheduling & Warmup",
			"section.warmupSettings": "Warmup parameters",
			"section.modelCatalog": "Model catalog & visibility",
			"section.thinkingOrchestrator": "Thinking & Orchestrator",
			"section.translation": "Plain-language translation",
			"section.imageGen": "Image generation",
			"section.btw": "/atw Side Questions",
			"section.uiDisplay": "Interface",
			"section.execution": "Execution & Safety",
			"section.ecosystem": "Ecosystem & Sync",
			"config.btw": "Side-question model",
			"config.btwDesc": "Antigravity model and reasoning effort used for /atw read-only side questions",
			"config.btwEnabled": "Enable /atw side questions",
			"config.btwEnabledDesc": "On by default. Turn off to remove the /atw entry. Takes effect on restart.",
			"config.slashCommandsEnabled": "Enable /a* shortcut commands",
			"config.slashCommandsEnabledDesc": "On by default. The /aplan, /agoal, /agrill, /aboost, /aswarm, /ateamwork, /aschedule, /abrowser, /acmd, /acompact, /afork and /alearn shortcuts. Turn off to keep them out of the slash menu; /agy keeps working. Takes effect on restart.",
			"config.tslEnabled": "Enable the /tsl command",
			"config.tslEnabledDesc": "On by default. Turn off to keep /tsl out of the slash menu. Automatic translation and the translate button keep working. Takes effect on restart.",
			"config.btwModel": "/atw model",
			"config.btwModelDesc": "Model for /atw; auto falls back through defaultModel -> Gemini 4 Hydrogen -> Gemini Flash",
			"config.btwEffort": "/atw effort",
			"config.btwEffortDesc": "Reasoning effort for /atw; default medium (balanced speed and quality)",
			"btw.badge": "/atw Side Question",
			"btw.thinking": "Thinking…",
			"btw.streaming": "Streaming…",
			"btw.aborted": "Stopped",
			"btw.failed": "Side question failed",
			"btw.toolsRunning": "Running tools ({count})",
			"btw.toolsCalled": "Called {count} tool(s)",
			"btw.emptyHint": "Ask a quick read-only side question without interrupting or altering the main conversation.",
			"btw.followUpPlaceholder": "Ask a follow-up in this side thread…",
			"btw.newPlaceholder": "Ask a new side question…",
			"btw.send": "Send",
			"btw.newThread": "New",
			"btw.newThreadActive": "Start a new side thread",
			"btw.newThreadTitle": "New side thread",
			"btw.backToThreads": "Back",
			"btw.stop": "Stop",
			"btw.dismiss": "Dismiss (Esc)",
			"btw.prev": "Previous",
			"btw.next": "Next",
			"btw.escCancel": "Esc to cancel",
			"btw.escDismiss": "Esc to dismiss",
			"btw.copy": "Copy",
			"btw.copied": "Copied",
			"btw.collapse": "Collapse",
			"btw.expand": "Expand",
			"section.slashCommands": "Quick Slash Commands (/a*)",
			"slash.directTitle": "Direct conversation turns",
			"slash.directDesc": "Send straight into the active conversation without extra confirmation (supports images); /aplan enforces read-only plan mode and /agoal starts Round 1 immediately.",
			"slash.directList": "/aplan · /agoal · /agrill · /aboost · /aswarm · /ateamwork · /aschedule · /abrowser · /acmd",
			"slash.metaTitle": "Side-channel & session control",
			"slash.metaDesc": "Ephemeral side questions, plain-language translation, context compaction, conversation branching, and skill extraction.",
			"slash.metaList": "/atw · /tsl · /acompact · /afork · /alearn",
			"config.builtInMediaPreviewOnly": "Built-in media preview only",
			"config.builtInMediaPreviewOnlyDesc": "Off by default. Hides host OS Open/Reveal buttons so images, videos, and audio always stay inside DSH. Remote browsers (e.g. Cloudflare Tunnel) enforce this automatically.",
			"lightbox.sidebarChip": "Sidebar",
			"lightbox.sidebarTitle": "Open in the DSH right sidebar",
			"lightbox.downloadChip": "Download",
			"lightbox.downloadTitle": "Download original file to this device",
			"lightbox.retryChip": "Retry",
			"lightbox.transcoding": "Transcoding video for browser playback…",
			"lightbox.errAuth": "Authentication required (HTTP 401): reload DSH and sign in again.",
			"lightbox.errForbidden": "Access denied (HTTP 403): path is outside allowed workspace roots or blocked by origin policy.",
			"lightbox.errNotFound": "File not found (HTTP 404): it may still be generating or was moved.",
			"lightbox.errServer": "Server failed to read or transcode the media (HTTP {status}).",
			"lightbox.errCodec": "This browser cannot decode the video codec directly. Try downloading the original file.",
			"audio.downloadBtn": "Download",
			"audio.sidebarBtn": "Sidebar",
			"file.remoteOpenBlocked": "Host OS app launch is disabled in remote / built-in preview mode",
			"sidebarMedia.videoTitle": "Video Preview",
			"sidebarMedia.audioTitle": "Audio Preview",
			"sidebarMedia.imageTitle": "Extended Image Preview",
			"sidebarMedia.fullscreen": "Fullscreen",
			"sidebarMedia.download": "Download",
			"sidebarMedia.copyPath": "Copy path",
			"sidebarMedia.openInApp": "Open in app",
			"sidebarMedia.transcoding": "Transcoding to browser-compatible MP4…",
			"sidebarMedia.retry": "Reload",
			"account.priorityTitle": "Priority #{num}",
			"config.mcpSchemaDoctor": "MCP Schema Doctor",
			"config.mcpSchemaDoctorDesc": "On by default. Validates and normalizes MCP tool schemas before launch so agy does not reject unsupported JSON Schema keywords.",
			"config.addDirs": "Extra workspace directories (--add-dir)",
			"config.addDirsDesc": "Additional workspace directories mounted for every CLI and ACP turn (comma or newline separated; leave blank for primary workspace only).",
			"config.addDirsPlaceholder": "e.g. /path/one, /path/two",
			"account.warmupQueued": "Queued",
			"account.warmupQueuedTitle": "Queued for pool warmup",
			"warmup.cardFailed": "Recent warmup failed",
			"warmup.cardFailedWithError": "Recent warmup failed: {error}",
			"authMode.googlePool": "Google Pool",
			"authMode.geminiKey": "Gemini API Key",
			"geminiKey.heading": "Gemini API Key Standalone Auth",
			"geminiKey.desc": "Bypass the Google pool and connect directly to Gemini Developer API using an isolated home directory. Key is saved locally with 0600 permissions.",
			"geminiKey.configured": "Configured ({masked})",
			"geminiKey.unconfigured": "Not configured",
			"geminiKey.keyLabel": "API Key",
			"geminiKey.keyPlaceholder": "Enter or replace Gemini API Key (AIza...)",
			"geminiKey.baseUrlLabel": "Custom Base URL (optional)",
			"geminiKey.baseUrlPlaceholder": "Official endpoint by default; or enter relay/proxy URL",
			"geminiKey.clearBtn": "Clear key",
			"geminiKey.saved": "Gemini API Key saved",
			"geminiKey.cleared": "Gemini API Key cleared",
			"account.moreActions": "More actions",
			"account.creditsOverride": "AI Credits Override",
			"account.creditsCheck": "Check AI Credits Balance",
			"account.creditsInherit": "Follow Global",
			"account.creditsBadgeOn": "AI Credits",
			"account.creditsBadgeBalance": "Credits {count}",
			"account.creditsSaved": "Updated account AI Credits override",
			"account.creditsBalanceToast": "AI Credits balance: {count}",
			"account.creditsCheckUnavailable": "Unable to read AI Credits balance (requires login & agy >= 1.5.22)",
			"account.resetCardDefault": "Reset Card",
			"account.resetClaim": "Claim reset",
			"account.resetClaimTitle": "Spend 1 banked reset card to restore throttled models immediately",
			"account.resetClaimed": "Claimed banked quota reset; quota refreshed",
			"account.resetIneligible": "No eligible throttled model or reset unavailable",
			"config.useG1Credits": "Enable AI Credits by default",
			"config.useG1CreditsDesc": "Allow spending Google One AI Credits (can be overridden per account under More; forwarded only when enabled).",
			"config.warmupAdvanced": "Advanced windows, quota thresholds & delays",
			"warmup.emptyModelsWarn": "Auto-warmup is enabled but no warmup models are selected yet; probes will not trigger.",
			"config.autoCompact": "Auto-compact context threshold",
			"config.autoCompactDesc": "Forwards AGY_CLI_AUTO_COMPACT_OVERRIDE (percentage like 50% or token count; leave empty for default).",
			"config.autoCompactPlaceholder": "Leave empty for default (e.g. 50% or 120000)",
			"image.cliToggle": "Show agy image generation CLI sample",
			"slash.docsToggle": "Show available shortcut commands",
			"convs.heading": "Local Conversation Storage",
			"convs.scan": "Check size",
			"convs.scanning": "Scanning...",
			"convs.previewClean": "Clean orphans",
			"convs.confirmClean": "Confirm clean ({count})",
			"convs.compact": "Compact index",
			"convs.empty": "Click \"Check size\" to scan ~/.gemini conversation size and cleanable orphans",
			"convs.summary": "{count} conversations, {size}",
			"convs.cleaned": "Orphan cleanup finished",
			"convs.compacted": "Index compacted",
			"convs.error": "Scan failed; check CLI availability",
			"orch.btn": "Orch",
			"authMode.poolFallback": "OAuth + Key Mixed Pool",
			"authMode.poolFallbackDesc": "Combines Google OAuth accounts and Gemini API Keys into one mixed pool: Manual Sequence follows unified card order top-to-bottom; Expiry First uses free OAuth quota before waterfall fallback.",
			"config.authMode": "Routing strategy",
			"config.authModeDesc": "Controls which credential cards participate in request routing; the list above always shows all OAuth and API Key cards without changing this strategy when viewed or edited.",
			"authMode.needKeyFirst": "Add at least 1 Gemini API Key before switching to Gemini API Key only mode",
			"authMode.poolFallbackNoKeyHint": "No Gemini API Keys configured yet; the mixed pool is currently using OAuth accounts only. Add an API Key anytime to include it in routing.",
			"config.poolSelectionPolicy": "Credential selection policy",
			"config.poolSelectionPolicyDesc": "Expiry-first prioritizes OAuth free quota resetting soonest; Manual Sequence strictly follows the unified top-to-bottom card order across OAuth and API Keys (non-Gemini models skip Keys).",
			"config.policyExpiryFirst": "Expiry First",
			"config.policyManualOrder": "Manual Sequence",
			"config.poolFallbackOrder": "Fallback waterfall priority",
			"config.poolFallbackOrderDesc": "Fallback order between L2 AI Credits and L3 Gemini API Keys when L1 free quota is exhausted (non-Gemini models never downgrade onto Key).",
			"config.fallbackCreditsFirst": "Credits → Key",
			"config.fallbackKeyFirst": "Key → Credits",
			"geminiKey.fallbackHeading": "L3 Gemini API Key Backup Pool",
			"geminiKey.fallbackDesc": "Activated only when free pool quota is exhausted (Gemini models only; Claude / Argon / Orchestrator never silently downgrade). Saved locally with 0600 permissions.",
			"geminiKey.addBtn": "Add Key",
			"geminiKey.editBtn": "Edit",
			"geminiKey.aliasLabel": "Key Alias",
			"geminiKey.aliasPlaceholder": "e.g. Backup Key 1",
			"geminiKey.proxyLabel": "Dedicated Proxy URL (optional)",
			"geminiKey.proxyPlaceholder": "Follow global proxy if blank (http/socks5)",
			"geminiKey.emptyList": "No Gemini API Keys configured yet. Add one or more keys below.",
			"geminiKey.activeBadge": "Active",
			"geminiKey.setActive": "Set Active",
			"geminiKey.clearCooldown": "Clear Cooldown",
			"geminiKey.statusReady": "Ready",
			"geminiKey.statusCooling": "Cooling",
			"geminiKey.statusInvalid": "Invalid Key",
			"geminiKey.statusDisabled": "Disabled",
			"geminiKey.keyAdded": "Gemini API Key added",
			"geminiKey.keyUpdated": "Gemini API Key updated",
			"geminiKey.keyRemoved": "Gemini API Key removed",
			"geminiKey.cooldownCleared": "Cleared Gemini API Key cooldown",
			"geminiKey.defaultBaseUrl": "Global Default Base URL",
			"credential.typeApiKey": "API Key",
			"credential.inactiveInStrategy": "Inactive in current strategy",
			"geminiKey.cardScopeHint": "Gemini models only (Claude / GPT / Orchestrator automatically skip API Keys)",
			"geminiKey.replaceKeyPlaceholder": "Leave blank to keep existing key; enter a new value to replace it",
			"account.creditsCooling": "Credits Cooling",
			"status.tierCredits": "Credits",
			"status.tierKeyFallback": "Key Backup"
		};
		//#endregion
		//#region src/client/locales/ptBR.ts
		const ptBR = {
			"section.label": "Antigravity",
			"console.title": "Console de gerenciamento do Antigravity",
			"code.title": "Código",
			"code.inspect": "Inspecionar",
			"tv.command": "Comando",
			"tv.write": "Escrever",
			"tv.edit": "Editar",
			"tv.read": "Ler",
			"tv.search": "Buscar",
			"tv.webSearch": "Busca na web",
			"tv.list": "Listar",
			"tv.delete": "Excluir",
			"tv.tool": "Ferramenta",
			"tv.checklist": "Lista de etapas",
			"tv.focus": "Foco",
			"tv.checklistProgress": "{done}/{total} etapas",
			"tv.checklistInProgress": "{count} em andamento",
			"tv.checklistSkipped": "{count} ignoradas",
			"tv.checklistFailed": "{count} falharam",
			"tv.noOutput": "(sem saída)",
			"tv.noMatches": "(nenhuma correspondência)",
			"tv.noChanges": "(sem alterações de texto)",
			"tv.emptyDir": "(diretório vazio)",
			"tv.noDetail": "(sem detalhes)",
			"tv.mirrorReloadSkipped": "Etapa já executada no agy (replay do resultado ignorado durante recarga da ponte — não é erro de ferramenta).",
			"tv.hint.expandInspect": "Clique para expandir · clique direito para inspecionar",
			"tv.hint.collapseInspect": "Clique para recolher · clique direito para inspecionar",
			"tv.hint.expand": "Clique para expandir",
			"tv.hint.collapse": "Clique para recolher",
			"tv.diffMore": "… {count} linhas restantes não renderizadas",
			"code.copy": "Copiar",
			"code.copied": "Copiado",
			"status.ready": "Pronto",
			"status.needsAuth": "Autenticação necessária",
			"status.loading": "Carregando o status do Antigravity...",
			"status.authRequired": "É necessário entrar novamente",
			"status.cooldown": "Em espera",
			"status.tosBanned": "Suspensa (ToS)",
			"status.validationRequired": "Verificação necessária",
			"status.authReview": "Verificando sessão",
			"status.authReviewHint": "o plugin está revisando esta conta em segundo plano; costuma recuperar em minutos e não exige novo login",
			"account.setActive": "Usar agora",
			"account.settingActive": "Alternando...",
			"account.activeSet": "Conta em uso alterada",
			"account.activeSetFailed": "Conta não elegível agora para este grupo (em espera ou login necessário)",
			"account.reauth": "Entrar novamente",
			"account.reauthing": "Entrando...",
			"account.reauthTitle": "Reautenticar esta conta no lugar (mantém apelido, proxy e prioridade)",
			"status.proxy": "Proxy",
			"status.inUse": "Em uso",
			"account.predictedInUse": "previsto",
			"account.add": "Adicionar conta Google",
			"account.addCredential": "Adicionar conta / chave",
			"account.aliasDefault": "Conta Google reserva {number}",
			"account.defaultAlias": "Conta principal (login do sistema)",
			"account.rename": "Renomear",
			"account.renameTitle": "Editar o rótulo desta conta",
			"account.renameEmpty": "O rótulo não pode ficar vazio",
			"account.renamed": "Rótulo atualizado",
			"account.renamePlaceholder": "Rótulo da conta",
			"decision.quickFill": "💬 Clique numa opção para preenchê-la:",
			"decision.insertTooltip": "Inserir: {text}",
			"decision.insertPayload": "Escolho {choice}",
			"image.zoomHint": "{alt} (clique para ver em tela cheia)",
			"image.previewTitle": "Pré-visualizar ({name})",
			"image.previewChip": "Ver",
			"image.playTitle": "Reproduzir vídeo ({name})",
			"image.playChip": "Reproduzir",
			"image.lightboxHint": "Clique para ampliar",
			"audio.toggleTitle": "Reproduzir/alternar áudio ({name})",
			"audio.listenChip": "Ouvir",
			"audio.openBtn": "Abrir",
			"embed.collapse": "Recolher",
			"embed.expand": "Expandir",
			"embed.source": "Código",
			"file.openedInSidebar": "Aberto na barra lateral: {name}",
			"file.openedInSystem": "Aberto no app do sistema: {name}",
			"file.openFailed": "Não foi possível abrir: {error}",
			"file.notFound": "arquivo não encontrado",
			"lightbox.zoomIn": "Ampliar",
			"lightbox.zoomOut": "Reduzir",
			"lightbox.reset": "Tamanho real (1:1)",
			"lightbox.openWithApp": "Abrir com o app padrão",
			"lightbox.reveal": "Mostrar no gerenciador de arquivos",
			"lightbox.copyPath": "Copiar o caminho completo",
			"lightbox.copyImage": "Copiar imagem para a área de transferência (Ctrl/Cmd+C)",
			"lightbox.close": "Fechar (ESC)",
			"lightbox.unavailableTitle": "Pré-visualização indisponível",
			"lightbox.unavailableHint": "O arquivo pode estar sendo gerado, ter sido movido ou precisar de um app externo.",
			"lightbox.revealAction": "Mostrar no gerenciador de arquivos",
			"lightbox.revealed": "Mostrado no gerenciador de arquivos",
			"lightbox.revealFailed": "Não foi possível localizar o arquivo",
			"lightbox.revealFailedDetail": "Não foi possível mostrar: {error}",
			"lightbox.openedInApp": "Aberto no app do sistema",
			"lightbox.openFailed": "Não foi possível abrir: {error}",
			"lightbox.unknownError": "erro desconhecido",
			"lightbox.pathCopied": "Caminho copiado para a área de transferência",
			"lightbox.imageCopied": "Imagem copiada para a área de transferência",
			"lightbox.copyImageFailed": "Não foi possível copiar a imagem: {error}",
			"lightbox.hintClose": "ESC para sair · clique no fundo para fechar",
			"lightbox.hintZoom": "ESC para sair · rolagem para zoom · arraste para mover · Ctrl/Cmd+C para copiar",
			"lightbox.loading": "Carregando mídia…",
			"lightbox.zoomInChip": "Ampliar",
			"lightbox.zoomOutChip": "Reduzir",
			"lightbox.openChip": "Abrir",
			"lightbox.revealChip": "Mostrar",
			"lightbox.copyImageChip": "Copiar imagem",
			"lightbox.copyChip": "Copiar caminho",
			"lightbox.copiedChip": "✓ Copiado",
			"lightbox.closeChip": "Fechar",
			"mermaid.viewSource": "Ver código",
			"mermaid.viewDiagram": "Ver diagrama",
			"mermaid.toggle": "Alternar entre o diagrama e o código",
			"mermaid.parseFailed": "⚠️ Não foi possível renderizar este diagrama Mermaid; o código foi mantido abaixo.",
			"compaction.contextCompacted": "Contexto compactado",
			"question.insert": "💬 Inserir no chat",
			"question.inserted": "✓ Inserido no chat",
			"question.recorded": "Registrado: {value}",
			"account.proxyPlaceholder": "URL de proxy dedicada (ex.: http://127.0.0.1:7890; deixe vazio para herdar a global)",
			"account.aliasPlaceholder": "Apelido da conta (por exemplo: Conta reserva 2)",
			"account.removeTitle": "Remover esta conta",
			"aria.aliasInput": "Apelido da conta",
			"aria.proxyInput": "URL do proxy exclusivo",
			"aria.authCodeInput": "Código de autorização ou URL de retorno",
			"aria.closeToast": "Fechar notificação",
			"account.details": "Detalhes",
			"account.collapse": "Recolher",
			"account.expandOthers": "Expandir cotas Claude e GPT-OSS",
			"account.collapseOthers": "Recolher cotas Claude e GPT-OSS",
			"account.otherModels": "Cotas Claude / GPT",
			"account.expandModels": "Expandir detalhes dos modelos",
			"account.collapseModels": "Recolher detalhes dos modelos",
			"account.sync": "Sincronizar",
			"account.syncing": "Sincronizando...",
			"account.syncTitle": "Atualizar esta conta (sincroniza e-mail, cota e modelos depois de trocar de conta)",
			"account.models": "Detalhes por modelo:",
			"account.clearCooldown": "Limpar espera",
			"account.clearCooldownDone": "Espera limpa",
			"account.collapsedCoolingHint": " ({families} em espera)",
			"account.poolHeading": "Pool de contas ({count})",
			"account.removed": "Conta removida: {alias}",
			"plan.ultra": "Ultra",
			"plan.pro": "Pro",
			"plan.free": "Grátis",
			"plan.enterprise": "Enterprise",
			"quota.modelPaused": "Modelo pausado",
			"quota.fiveHour": "Cota de 5 horas",
			"quota.weekly": "Cota semanal",
			"quota.refreshed": "Cota atualizada",
			"quota.refreshStarted": "Sincronizando a cota — os números atualizam em breve",
			"quota.windowReset": "Redefinida · disponível",
			"quota.windowResetStale": "janela já redefinida · dados de {time}",
			"quota.unactivated": "Não ativada",
			"quota.unactivatedTitle": "Não ativada · aqueça para iniciar",
			"quota.refreshInProgress": "Já existe uma atualização em andamento para esta conta",
			"quota.unavailableTitle": "Falha ao atualizar a cota",
			"quota.unavailable.no_license": "esta conta não tem uma licença válida (HTTP 403)",
			"quota.unavailable.no_summary_access": "conta gratuita · apenas cota semanal (o resumo é recusado)",
			"quota.unavailable.no_summary_access_paid": "o resumo recusou esta conta (403 PERMISSION_DENIED) · a cota de 5 h/semanal não é atualizada",
			"quota.unavailable.validation_required": "o Google exige verificação da conta na web (VALIDATION_REQUIRED)",
			"quota.unavailable.tos_violation": "conta desativada pelo Google (TOS_VIOLATION)",
			"quota.verifyNow": "Verificar agora",
			"quota.unavailable.auth": "a credencial de acesso não é mais válida (401)",
			"quota.unavailable.unreachable": "não é possível alcançar os serviços de cota",
			"quota.unavailable.partial": "só chegaram dados por modelo; os números de 5 h/semana estão desatualizados",
			"quota.unavailableSince": " · dados de {time}",
			"quota.paceSurplus": "Folga de ritmo (+{pct}%)",
			"quota.paceFast": "Consumo rápido (-{pct}%)",
			"quota.paceOnTrack": "No ritmo",
			"quota.timeMarkerTitle": "Referência de tempo restante",
			"proxy.button": "Proxy",
			"proxy.placeholder": "URL do proxy exclusivo (ex.: http://127.0.0.1:7890; deixe vazio para usar o proxy global)",
			"proxy.save": "Salvar",
			"proxy.saved": "Proxy salvo",
			"cancel": "Cancelar",
			"auth.openBrowser": "Abrir navegador para entrar",
			"auth.openingBrowser": "Abrindo navegador...",
			"auth.importToken": "Importar Token",
			"auth.importingToken": "Verificando e importando token...",
			"auth.tokenPlaceholder": "Cole o refresh_token ou JSON do token OAuth...",
			"auth.importSuccess": "Token importado com sucesso",
			"auth.importFailed": "Falha ao importar token",
			"auth.browserTab": "Entrar no Navegador",
			"auth.tokenTab": "Importar Token",
			"auth.apiKeyTab": "Gemini API Key",
			"auth.browserOpened": "A página de autorização do Google foi aberta no navegador e será sincronizada após a autorização",
			"auth.browserManual": "Não foi possível abrir o navegador automaticamente; use o link abaixo para autorizar manualmente",
			"auth.startFailed": "Não foi possível iniciar a autorização do Google. Verifique a configuração de rede ou proxy.",
			"auth.networkHint": "Verifique a configuração de rede ou proxy",
			"auth.activated": "Conta ativada no pool",
			"auth.failed": "Falha na autorização",
			"auth.added": "Conta Google adicionada e ativada",
			"auth.codeFailed": "Falha ao validar o código de autorização",
			"auth.exchanging": "Verificando a autorização e ativando a conta; aguarde...",
			"auth.waiting": "Conclua a autorização do Google no navegador. A conta será ativada automaticamente.",
			"auth.openManual": "Se o navegador não abriu, clique aqui para abrir manualmente a página de login do Google",
			"auth.pasteHint": "Se o retorno automático não foi concluído, cole o código de autorização ou a URL de retorno:",
			"auth.codePlaceholder": "Código de autorização ou URL completa http://localhost:51121/oauth-callback?code=...",
			"auth.activate": "Ativar manualmente",
			"auth.activating": "Verificando e ativando...",
			"auth.code.browser_manual": "Não foi possível abrir o navegador automaticamente; use o link abaixo para autorizar manualmente.",
			"auth.code.callback_failed": "O retorno da autorização falhou. Inicie a autorização novamente.",
			"auth.code.no_active_flow": "Não há um fluxo de autorização em andamento.",
			"auth.code.invalid_code": "O código de autorização não foi reconhecido. Cole o código ou a URL completa de retorno.",
			"auth.code.invalid_state": "O link de autorização não pertence a este fluxo ou expirou. Inicie a autorização novamente.",
			"auth.code.exchange_failed": "A validação da autorização falhou. Inicie a autorização novamente.",
			"auth.code.primary_activated": "Conta principal conectada.",
			"auth.code.account_activated": "Conta adicionada e ativada.",
			"auth.code.missing_code": "Informe um código de autorização.",
			"auth.code.identity_mismatch": "A conta Google não corresponde à conta selecionada ou pertence a outra conta.",
			"auth.code.identity_unverified": "Não foi possível verificar a identidade ou obter uma credencial duradoura. Tente novamente.",
			"auth.code.request_failed": "A solicitação não foi concluída. Tente novamente.",
			"api.genericError": "A operação não foi concluída. Tente novamente.",
			"duration.day": "d",
			"duration.hour": "h",
			"duration.minute": "min",
			"duration.second": "s",
			"permission.label": "Modo de permissão:",
			"permission.plan": "plan (somente leitura)",
			"permission.acceptEdits": "accept-edits (editar código)",
			"permission.skip": "skip (aprovação automática; proteções internas do AGY permanecem)",
			"effort.label": "Intensidade de raciocínio:",
			"effort.auto": "auto",
			"effort.low": "low",
			"effort.medium": "medium",
			"effort.high": "high",
			"effort.xhigh": "extra",
			"effort.max": "max",
			"pool.label": "Agendamento do pool de contas:",
			"pool.sequential": "Usar em sequência",
			"pool.roundRobin": "Rodízio",
			"models.label": "Visibilidade dos modelos ({selected} de {total} selecionados):",
			"models.empty": "Ainda não há modelos no catálogo — envie uma mensagem ou clique em \"Atualizar cota\" e volte para gerenciá-los",
			"models.deniedHint": "Este modelo está na lista hiddenModels (de uma versão anterior). Clique para removê-lo da lista e mostrá-lo no seletor.",
			"models.hint": "Clique para marcar os modelos que deseja exibir; sem nenhum marcado, todos aparecem. As sessões em andamento não são afetadas.",
			"header.refreshQuota": "Atualizar cota",
			"header.refreshing": "Atualizando...",
			"console.close": "Fechar (Esc)",
			"header.badgeTitle": "Antigravity: {count} contas prontas · clique para abrir o console",
			"header.badgeLoading": "Antigravity · clique para abrir o console",
			"header.subagents": "{running}/{total} subagentes",
			"header.model": "modelo",
			"header.quotaStale": "janela reiniciada · dados antigos",
			"header.familyNoAccount": "nenhuma conta pode atender a família {family} agora",
			"subagent.title": "Subagentes",
			"subagent.running": "Em execução",
			"subagent.empty": "Sem subagentes",
			"subagent.triggerTitle": "Ver subagentes",
			"account.type.agy": "Google Antigravity (CLI / OAuth)",
			"account.loginType": "Tipo de login:",
			"account.dragHandle": "Arrastar para reordenar prioridade",
			"account.moveUp": "Subir prioridade",
			"account.moveDown": "Descer prioridade",
			"account.reordered": "Prioridade das contas reordenada com sucesso",
			"account.collapseAll": "Recolher todos",
			"account.expandAll": "Expandir todos",
			"account.cardCollapse": "Recolher",
			"account.cardExpand": "Expandir detalhes",
			"account.draggingTarget": "Soltar aqui para prioridade #{num}",
			"account.dragBanner": "Reordenando: movendo [{alias}] para #{num}",
			"account.dragHint": "Arraste os cartões para reordenar a prioridade em tempo real",
			"account.enable": "Ativar",
			"account.disable": "Desativar",
			"account.enableTitle": "Ativar esta conta (incluir na rotação)",
			"account.disableTitle": "Desativar esta conta (ignorar na rotação)",
			"account.enabledToast": "Conta ativada: {alias}",
			"account.disabledToast": "Conta desativada: {alias}",
			"status.duplicate": "Duplicada",
			"status.duplicateTitle": "A mesma conta do Google aparece duas vezes no pool (uma cota, uma credencial)",
			"status.disabled": "Desativado",
			"header.warmup": "Pré-aquecimento",
			"header.warmingUp": "Aquecendo...",
			"account.warmup": "Aquecer",
			"account.warmingUp": "Aquecendo...",
			"account.warmupTitle": "Aquecer esta conta (ativar cronômetro semanal de 7 dias)",
			"warmup.success": "Conta aquecida com sucesso",
			"warmup.allSuccess": "Pré-aquecimento concluído",
			"warmup.skipped": "Conta em espera, sem necessidade de aquecimento",
			"warmup.started": "Pré-aquecimento em segundo plano; pode fechar esta janela",
			"warmup.alreadyRunning": "O pré-aquecimento já está em andamento",
			"warmup.progress": "Aquecendo {completed}/{total}",
			"warmup.progressCurrent": "Aquecendo {completed}/{total} · {account}",
			"warmup.lastRun": "Último aquecimento {time} · {ok} ok · {skipped} ignoradas · {failed} falhas",
			"config.warmupWindows": "Janelas de aquecimento",
			"config.warmupWindowsDesc": "Quais janelas de cota o aquecimento pode ativar: semanal (padrão), 5 horas ou ambas. A de 5h dispara muito mais e expõe mais ao controle de risco",
			"config.warmupWindowWeekly": "Semanal",
			"config.warmupWindow5h": "5 horas",
			"config.warmupWindowBoth": "Ambas",
			"config.warmupModelsLabel": "Modelos de aquecimento",
			"config.warmupModelsDesc": "Modelo preferido por família (separado por vírgulas). Vazio desativa o aquecimento. A sondagem é por família: cada família com cota é sondada uma vez",
			"config.warmupModelsPlaceholder": "ex.: gemini-4-hydrogen, claude-sonnet-5-5",
			"config.warmupMaxProbes": "Sondas por execução",
			"config.warmupMaxProbesDesc": "Limite de sondas CLI por execução (0 = ilimitado); contas além do limite são ignoradas nesta rodada",
			"config.autoWarmup": "Pré-aquecimento automático de 7 dias",
			"config.autoWarmupDesc": "Sonda uma vez quando uma janela de cota fica ativável (por família: no máx. 1/semana na janela semanal, ~a cada 4h no modo 5h; contas espaçadas 30–120s)",
			"config.autoTranslate": "Tradução automática",
			"config.autoTranslateDesc": "Ao fim de cada turno, o Gemini reescreve a resposta final em linguagem simples e mostra abaixo dela",
			"config.translateModel": "Modelo de tradução",
			"config.translateModelDesc": "Modelo usado na chamada de tradução; o padrão escolhe automaticamente o Gemini Flash mais recente",
			"config.translateModelAuto": "Padrão (auto)",
			"config.translateEffort": "Intensidade de raciocínio",
			"config.translateEffortDesc": "Intensidade da tradução; padrão low (mais rápido, processo aquecido) — medium/high pensam mais",
			"config.translateEffortAuto": "Seguir padrão",
			"config.image": "Geração de imagem",
			"config.imageDesc": "generate_image nativo do agy; headless via dsh-agy-image, usando o mesmo pool de contas e trocando em falhas de cota/região",
			"config.imageModel": "Modelo de imagem",
			"config.imageModelDesc": "Modelo que conduz generate_image / image-generator; auto prefere Gemini 4 Hydrogen (ou Gemini 3.8 Flash)",
			"config.imageEffort": "Esforço da imagem",
			"config.imageEffortDesc": "Esforço para planejar e revisar a imagem; padrão medium (equilibrado), high/xhigh demoram mais",
			"config.imageCopy": "Copiar comando",
			"config.imageCopied": "Comando copiado",
			"config.imageCopyFailed": "Falha ao copiar — selecione o comando manualmente",
			"config.showHeaderBadge": "Ícone de status no cabeçalho",
			"config.showHeaderBadgeDesc": "Exibe o emblema de status do Antigravity na barra de ferramentas do cabeçalho da conversa",
			"config.showTranslateAction": "Botão de tradução",
			"config.showTranslateActionDesc": "Exibe o botão de tradução sob as mensagens do assistente",
			"config.showOrchestration": "Painel e modelos de orquestração",
			"config.showOrchestrationDesc": "Exibe o botão de Orquestração no cabeçalho, aba lateral, configurações de papéis e modelos Orchestrator",
			"config.nativeSubagents": "Subagentes nativos do AGY",
			"config.nativeSubagentsDesc": "Permite ferramentas nativas subagent / browser_subagent do AGY e o contador no cabeçalho; desative para manter a orquestração no DSH",
			"config.translateDisplay": "Exibição da tradução",
			"config.translateDisplayDesc": "Cartão: a tradução fica em um cartão abaixo da resposta. Substituir: a resposta mostra a tradução no lugar, com um botão para voltar ao original (só visual; a sessão mantém o original)",
			"config.translateDisplayCard": "Cartão",
			"config.translateDisplayReplace": "Substituir",
			"config.poolWideCatalog": "Catálogo de modelos de todo o pool",
			"config.poolWideCatalogDesc": "Mostra no seletor todos os modelos suportados por qualquer conta ativa; o escalonador escolhe a conta capaz de executá-lo (padrão desativado: apenas a conta atual)",
			"config.on": "Ativado",
			"config.off": "Desativado",
			"config.runtimeTitle": "Execução",
			"config.runtimeDesc": "Configure o modo de permissão, sandbox, transporte e esforço de raciocínio padrão (ainda substituível por modelo no seletor da sessão).",
			"config.defaultEffort": "Intensidade de raciocínio padrão",
			"config.defaultEffortDesc": "auto = cada modelo mantém o próprio padrão; um nível fixo define o valor inicial do menu de modelos da sessão e ainda pode ser substituído por modelo",
			"config.permissionMode": "Modo de permissão",
			"config.permissionModeDesc": "Política de aprovação de ferramentas no agy CLI (auto revisa ações críticas; skip sem supervisão)",
			"config.modeSkip": "Skip (automático)",
			"config.modeAuto": "Auto (seguro)",
			"config.modeAcceptEdits": "Aceitar edições",
			"config.modePlan": "Plan (somente leitura)",
			"config.sandbox": "Sandbox de terminal (--sandbox)",
			"config.sandboxDesc": "Ativa isolamento de terminal no SO para proteger ~/.ssh e credenciais",
			"config.transport": "Transporte de execução",
			"config.transportDesc": "cli = subprocesso -p por turno; acp = servidor JSON-RPC persistente (com fallback para CLI)",
			"config.transportCli": "CLI (-p)",
			"config.transportAcp": "ACP persistente (padrão)",
			"config.acpStats": "{procs} proc · {sessions} sess.",
			"config.acpStatsDraining": "· {draining} drenando",
			"config.acpStatsStray": "· {stray} órfão",
			"config.acpStatsHint": "Processos = servidores agy acp vivos (inclui drenando e órfãos)",
			"config.imageTool": "Ferramenta de imagem no chat (agy_image)",
			"config.imageToolDesc": "Registra agy_image para qualquer modelo gerar ou editar imagens via agy",
			"config.syncCustomizations": "Sincronização de ecossistema multi-conta",
			"config.syncCustomizationsDesc": "Espelha Plugins, MCP, Skills, Rules e Agents da conta principal para contas isoladas do pool",
			"config.backgroundWakeup": "Despertar automático em segundo plano",
			"config.backgroundWakeupDesc": "Desativado por padrão. Quando ativado, sessões ociosas do DSH reativam sozinhas quando um timer vence ou uma tarefa/ACP termina",
			"config.mcpBridge": "Ponte MCP reversa (experimental)",
			"config.mcpBridgeScope": "Ferramentas da ponte",
			"config.mcpBridgeScopeDesc": "Somente do host exclui operações básicas de arquivos e terminal e mantém run_code no modo PTC.",
			"config.mcpScopeAll": "Todas",
			"config.mcpScopeHostOnly": "Somente do host",
			"config.mcpBridgeDesc": "Desativado por padrão. Permite que o agy use as ferramentas DSH deste plugin (read/write/edit/skill/…) em vez de apenas as suas. Experimental; vale na próxima sessão.",
			"config.agent": "Agente personalizado (--agent)",
			"config.agentDesc": "Nome do agente Markdown personalizado; deixe em branco para usar o padrão",
			"config.agentPlaceholder": "Nome do agente (vazio = padrão)",
			"config.save": "Salvar",
			"config.clear": "Limpar",
			"eco.heading": "Ecossistema Antigravity",
			"eco.desc": "Plugins · MCP · Agents · Skills · Rules principais e do workspace",
			"eco.expand": "Expandir",
			"eco.collapse": "Recolher",
			"eco.syncNow": "Sincronizar pool",
			"eco.syncing": "Sincronizando…",
			"eco.synced": "{accounts} conta(s) sincronizada(s) (+{copied} / -{removed})",
			"eco.syncFailed": "Falha na sincronização do ecossistema",
			"eco.plugins": "Plugins ({count})",
			"eco.mcp": "Servidores MCP ({count})",
			"eco.agents": "Agentes ({count})",
			"eco.skills": "Skills ({count})",
			"eco.rules": "Regras ({count})",
			"eco.empty": "Nenhum plugin, servidor MCP, skill, regra ou agente encontrado",
			"eco.useAgent": "Usar",
			"eco.activeAgent": "Ativo",
			"eco.pluginToggled": "Plugin {id} atualizado",
			"eco.toggleFailed": "Falha ao alternar plugin",
			"tsl.badge": "Tradução do Gemini",
			"tsl.plain": "Linguagem simples",
			"tsl.translate": "Traduzir para linguagem simples",
			"tsl.actionTip": "Reescrever esta resposta em linguagem simples com o Gemini",
			"tsl.translating": "Traduzindo…",
			"tsl.done": "Tradução concluída",
			"tsl.pending": "O Gemini está traduzindo…",
			"tsl.copy": "Copiar",
			"tsl.copied": "Copiado",
			"tsl.original": "Original",
			"tsl.showOriginal": "Ver original",
			"tsl.hideOriginal": "Ocultar original",
			"tsl.showTranslation": "Ver tradução",
			"tsl.failed": "Falha na tradução",
			"tsl.retry": "Tentar novamente",
			"tsl.empty": "Nada para traduzir",
			"acp.reportBadge": "Relatório em segundo plano do agy",
			"acp.reportHint": "Enviado pelo agy · sem consumir um turno extra",
			"acp.drainBadge": "Tarefa em segundo plano do agy interrompida",
			"acp.resetBadge": "Sessão do agy reconstruída",
			"acp.resetText": "A sessão ACP persistente foi redefinida (o agy não a encontrava mais); uma nova sessão foi criada e o histórico da conversa foi transferido.",
			"acp.drainText": "As tarefas em segundo plano da conta anterior foram interrompidas porque a credencial compartilhada mudou de conta.",
			"acp.noticeHint": "Aviso do canal do agy",
			"tsl.collapse": "Recolher",
			"tsl.expand": "Expandir",
			"config.orchestratorPlanner": "Orquestrador · Planejador",
			"config.orchestratorPlannerDesc": "Define o modelo planejador e seu nível de raciocínio para sessões Orchestrator (via CLI --settings).",
			"config.orchestratorExecutor": "Orquestrador · Executor",
			"config.orchestratorExecutorDesc": "Define o modelo executor e seu nível de raciocínio para sessões Orchestrator (via CLI --settings).",
			"config.orchestratorModelAuto": "Automático (padrão do agy)",
			"config.orchestratorPlannerModel": "Modelo planejador do orquestrador",
			"config.orchestratorPlannerEffort": "Esforço do planejador do orquestrador",
			"config.orchestratorExecutorModel": "Modelo executor do orquestrador",
			"config.orchestratorExecutorEffort": "Esforço do executor do orquestrador",
			"tab.accounts": "Contas e cota",
			"tab.models": "Modelos e orquestrador",
			"tab.features": "Recursos e interface",
			"tab.runtime": "Execução e ecossistema",
			"section.poolSchedule": "Agendamento e aquecimento",
			"section.warmupSettings": "Parâmetros de aquecimento",
			"section.modelCatalog": "Catálogo e visibilidade",
			"section.thinkingOrchestrator": "Raciocínio e orquestrador",
			"section.translation": "Tradução simplificada",
			"section.imageGen": "Geração de imagens",
			"section.btw": "/atw Perguntas laterais",
			"section.uiDisplay": "Interface",
			"section.execution": "Execução e segurança",
			"section.ecosystem": "Ecossistema e sincronização",
			"config.btw": "Modelo de pergunta lateral",
			"config.btwDesc": "Modelo Antigravity e esforço usados em perguntas somente leitura /atw",
			"config.btwEnabled": "Ativar perguntas laterais /atw",
			"config.btwEnabledDesc": "Ativado por padrão. Desative para remover a entrada /atw. Vale após reiniciar.",
			"config.slashCommandsEnabled": "Ativar os atalhos /a*",
			"config.slashCommandsEnabledDesc": "Ativado por padrão. Os atalhos /aplan, /agoal, /agrill, /aboost, /aswarm, /ateamwork, /aschedule, /abrowser, /acmd, /acompact, /afork e /alearn. Desative para tirá-los do menu de comandos; /agy continua funcionando. Vale após reiniciar.",
			"config.tslEnabled": "Ativar o comando /tsl",
			"config.tslEnabledDesc": "Ativado por padrão. Desative para tirar /tsl do menu de comandos; a tradução automática e o botão de traduzir continuam funcionando. Vale após reiniciar.",
			"config.btwModel": "Modelo /atw",
			"config.btwModelDesc": "Modelo para /atw; automático segue defaultModel -> Gemini 4 Hydrogen -> Gemini Flash",
			"config.btwEffort": "Esforço /atw",
			"config.btwEffortDesc": "Esforço de raciocínio para /atw; padrão medium (equilíbrio entre velocidade e qualidade)",
			"btw.badge": "/atw Pergunta lateral",
			"btw.thinking": "Pensando…",
			"btw.streaming": "Transmitindo…",
			"btw.aborted": "Interrompido",
			"btw.failed": "Falha na pergunta lateral",
			"btw.toolsRunning": "Executando ferramentas ({count})",
			"btw.toolsCalled": "{count} ferramenta(s) usada(s)",
			"btw.emptyHint": "Faça uma pergunta rápida somente leitura sem interromper ou alterar a conversa principal.",
			"btw.followUpPlaceholder": "Continuar neste tópico lateral…",
			"btw.newPlaceholder": "Fazer uma nova pergunta lateral…",
			"btw.send": "Enviar",
			"btw.newThread": "Nova",
			"btw.newThreadActive": "Iniciar um novo tópico lateral",
			"btw.newThreadTitle": "Novo tópico lateral",
			"btw.backToThreads": "Voltar",
			"btw.stop": "Parar",
			"btw.dismiss": "Fechar (Esc)",
			"btw.prev": "Anterior",
			"btw.next": "Próxima",
			"btw.escCancel": "Esc para parar",
			"btw.escDismiss": "Esc para fechar",
			"btw.copy": "Copiar",
			"btw.copied": "Copiado",
			"btw.collapse": "Recolher",
			"btw.expand": "Expandir",
			"section.slashCommands": "Comandos rápidos (/a*)",
			"slash.directTitle": "Direto para a conversa",
			"slash.directDesc": "Envia direto para a conversa ativa sem confirmação (aceita imagens); /aplan força modo somente leitura e /agoal inicia a rodada 1.",
			"slash.directList": "/aplan · /agoal · /agrill · /aboost · /aswarm · /ateamwork · /aschedule · /abrowser · /acmd",
			"slash.metaTitle": "Canal lateral e controle de sessão",
			"slash.metaDesc": "Perguntas laterais, tradução simples, compactação de contexto, ramificação de sessão e extração de skills.",
			"slash.metaList": "/atw · /tsl · /acompact · /afork · /alearn",
			"config.builtInMediaPreviewOnly": "Somente visualização de mídia integrada",
			"config.builtInMediaPreviewOnlyDesc": "Desativado por padrão. Oculta os botões de abrir/revelar no sistema host para manter imagens, vídeos e áudio dentro do DSH. Navegadores remotos (ex.: Cloudflare Tunnel) ativam isso automaticamente.",
			"lightbox.sidebarChip": "Barra lateral",
			"lightbox.sidebarTitle": "Abrir na barra lateral direita do DSH",
			"lightbox.downloadChip": "Baixar",
			"lightbox.downloadTitle": "Baixar o arquivo original neste dispositivo",
			"lightbox.retryChip": "Tentar novamente",
			"lightbox.transcoding": "Transcodificando vídeo para reprodução no navegador…",
			"lightbox.errAuth": "Autenticação necessária (HTTP 401): recarregue o DSH e entre novamente.",
			"lightbox.errForbidden": "Acesso negado (HTTP 403): o caminho está fora dos workspaces permitidos ou bloqueado por origem.",
			"lightbox.errNotFound": "Arquivo não encontrado (HTTP 404): pode estar sendo gerado ou foi movido.",
			"lightbox.errServer": "Falha no servidor ao ler ou transcodificar a mídia (HTTP {status}).",
			"lightbox.errCodec": "Este navegador não consegue decodificar o codec de vídeo. Tente baixar o arquivo original.",
			"audio.downloadBtn": "Baixar",
			"audio.sidebarBtn": "Barra lateral",
			"file.remoteOpenBlocked": "Abertura de aplicativos no sistema host está desativada no modo remoto / integrado",
			"sidebarMedia.videoTitle": "Visualização de vídeo",
			"sidebarMedia.audioTitle": "Visualização de áudio",
			"sidebarMedia.imageTitle": "Visualização de imagem estendida",
			"sidebarMedia.fullscreen": "Tela cheia",
			"sidebarMedia.download": "Baixar",
			"sidebarMedia.copyPath": "Copiar caminho",
			"sidebarMedia.openInApp": "Abrir no app",
			"sidebarMedia.transcoding": "Transcodificando para MP4 compatível com navegador…",
			"sidebarMedia.retry": "Recarregar",
			"account.priorityTitle": "Prioridade #{num}",
			"config.mcpSchemaDoctor": "Correção automática de Schema MCP",
			"config.mcpSchemaDoctorDesc": "Ativado por padrão. Valida e normaliza schemas de ferramentas MCP antes de iniciar para evitar rejeição pelo agy.",
			"config.addDirs": "Diretórios extras de workspace (--add-dir)",
			"config.addDirsDesc": "Diretórios adicionais montados em todas as sessões CLI e ACP (separados por vírgula ou quebra de linha; vazio usa só o workspace atual).",
			"config.addDirsPlaceholder": "ex.: /caminho/um, /caminho/dois",
			"account.warmupQueued": "Na fila",
			"account.warmupQueuedTitle": "Na fila aguardando aquecimento do pool",
			"warmup.cardFailed": "Falha no aquecimento recente",
			"warmup.cardFailedWithError": "Falha no aquecimento recente: {error}",
			"authMode.googlePool": "Pool do Google",
			"authMode.geminiKey": "Gemini API Key",
			"geminiKey.heading": "Autenticação independente Gemini API Key",
			"geminiKey.desc": "Ignora o pool do Google e conecta direto à Gemini Developer API com um home isolado. Salvo localmente (0600).",
			"geminiKey.configured": "Configurada ({masked})",
			"geminiKey.unconfigured": "Não configurada",
			"geminiKey.keyLabel": "API Key",
			"geminiKey.keyPlaceholder": "Digite ou substitua a Gemini API Key (AIza...)",
			"geminiKey.baseUrlLabel": "Base URL personalizada (opcional)",
			"geminiKey.baseUrlPlaceholder": "Endpoint oficial por padrão; ou URL de proxy",
			"geminiKey.clearBtn": "Limpar chave",
			"geminiKey.saved": "Gemini API Key salva",
			"geminiKey.cleared": "Gemini API Key removida",
			"account.moreActions": "Mais ações",
			"account.creditsOverride": "Controle de AI Credits",
			"account.creditsCheck": "Consultar saldo AI Credits",
			"account.creditsInherit": "Seguir global",
			"account.creditsBadgeOn": "AI Credits",
			"account.creditsBadgeBalance": "Credits {count}",
			"account.creditsSaved": "AI Credits da conta atualizado",
			"account.creditsBalanceToast": "Saldo AI Credits: {count}",
			"account.creditsCheckUnavailable": "Não foi possível ler AI Credits (requer login e agy >= 1.5.22)",
			"account.resetCardDefault": "Cartão de reset",
			"account.resetClaim": "Resgatar reset",
			"account.resetClaimTitle": "Usar 1 cartão de reset para restaurar modelos limitados agora",
			"account.resetClaimed": "Reset resgatado; cota atualizada",
			"account.resetIneligible": "Sem modelos elegíveis ou reset indisponível",
			"config.useG1Credits": "Ativar AI Credits por padrão",
			"config.useG1CreditsDesc": "Permite usar Google One AI Credits (ajustável por conta em Mais; enviado apenas quando ativo).",
			"config.warmupAdvanced": "Regras avançadas de janela, cota e atraso",
			"warmup.emptyModelsWarn": "Pré-aquecimento automático ativo sem modelos selecionados; nenhuma sonda será enviada.",
			"config.autoCompact": "Limite de autocompactação",
			"config.autoCompactDesc": "Repassa AGY_CLI_AUTO_COMPACT_OVERRIDE (porcentagem 50% ou tokens; vazio usa padrão).",
			"config.autoCompactPlaceholder": "Vazio = padrão (ex.: 50% ou 120000)",
			"image.cliToggle": "Ver exemplo CLI de geração de imagens agy",
			"slash.docsToggle": "Ver guia dos comandos rápidos",
			"convs.heading": "Armazenamento local de conversas",
			"convs.scan": "Verificar tamanho",
			"convs.scanning": "Verificando...",
			"convs.previewClean": "Limpar órfãos",
			"convs.confirmClean": "Confirmar limpeza ({count})",
			"convs.compact": "Compactar índice",
			"convs.empty": "Clique em \"Verificar tamanho\" para analisar ~/.gemini",
			"convs.summary": "{count} conversas, {size}",
			"convs.cleaned": "Limpeza concluída",
			"convs.compacted": "Índice compactado",
			"convs.error": "Falha na leitura; verifique o CLI",
			"orch.btn": "Orq.",
			"authMode.poolFallback": "Pool Misto OAuth + Key",
			"authMode.poolFallbackDesc": "Combina contas Google OAuth e Gemini API Keys em um pool misto: Ordem manual segue a ordem unificada de cima para baixo; Vencimento primeiro usa OAuth grátis antes do fallback.",
			"config.authMode": "Estratégia de roteamento",
			"config.authModeDesc": "Define quais cartões de credencial participam do roteamento; a lista acima sempre exibe todos os cartões OAuth e API Key sem alterar esta estratégia ao visualizar ou editar.",
			"authMode.needKeyFirst": "Adicione pelo menos 1 Gemini API Key antes de mudar para o modo apenas API Key",
			"authMode.poolFallbackNoKeyHint": "Nenhuma Gemini API Key configurada ainda; o pool misto usa apenas contas OAuth. Você pode adicionar uma API Key a qualquer momento.",
			"config.poolSelectionPolicy": "Política de seleção de credenciais",
			"config.poolSelectionPolicyDesc": "Vencimento primeiro prioriza cotas OAuth próximas do reset; Ordem manual segue estritamente a ordem mista dos cartões OAuth e API Key (modelos não-Gemini ignoram Keys).",
			"config.policyExpiryFirst": "Vencimento primeiro",
			"config.policyManualOrder": "Sequência manual",
			"config.poolFallbackOrder": "Prioridade de fallback",
			"config.poolFallbackOrderDesc": "Ordem entre L2 AI Credits e L3 Gemini API Key quando o L1 esgota (modelos não-Gemini nunca sofrem downgrade).",
			"config.fallbackCreditsFirst": "Credits → Key",
			"config.fallbackKeyFirst": "Key → Credits",
			"geminiKey.fallbackHeading": "Pool de backup L3 Gemini API Key",
			"geminiKey.fallbackDesc": "Ativado apenas quando a cota do pool se esgota (apenas modelos Gemini; Claude / Argon / Orchestrator não degradam). Salvo em 0600.",
			"geminiKey.addBtn": "Adicionar chave",
			"geminiKey.editBtn": "Editar",
			"geminiKey.aliasLabel": "Apelido da chave",
			"geminiKey.aliasPlaceholder": "Ex.: Backup 1",
			"geminiKey.proxyLabel": "Proxy dedicado (opcional)",
			"geminiKey.proxyPlaceholder": "Usa proxy global se vazio (http/socks5)",
			"geminiKey.emptyList": "Nenhuma Gemini API Key configurada ainda. Adicione abaixo.",
			"geminiKey.activeBadge": "Ativa",
			"geminiKey.setActive": "Priorizar",
			"geminiKey.clearCooldown": "Limpar pausa",
			"geminiKey.statusReady": "Pronta",
			"geminiKey.statusCooling": "Em pausa",
			"geminiKey.statusInvalid": "Chave inválida",
			"geminiKey.statusDisabled": "Desativada",
			"geminiKey.keyAdded": "Gemini API Key adicionada",
			"geminiKey.keyUpdated": "Gemini API Key atualizada",
			"geminiKey.keyRemoved": "Gemini API Key removida",
			"geminiKey.cooldownCleared": "Pausa da Gemini API Key removida",
			"geminiKey.defaultBaseUrl": "Base URL global padrão",
			"credential.typeApiKey": "API Key",
			"credential.inactiveInStrategy": "Inativa na estratégia atual",
			"geminiKey.cardScopeHint": "Apenas modelos Gemini (Claude / GPT / Orchestrator ignoram API Keys automaticamente)",
			"geminiKey.replaceKeyPlaceholder": "Deixe em branco para manter a chave atual; digite uma nova para substituí-la",
			"account.creditsCooling": "Credits em pausa",
			"status.tierCredits": "Credits",
			"status.tierKeyFallback": "Backup Key"
		};
		//#endregion
		//#region src/client/locales/es.ts
		const es = {
			"section.label": "Antigravity",
			"console.title": "Consola de administración de Antigravity",
			"code.title": "Código",
			"code.inspect": "Inspeccionar",
			"tv.command": "Comando",
			"tv.write": "Escribir",
			"tv.edit": "Editar",
			"tv.read": "Leer",
			"tv.search": "Buscar",
			"tv.webSearch": "Búsqueda web",
			"tv.list": "Listar",
			"tv.delete": "Eliminar",
			"tv.tool": "Herramienta",
			"tv.checklist": "Lista de pasos",
			"tv.focus": "Enfoque",
			"tv.checklistProgress": "{done}/{total} pasos",
			"tv.checklistInProgress": "{count} en curso",
			"tv.checklistSkipped": "{count} omitidos",
			"tv.checklistFailed": "{count} fallidos",
			"tv.noOutput": "(sin salida)",
			"tv.noMatches": "(sin coincidencias)",
			"tv.noChanges": "(sin cambios de texto)",
			"tv.emptyDir": "(directorio vacío)",
			"tv.noDetail": "(sin detalles)",
			"tv.mirrorReloadSkipped": "Paso ya ejecutado en agy (reproducción de resultado omitida durante recarga del puente; no es un error de herramienta).",
			"tv.hint.expandInspect": "Clic para expandir · clic derecho para inspeccionar",
			"tv.hint.collapseInspect": "Clic para contraer · clic derecho para inspeccionar",
			"tv.hint.expand": "Clic para expandir",
			"tv.hint.collapse": "Clic para contraer",
			"tv.diffMore": "… {count} líneas restantes no renderizadas",
			"code.copy": "Copiar",
			"code.copied": "Copiado",
			"status.ready": "Listo",
			"status.needsAuth": "Se requiere autenticación",
			"status.loading": "Cargando el estado de Antigravity...",
			"status.authRequired": "Debe iniciar sesión de nuevo",
			"status.cooldown": "En espera",
			"status.tosBanned": "Suspendida (ToS)",
			"status.validationRequired": "Verificación requerida",
			"status.authReview": "Verificando sesión",
			"status.authReviewHint": "el plugin está revisando esta cuenta en segundo plano; suele recuperarse en minutos y no requiere volver a iniciar sesión",
			"account.setActive": "Usar ahora",
			"account.settingActive": "Cambiando...",
			"account.activeSet": "Cuenta en uso cambiada",
			"account.activeSetFailed": "Cuenta no elegible ahora para este grupo (en espera o requiere login)",
			"account.reauth": "Iniciar sesión de nuevo",
			"account.reauthing": "Iniciando...",
			"account.reauthTitle": "Reautenticar esta cuenta en su sitio (conserva alias, proxy y prioridad)",
			"status.proxy": "Proxy",
			"status.inUse": "En uso",
			"account.predictedInUse": "previsto",
			"account.add": "Añadir cuenta de Google",
			"account.addCredential": "Añadir cuenta / clave",
			"account.aliasDefault": "Cuenta de Google de respaldo {number}",
			"account.defaultAlias": "Cuenta principal (inicio de sesión del sistema)",
			"account.rename": "Renombrar",
			"account.renameTitle": "Editar la etiqueta de esta cuenta",
			"account.renameEmpty": "La etiqueta no puede estar vacía",
			"account.renamed": "Etiqueta actualizada",
			"account.renamePlaceholder": "Etiqueta de la cuenta",
			"decision.quickFill": "💬 Haz clic en una opción para rellenarla:",
			"decision.insertTooltip": "Insertar: {text}",
			"decision.insertPayload": "Elijo {choice}",
			"image.zoomHint": "{alt} (clic para ver a pantalla completa)",
			"image.previewTitle": "Vista previa ({name})",
			"image.previewChip": "Ver",
			"image.playTitle": "Reproducir vídeo ({name})",
			"image.playChip": "Reproducir",
			"image.lightboxHint": "Clic para abrir vista ampliada",
			"audio.toggleTitle": "Reproducir/alternar audio ({name})",
			"audio.listenChip": "Escuchar",
			"audio.openBtn": "Abrir",
			"embed.collapse": "Contraer",
			"embed.expand": "Expandir",
			"embed.source": "Código",
			"file.openedInSidebar": "Abierto en la barra lateral: {name}",
			"file.openedInSystem": "Abierto en la app del sistema: {name}",
			"file.openFailed": "No se pudo abrir: {error}",
			"file.notFound": "archivo no encontrado",
			"lightbox.zoomIn": "Acercar",
			"lightbox.zoomOut": "Alejar",
			"lightbox.reset": "Tamaño real (1:1)",
			"lightbox.openWithApp": "Abrir con la app predeterminada",
			"lightbox.reveal": "Mostrar en el gestor de archivos",
			"lightbox.copyPath": "Copiar la ruta completa",
			"lightbox.copyImage": "Copiar imagen al portapapeles (Ctrl/Cmd+C)",
			"lightbox.close": "Cerrar (ESC)",
			"lightbox.unavailableTitle": "Vista previa no disponible",
			"lightbox.unavailableHint": "El archivo puede estar generándose, haberse movido o necesitar una app externa.",
			"lightbox.revealAction": "Mostrar en el gestor de archivos",
			"lightbox.revealed": "Mostrado en el gestor de archivos",
			"lightbox.revealFailed": "No se pudo localizar el archivo",
			"lightbox.revealFailedDetail": "No se pudo mostrar: {error}",
			"lightbox.openedInApp": "Abierto en la app del sistema",
			"lightbox.openFailed": "No se pudo abrir: {error}",
			"lightbox.unknownError": "error desconocido",
			"lightbox.pathCopied": "Ruta copiada al portapapeles",
			"lightbox.imageCopied": "Imagen copiada al portapapeles",
			"lightbox.copyImageFailed": "No se pudo copiar la imagen: {error}",
			"lightbox.hintClose": "ESC para salir · clic en el fondo para cerrar",
			"lightbox.hintZoom": "ESC para salir · rueda para zoom · arrastrar para mover · Ctrl/Cmd+C para copiar",
			"lightbox.loading": "Cargando contenido…",
			"lightbox.zoomInChip": "Acercar",
			"lightbox.zoomOutChip": "Alejar",
			"lightbox.openChip": "Abrir",
			"lightbox.revealChip": "Mostrar",
			"lightbox.copyImageChip": "Copiar imagen",
			"lightbox.copyChip": "Copiar ruta",
			"lightbox.copiedChip": "✓ Copiado",
			"lightbox.closeChip": "Cerrar",
			"mermaid.viewSource": "Ver código",
			"mermaid.viewDiagram": "Ver diagrama",
			"mermaid.toggle": "Alternar entre el diagrama y su código",
			"mermaid.parseFailed": "⚠️ No se pudo renderizar este diagrama Mermaid; el código se mantiene abajo.",
			"compaction.contextCompacted": "Contexto compactado",
			"question.insert": "💬 Insertar en el chat",
			"question.inserted": "✓ Insertado en el chat",
			"question.recorded": "Registrado: {value}",
			"account.proxyPlaceholder": "URL de proxy dedicada (p. ej., http://127.0.0.1:7890; déjalo vacío para heredar la global)",
			"account.aliasPlaceholder": "Alias de la cuenta (por ejemplo: Cuenta de respaldo 2)",
			"account.removeTitle": "Eliminar esta cuenta",
			"aria.aliasInput": "Alias de la cuenta",
			"aria.proxyInput": "URL de proxy exclusivo",
			"aria.authCodeInput": "Código de autorización o URL de devolución",
			"aria.closeToast": "Cerrar notificación",
			"account.details": "Detalles",
			"account.collapse": "Contraer",
			"account.expandOthers": "Expandir cuotas Claude y GPT-OSS",
			"account.collapseOthers": "Contraer cuotas Claude y GPT-OSS",
			"account.otherModels": "Cuotas Claude / GPT",
			"account.expandModels": "Expandir detalles de modelos",
			"account.collapseModels": "Contraer detalles de modelos",
			"account.sync": "Sincronizar",
			"account.syncing": "Sincronizando...",
			"account.syncTitle": "Actualizar esta cuenta (sincroniza correo, cuota y modelos tras cambiar de cuenta)",
			"account.models": "Detalles por modelo:",
			"account.clearCooldown": "Borrar espera",
			"account.clearCooldownDone": "Espera borrada",
			"account.collapsedCoolingHint": " ({families} en espera)",
			"account.poolHeading": "Pool de cuentas ({count})",
			"account.removed": "Cuenta eliminada: {alias}",
			"plan.ultra": "Ultra",
			"plan.pro": "Pro",
			"plan.free": "Gratis",
			"plan.enterprise": "Enterprise",
			"quota.modelPaused": "Modelo en pausa",
			"quota.fiveHour": "Cuota de 5 horas",
			"quota.weekly": "Cuota semanal",
			"quota.refreshed": "Cuota actualizada",
			"quota.refreshStarted": "Sincronizando la cuota — las cifras se actualizarán en breve",
			"quota.windowReset": "Reiniciada · disponible",
			"quota.windowResetStale": "ventana ya reiniciada · datos del {time}",
			"quota.unactivated": "Sin activar",
			"quota.unactivatedTitle": "Sin activar · calentar para iniciar",
			"quota.refreshInProgress": "Ya hay una actualización en curso para esta cuenta",
			"quota.unavailableTitle": "No se pudo actualizar la cuota",
			"quota.unavailable.no_license": "esta cuenta no tiene una licencia válida (HTTP 403)",
			"quota.unavailable.no_summary_access": "cuenta gratuita · solo cuota semanal (el resumen se rechaza)",
			"quota.unavailable.no_summary_access_paid": "el resumen rechazó esta cuenta (403 PERMISSION_DENIED) · la cuota de 5 h/semanal no se actualiza",
			"quota.unavailable.validation_required": "Google requiere verificar la cuenta en la web (VALIDATION_REQUIRED)",
			"quota.unavailable.tos_violation": "cuenta deshabilitada por Google (TOS_VIOLATION)",
			"quota.verifyNow": "Verificar ahora",
			"quota.unavailable.auth": "la credencial de acceso ya no es válida (401)",
			"quota.unavailable.unreachable": "no se puede alcanzar los servicios de cuota",
			"quota.unavailable.partial": "solo llegaron datos por modelo; las cifras de 5 h/semana están desactualizadas",
			"quota.unavailableSince": " · datos del {time}",
			"quota.paceSurplus": "Margen favorable (+{pct}%)",
			"quota.paceFast": "Consumo rápido (-{pct}%)",
			"quota.paceOnTrack": "A buen ritmo",
			"quota.timeMarkerTitle": "Referencia de tiempo restante",
			"proxy.button": "Proxy",
			"proxy.placeholder": "URL de proxy exclusivo (p. ej.: http://127.0.0.1:7890; déjelo vacío para usar el proxy global)",
			"proxy.save": "Guardar",
			"proxy.saved": "Proxy guardado",
			"cancel": "Cancelar",
			"auth.openBrowser": "Abrir navegador para iniciar sesión",
			"auth.openingBrowser": "Abriendo navegador...",
			"auth.importToken": "Importar Token",
			"auth.importingToken": "Verificando e importando token...",
			"auth.tokenPlaceholder": "Pegue el refresh_token o JSON del token OAuth...",
			"auth.importSuccess": "Token importado con éxito",
			"auth.importFailed": "Falló la importación del token",
			"auth.browserTab": "Iniciar en Navegador",
			"auth.tokenTab": "Importar Token",
			"auth.apiKeyTab": "Gemini API Key",
			"auth.browserOpened": "La página de autorización de Google se abrió en el navegador y se sincronizará después de autorizar",
			"auth.browserManual": "No se pudo abrir el navegador automáticamente; use el enlace de abajo para autorizar manualmente",
			"auth.startFailed": "No se pudo iniciar la autorización de Google. Revise la configuración de red o proxy.",
			"auth.networkHint": "Revise la configuración de red o proxy",
			"auth.activated": "Cuenta activada en el pool",
			"auth.failed": "Falló la autorización",
			"auth.added": "Cuenta de Google añadida y activada",
			"auth.codeFailed": "Falló la validación del código de autorización",
			"auth.exchanging": "Verificando la autorización y activando la cuenta; espere...",
			"auth.waiting": "Complete la autorización de Google en el navegador. La cuenta se activará automáticamente.",
			"auth.openManual": "Si el navegador no se abrió, haga clic aquí para abrir manualmente la página de inicio de sesión de Google",
			"auth.pasteHint": "Si la devolución automática no se completó, pegue el código de autorización o la URL de devolución:",
			"auth.codePlaceholder": "Código de autorización o URL completa http://localhost:51121/oauth-callback?code=...",
			"auth.activate": "Activar manualmente",
			"auth.activating": "Verificando y activando...",
			"auth.code.browser_manual": "No se pudo abrir el navegador automáticamente; use el enlace de abajo para autorizar manualmente.",
			"auth.code.callback_failed": "La devolución de la autorización falló. Inicie la autorización de nuevo.",
			"auth.code.no_active_flow": "No hay un flujo de autorización en curso.",
			"auth.code.invalid_code": "No se reconoció el código de autorización. Pegue el código o la URL completa de devolución.",
			"auth.code.invalid_state": "El enlace de autorización no pertenece a este flujo o caducó. Inicie la autorización de nuevo.",
			"auth.code.exchange_failed": "Falló la validación de la autorización. Inicie la autorización de nuevo.",
			"auth.code.primary_activated": "Cuenta principal conectada.",
			"auth.code.account_activated": "Cuenta añadida y activada.",
			"auth.code.missing_code": "Introduzca un código de autorización.",
			"auth.code.identity_mismatch": "La cuenta de Google no coincide con la cuenta seleccionada o pertenece a otra cuenta.",
			"auth.code.identity_unverified": "No se pudo verificar la identidad u obtener una credencial duradera. Inténtelo de nuevo.",
			"auth.code.request_failed": "La solicitud no se completó. Inténtelo de nuevo.",
			"api.genericError": "La operación no se completó. Inténtelo de nuevo.",
			"duration.day": "d",
			"duration.hour": "h",
			"duration.minute": "min",
			"duration.second": "s",
			"permission.label": "Modo de permisos:",
			"permission.plan": "plan (solo lectura)",
			"permission.acceptEdits": "accept-edits (editar código)",
			"permission.skip": "skip (aprobación automática; se mantienen las protecciones internas de AGY)",
			"effort.label": "Intensidad de razonamiento:",
			"effort.auto": "auto",
			"effort.low": "low",
			"effort.medium": "medium",
			"effort.high": "high",
			"effort.xhigh": "extra",
			"effort.max": "max",
			"pool.label": "Programación del pool de cuentas:",
			"pool.sequential": "Usar en secuencia",
			"pool.roundRobin": "Turno rotativo",
			"models.label": "Visibilidad de modelos ({selected} de {total} seleccionados):",
			"models.empty": "Aún no hay modelos en el catálogo: envía un mensaje o haz clic en \"Actualizar cuota\" y vuelve para gestionarlos",
			"models.deniedHint": "Este modelo está en la lista hiddenModels (de una versión anterior). Haz clic para quitarlo de la lista y mostrarlo en el selector.",
			"models.hint": "Haz clic para marcar los modelos que quieres ver; sin ninguno marcado se muestran todos. Las sesiones en curso no se ven afectadas.",
			"header.refreshQuota": "Actualizar cuota",
			"header.refreshing": "Actualizando...",
			"console.close": "Cerrar (Esc)",
			"header.badgeTitle": "Antigravity: {count} cuentas listas · haga clic para abrir la consola",
			"header.badgeLoading": "Antigravity · haga clic para abrir la consola",
			"header.subagents": "{running}/{total} subagentes",
			"header.model": "modelo",
			"header.quotaStale": "ventana restablecida · datos antiguos",
			"header.familyNoAccount": "ninguna cuenta puede servir la familia {family} ahora",
			"subagent.title": "Subagentes",
			"subagent.running": "En ejecución",
			"subagent.empty": "Sin subagentes",
			"subagent.triggerTitle": "Ver subagentes",
			"account.type.agy": "Google Antigravity (CLI / OAuth)",
			"account.loginType": "Tipo de inicio de sesión:",
			"account.dragHandle": "Arrastrar para reordenar prioridad",
			"account.moveUp": "Subir prioridad",
			"account.moveDown": "Bajar prioridad",
			"account.reordered": "Prioridad de cuentas reordenada con éxito",
			"account.collapseAll": "Contraer todo",
			"account.expandAll": "Expandir todo",
			"account.cardCollapse": "Contraer",
			"account.cardExpand": "Expandir detalles",
			"account.draggingTarget": "Soltar aquí para prioridad #{num}",
			"account.dragBanner": "Reordenando: moviendo [{alias}] a #{num}",
			"account.dragHint": "Arrastre las tarjetas para reordenar la prioridad en tiempo real",
			"account.enable": "Habilitar",
			"account.disable": "Deshabilitar",
			"account.enableTitle": "Habilitar esta cuenta (incluir en rotación)",
			"account.disableTitle": "Deshabilitar esta cuenta (ignorar en rotación)",
			"account.enabledToast": "Cuenta habilitada: {alias}",
			"account.disabledToast": "Cuenta deshabilitada: {alias}",
			"status.duplicate": "Duplicada",
			"status.duplicateTitle": "La misma cuenta de Google aparece dos veces en el pool (una cuota, una credencial)",
			"status.disabled": "Deshabilitado",
			"header.warmup": "Precalentamiento",
			"header.warmingUp": "Calentando...",
			"account.warmup": "Calentar",
			"account.warmingUp": "Calentando...",
			"account.warmupTitle": "Calentar esta cuenta (activar temporizador semanal de 7 días)",
			"warmup.success": "Cuenta calentada con éxito",
			"warmup.allSuccess": "Precalentamiento completado",
			"warmup.skipped": "Cuenta en espera, sin necesidad de calentar",
			"warmup.started": "Precalentamiento en segundo plano; puede cerrar esta ventana",
			"warmup.alreadyRunning": "El precalentamiento ya está en curso",
			"warmup.progress": "Calentando {completed}/{total}",
			"warmup.progressCurrent": "Calentando {completed}/{total} · {account}",
			"warmup.lastRun": "Último calentamiento {time} · {ok} ok · {skipped} omitidas · {failed} fallidas",
			"config.warmupWindows": "Ventanas de calentamiento",
			"config.warmupWindowsDesc": "Qué ventanas de cuota puede activar el calentamiento: semanal (predet.), 5 horas o ambas. La de 5h se dispara mucho más y expone más al control de riesgos",
			"config.warmupWindowWeekly": "Semanal",
			"config.warmupWindow5h": "5 horas",
			"config.warmupWindowBoth": "Ambas",
			"config.warmupModelsLabel": "Modelos de calentamiento",
			"config.warmupModelsDesc": "Modelo preferido por familia (separado por comas). Vacío desactiva el calentamiento. Se sondea por familia: cada familia con cuota se sondea una vez",
			"config.warmupModelsPlaceholder": "p. ej. gemini-4-hydrogen, claude-sonnet-5-5",
			"config.warmupMaxProbes": "Sondas por ejecución",
			"config.warmupMaxProbesDesc": "Límite de sondas CLI por ejecución (0 = sin límite); las cuentas que sobran se omiten esta ronda",
			"config.autoWarmup": "Precalentamiento automático de 7 días",
			"config.autoWarmupDesc": "Sondea una vez cuando una ventana de cuota se vuelve activable (por familia: máx. 1/semana en la ventana semanal, ~cada 4h en modo 5h; las cuentas van separadas 30–120s)",
			"config.autoTranslate": "Traducción automática",
			"config.autoTranslateDesc": "Al terminar cada turno, Gemini reescribe la respuesta final en lenguaje sencillo y la muestra debajo de esa respuesta",
			"config.translateModel": "Modelo de traducción",
			"config.translateModelDesc": "Modelo usado en la llamada de traducción; el valor por defecto elige automáticamente el Gemini Flash más reciente",
			"config.translateModelAuto": "Predeterminado (auto)",
			"config.translateEffort": "Intensidad de razonamiento",
			"config.translateEffortDesc": "Intensidad de la traducción; por defecto low (más rápido, con proceso cálido) — medium/high piensan más",
			"config.translateEffortAuto": "Seguir predeterminado",
			"config.image": "Generación de imagen",
			"config.imageDesc": "generate_image nativo de agy; headless con dsh-agy-image, usando el mismo pool de cuentas y rotando ante fallos de cuota/región",
			"config.imageModel": "Modelo de imagen",
			"config.imageModelDesc": "Modelo que impulsa generate_image / image-generator; auto prefiere Gemini 4 Hydrogen (o Gemini 3.8 Flash)",
			"config.imageEffort": "Esfuerzo de imagen",
			"config.imageEffortDesc": "Esfuerzo para planificar y revisar la imagen; medium por defecto (equilibrado), high/xhigh tardan más",
			"config.imageCopy": "Copiar comando",
			"config.imageCopied": "Comando copiado",
			"config.imageCopyFailed": "Error al copiar — selecciona el comando manualmente",
			"config.showHeaderBadge": "Insignia de estado en la cabecera",
			"config.showHeaderBadgeDesc": "Muestra la insignia de estado de Antigravity en la barra de la cabecera de la conversación (el texto se oculta en pantallas pequeñas)",
			"config.showTranslateAction": "Botón de traducción",
			"config.showTranslateActionDesc": "Muestra el botón «Traducir a lenguaje sencillo» bajo los mensajes del asistente",
			"config.showOrchestration": "Vista y modelos de orquestación",
			"config.showOrchestrationDesc": "Muestra el botón de Orquestación en la cabecera, la pestaña lateral, roles de orquestación y modelos Orchestrator",
			"config.nativeSubagents": "Subagentes nativos de AGY",
			"config.nativeSubagentsDesc": "Permite herramientas subagent / browser_subagent integradas de AGY y su contador; desactívalo para delegar solo desde DSH",
			"config.translateDisplay": "Mostrar traducción",
			"config.translateDisplayDesc": "Tarjeta: la traducción va en una tarjeta bajo la respuesta. Reemplazar: la respuesta muestra la traducción en su lugar, con un interruptor para volver al original (solo visual; la sesión conserva el original)",
			"config.translateDisplayCard": "Tarjeta",
			"config.translateDisplayReplace": "Reemplazar",
			"config.poolWideCatalog": "Catálogo de modelos de todo el pool",
			"config.poolWideCatalogDesc": "Muestra en el selector todos los modelos admitidos por cualquier cuenta activa; el planificador elige la cuenta que puede servirlo (desactivado por defecto: solo la cuenta actual)",
			"config.on": "Activado",
			"config.off": "Desactivado",
			"config.runtimeTitle": "Ejecución",
			"config.runtimeDesc": "Configura el modo de permisos, sandbox, transporte e intensidad de razonamiento predeterminada (ajustable por modelo en el selector de sesión).",
			"config.defaultEffort": "Intensidad de razonamiento predeterminada",
			"config.defaultEffortDesc": "auto = cada modelo usa su propio valor por defecto; un nivel fijo fija el valor inicial del menú de modelos de la sesión y aún puede sobrescribirse por modelo",
			"config.permissionMode": "Modo de permisos",
			"config.permissionModeDesc": "Política de aprobación de herramientas para agy CLI (auto revisa operaciones riesgosas; skip sin supervisión)",
			"config.modeSkip": "Skip (sin pausa)",
			"config.modeAuto": "Auto (seguro)",
			"config.modeAcceptEdits": "Aceptar ediciones",
			"config.modePlan": "Plan (solo lectura)",
			"config.sandbox": "Sandbox de terminal (--sandbox)",
			"config.sandboxDesc": "Activa el aislamiento de terminal del SO para proteger ~/.ssh y credenciales",
			"config.transport": "Transporte de ejecución",
			"config.transportDesc": "cli = subproceso -p por turno; acp = servidor JSON-RPC persistente (con respaldo a CLI)",
			"config.transportCli": "CLI (-p)",
			"config.transportAcp": "ACP persistente (predeterminado)",
			"config.acpStats": "{procs} proc · {sessions} ses.",
			"config.acpStatsDraining": "· {draining} drenando",
			"config.acpStatsStray": "· {stray} huérf.",
			"config.acpStatsHint": "Procesos = servidores agy acp vivos (incluye drenando y huérfanos)",
			"config.imageTool": "Herramienta de imagen en chat (agy_image)",
			"config.imageToolDesc": "Registra agy_image para que cualquier modelo genere o edite imágenes con agy",
			"config.syncCustomizations": "Sincronización de ecosistema multi-cuenta",
			"config.syncCustomizationsDesc": "Refleja automáticamente Plugins, MCP, Skills, Rules y Agents en cuentas aisladas del pool",
			"config.backgroundWakeup": "Despertar automático en segundo plano",
			"config.backgroundWakeupDesc": "Desactivado por defecto. Si se activa, las sesiones inactivas de DSH se reactivan solas cuando vence un temporizador o termina una tarea/ACP",
			"config.mcpBridge": "Puente MCP inverso (experimental)",
			"config.mcpBridgeScope": "Herramientas del puente",
			"config.mcpBridgeScopeDesc": "Solo del host excluye las operaciones básicas de archivos y terminal y conserva run_code en modo PTC.",
			"config.mcpScopeAll": "Todas",
			"config.mcpScopeHostOnly": "Solo del host",
			"config.mcpBridgeDesc": "Desactivado por defecto. Permite que agy use las herramientas DSH de este plugin (read/write/edit/skill/…) en lugar de solo las suyas. Experimental; se aplica en la próxima sesión.",
			"config.agent": "Agente personalizado (--agent)",
			"config.agentDesc": "Nombre del agente Markdown personalizado; déjalo vacío para el agente predeterminado",
			"config.agentPlaceholder": "Nombre del agente (vacío = predeterminado)",
			"config.save": "Guardar",
			"config.clear": "Limpiar",
			"eco.heading": "Ecosistema Antigravity",
			"eco.desc": "Plugins · MCP · Agents · Skills · Rules principales y del espacio de trabajo",
			"eco.expand": "Expandir",
			"eco.collapse": "Contraer",
			"eco.syncNow": "Sincronizar pool",
			"eco.syncing": "Sincronizando…",
			"eco.synced": "{accounts} cuenta(s) sincronizada(s) (+{copied} / -{removed})",
			"eco.syncFailed": "Error al sincronizar ecosistema",
			"eco.plugins": "Plugins ({count})",
			"eco.mcp": "Servidores MCP ({count})",
			"eco.agents": "Agentes ({count})",
			"eco.skills": "Skills ({count})",
			"eco.rules": "Reglas ({count})",
			"eco.empty": "No se detectaron plugins, servidores MCP, skills, reglas ni agentes",
			"eco.useAgent": "Usar",
			"eco.activeAgent": "Activo",
			"eco.pluginToggled": "Plugin {id} actualizado",
			"eco.toggleFailed": "Error al cambiar estado del plugin",
			"tsl.badge": "Traducción de Gemini",
			"tsl.plain": "Lenguaje sencillo",
			"tsl.translate": "Traducir a lenguaje sencillo",
			"tsl.actionTip": "Reescribir esta respuesta en lenguaje sencillo con Gemini",
			"tsl.translating": "Traduciendo…",
			"tsl.done": "Traducción completada",
			"tsl.pending": "Gemini está traduciendo…",
			"tsl.copy": "Copiar",
			"tsl.copied": "Copiado",
			"tsl.original": "Original",
			"tsl.showOriginal": "Ver original",
			"tsl.hideOriginal": "Ocultar original",
			"tsl.showTranslation": "Ver traducción",
			"tsl.failed": "Fallo en la traducción",
			"tsl.retry": "Reintentar",
			"tsl.empty": "Nada que traducir",
			"acp.reportBadge": "Informe en segundo plano de agy",
			"acp.reportHint": "Enviado por agy · sin consumir un turno extra",
			"acp.drainBadge": "Tarea en segundo plano de agy detenida",
			"acp.resetBadge": "Sesión de agy reconstruida",
			"acp.resetText": "La sesión ACP persistente se restableció (agy ya no la encontraba); se creó una nueva y se trasladó el historial de la conversación.",
			"acp.drainText": "Las tareas en segundo plano de la cuenta anterior se detuvieron porque la credencial compartida cambió de cuenta.",
			"acp.noticeHint": "Aviso del canal de agy",
			"tsl.collapse": "Contraer",
			"tsl.expand": "Expandir",
			"config.orchestratorPlanner": "Orquestador · Planificador",
			"config.orchestratorPlannerDesc": "Define el modelo planificador y su nivel de razonamiento para sesiones Orchestrator (vía CLI --settings).",
			"config.orchestratorExecutor": "Orquestador · Ejecutor",
			"config.orchestratorExecutorDesc": "Define el modelo ejecutor y su nivel de razonamiento para sesiones Orchestrator (vía CLI --settings).",
			"config.orchestratorModelAuto": "Automático (por defecto de agy)",
			"config.orchestratorPlannerModel": "Modelo planificador del orquestador",
			"config.orchestratorPlannerEffort": "Esfuerzo del planificador del orquestador",
			"config.orchestratorExecutorModel": "Modelo ejecutor del orquestador",
			"config.orchestratorExecutorEffort": "Esfuerzo del ejecutor del orquestador",
			"tab.accounts": "Cuentas y cuota",
			"tab.models": "Modelos y orquestador",
			"tab.features": "Funciones e interfaz",
			"tab.runtime": "Ejecución y ecosistema",
			"section.poolSchedule": "Programación y precalentamiento",
			"section.warmupSettings": "Parámetros de precalentamiento",
			"section.modelCatalog": "Catálogo y visibilidad",
			"section.thinkingOrchestrator": "Razonamiento y orquestador",
			"section.translation": "Traducción sencilla",
			"section.imageGen": "Generación de imágenes",
			"section.btw": "/atw Preguntas laterales",
			"section.uiDisplay": "Interfaz",
			"section.execution": "Ejecución y seguridad",
			"section.ecosystem": "Ecosistema y sincronización",
			"config.btw": "Modelo de pregunta lateral",
			"config.btwDesc": "Modelo de Antigravity e intensidad usados para preguntas de solo lectura /atw",
			"config.btwEnabled": "Activar preguntas laterales /atw",
			"config.btwEnabledDesc": "Activado por defecto. Desactívalo para quitar la entrada /atw. Se aplica al reiniciar.",
			"config.slashCommandsEnabled": "Activar los atajos /a*",
			"config.slashCommandsEnabledDesc": "Activado por defecto. Los atajos /aplan, /agoal, /agrill, /aboost, /aswarm, /ateamwork, /aschedule, /abrowser, /acmd, /acompact, /afork y /alearn. Desactívalo para quitarlos del menú de comandos; /agy sigue funcionando. Se aplica al reiniciar.",
			"config.tslEnabled": "Activar el comando /tsl",
			"config.tslEnabledDesc": "Activado por defecto. Desactívalo para quitar /tsl del menú de comandos; la traducción automática y el botón de traducir siguen funcionando. Se aplica al reiniciar.",
			"config.btwModel": "Modelo /atw",
			"config.btwModelDesc": "Modelo para /atw; automático usa defaultModel -> Gemini 4 Hydrogen -> Gemini Flash",
			"config.btwEffort": "Esfuerzo /atw",
			"config.btwEffortDesc": "Intensidad de razonamiento para /atw; por defecto medium (equilibrio entre velocidad y calidad)",
			"btw.badge": "/atw Pregunta lateral",
			"btw.thinking": "Pensando…",
			"btw.streaming": "Transmitiendo…",
			"btw.aborted": "Detenido",
			"btw.failed": "Error en la pregunta lateral",
			"btw.toolsRunning": "Ejecutando herramientas ({count})",
			"btw.toolsCalled": "{count} herramienta(s) usada(s)",
			"btw.emptyHint": "Haz una pregunta rápida de solo lectura sin interrumpir ni alterar la conversación principal.",
			"btw.followUpPlaceholder": "Continuar en este hilo lateral…",
			"btw.newPlaceholder": "Hacer una nueva pregunta lateral…",
			"btw.send": "Enviar",
			"btw.newThread": "Nueva",
			"btw.newThreadActive": "Iniciar un nuevo hilo lateral",
			"btw.newThreadTitle": "Nuevo hilo lateral",
			"btw.backToThreads": "Volver",
			"btw.stop": "Detener",
			"btw.dismiss": "Cerrar (Esc)",
			"btw.prev": "Anterior",
			"btw.next": "Siguiente",
			"btw.escCancel": "Esc para cancelar",
			"btw.escDismiss": "Esc para cerrar",
			"btw.copy": "Copiar",
			"btw.copied": "Copiado",
			"btw.collapse": "Contraer",
			"btw.expand": "Expandir",
			"section.slashCommands": "Comandos rápidos (/a*)",
			"slash.directTitle": "Directo a la conversación",
			"slash.directDesc": "Envía directo al hilo activo sin confirmación (acepta imágenes); /aplan fuerza modo solo lectura y /agoal inicia la ronda 1.",
			"slash.directList": "/aplan · /agoal · /agrill · /aboost · /aswarm · /ateamwork · /aschedule · /abrowser · /acmd",
			"slash.metaTitle": "Canal lateral y control de sesión",
			"slash.metaDesc": "Preguntas laterales, traducción sencilla, compactación de contexto, bifurcación de sesión y extracción de skills.",
			"slash.metaList": "/atw · /tsl · /acompact · /afork · /alearn",
			"config.builtInMediaPreviewOnly": "Solo vista previa multimedia integrada",
			"config.builtInMediaPreviewOnlyDesc": "Desactivado por defecto. Oculta los botones de abrir/mostrar en el sistema host para que imágenes, videos y audio permanezcan dentro de DSH. Los navegadores remotos (p. ej. Cloudflare Tunnel) lo aplican automáticamente.",
			"lightbox.sidebarChip": "Barra lateral",
			"lightbox.sidebarTitle": "Abrir en la barra lateral derecha de DSH",
			"lightbox.downloadChip": "Descargar",
			"lightbox.downloadTitle": "Descargar el archivo original en este dispositivo",
			"lightbox.retryChip": "Reintentar",
			"lightbox.transcoding": "Transcodificando video para reproducción en el navegador…",
			"lightbox.errAuth": "Autenticación requerida (HTTP 401): recarga DSH e inicia sesión de nuevo.",
			"lightbox.errForbidden": "Acceso denegado (HTTP 403): la ruta está fuera de los espacios de trabajo permitidos o bloqueada por origen.",
			"lightbox.errNotFound": "Archivo no encontrado (HTTP 404): puede estar generándose o haberse movido.",
			"lightbox.errServer": "Error del servidor al leer o transcodificar el archivo (HTTP {status}).",
			"lightbox.errCodec": "Este navegador no puede decodificar el códec del video. Prueba descargar el archivo original.",
			"audio.downloadBtn": "Descargar",
			"audio.sidebarBtn": "Barra lateral",
			"file.remoteOpenBlocked": "Abrir aplicaciones externas del host está deshabilitado en modo remoto / integrado",
			"sidebarMedia.videoTitle": "Vista previa de video",
			"sidebarMedia.audioTitle": "Vista previa de audio",
			"sidebarMedia.imageTitle": "Vista previa de imagen extendida",
			"sidebarMedia.fullscreen": "Pantalla completa",
			"sidebarMedia.download": "Descargar",
			"sidebarMedia.copyPath": "Copiar ruta",
			"sidebarMedia.openInApp": "Abrir en app",
			"sidebarMedia.transcoding": "Transcodificando a MP4 compatible con el navegador…",
			"sidebarMedia.retry": "Recargar",
			"account.priorityTitle": "Prioridad #{num}",
			"config.mcpSchemaDoctor": "Reparación automática de esquema MCP",
			"config.mcpSchemaDoctorDesc": "Activado por defecto. Valida y normaliza los esquemas de herramientas MCP antes de iniciar para que agy no los rechace.",
			"config.addDirs": "Directorios extra de trabajo (--add-dir)",
			"config.addDirsDesc": "Directorios adicionales montados en cada turno CLI y ACP (separados por comas o saltos de línea; vacío usa solo el workspace actual).",
			"config.addDirsPlaceholder": "ej.: /ruta/uno, /ruta/dos",
			"account.warmupQueued": "En cola",
			"account.warmupQueuedTitle": "En cola esperando calentamiento del pool",
			"warmup.cardFailed": "Falló el calentamiento reciente",
			"warmup.cardFailedWithError": "Falló el calentamiento reciente: {error}",
			"authMode.googlePool": "Pool de Google",
			"authMode.geminiKey": "Gemini API Key",
			"geminiKey.heading": "Autenticación independiente Gemini API Key",
			"geminiKey.desc": "Omite el pool de Google y conéctate directo a Gemini Developer API con un home aislado. Guardado local 0600.",
			"geminiKey.configured": "Configurada ({masked})",
			"geminiKey.unconfigured": "Sin configurar",
			"geminiKey.keyLabel": "API Key",
			"geminiKey.keyPlaceholder": "Introduce o reemplaza Gemini API Key (AIza...)",
			"geminiKey.baseUrlLabel": "Base URL personalizada (opcional)",
			"geminiKey.baseUrlPlaceholder": "Endpoint oficial por defecto; o introduce URL de proxy",
			"geminiKey.clearBtn": "Borrar clave",
			"geminiKey.saved": "Gemini API Key guardada",
			"geminiKey.cleared": "Gemini API Key borrada",
			"account.moreActions": "Más acciones",
			"account.creditsOverride": "Control de AI Credits",
			"account.creditsCheck": "Consultar saldo de AI Credits",
			"account.creditsInherit": "Seguir global",
			"account.creditsBadgeOn": "AI Credits",
			"account.creditsBadgeBalance": "Credits {count}",
			"account.creditsSaved": "Configuración de AI Credits actualizada",
			"account.creditsBalanceToast": "Saldo AI Credits: {count}",
			"account.creditsCheckUnavailable": "No se pudo leer AI Credits (requiere sesión y agy >= 1.5.22)",
			"account.resetCardDefault": "Tarjeta de reinicio",
			"account.resetClaim": "Canjear reinicio",
			"account.resetClaimTitle": "Usar 1 reinicio guardado para restaurar los modelos limitados",
			"account.resetClaimed": "Reinicio canjeado; cuota actualizada",
			"account.resetIneligible": "Sin modelos elegibles o reinicio no disponible",
			"config.useG1Credits": "Activar AI Credits por defecto",
			"config.useG1CreditsDesc": "Permite usar Google One AI Credits (se puede ajustar por cuenta en Más; solo se reenvía si está activo).",
			"config.warmupAdvanced": "Reglas avanzadas de ventana, cuota y espera",
			"warmup.emptyModelsWarn": "El precalentamiento automático está activo sin modelos seleccionados; no se enviarán sondas.",
			"config.autoCompact": "Umbral de autocompactación",
			"config.autoCompactDesc": "Reenvía AGY_CLI_AUTO_COMPACT_OVERRIDE (porcentaje 50% o tokens; vacío usa predeterminado).",
			"config.autoCompactPlaceholder": "Vacío = predeterminado (ej. 50% o 120000)",
			"image.cliToggle": "Ver ejemplo CLI de generación de imágenes agy",
			"slash.docsToggle": "Ver descripción de comandos rápidos",
			"convs.heading": "Almacenamiento local de conversaciones",
			"convs.scan": "Comprobar tamaño",
			"convs.scanning": "Escaneando...",
			"convs.previewClean": "Limpiar huérfanos",
			"convs.confirmClean": "Confirmar limpieza ({count})",
			"convs.compact": "Compactar índice",
			"convs.empty": "Pulsa «Comprobar tamaño» para analizar ~/.gemini",
			"convs.summary": "{count} conversaciones, {size}",
			"convs.cleaned": "Limpieza completada",
			"convs.compacted": "Índice compactado",
			"convs.error": "Error al escanear; comprueba el CLI",
			"orch.btn": "Orq.",
			"authMode.poolFallback": "Pool Mixto OAuth + Key",
			"authMode.poolFallbackDesc": "Combina cuentas Google OAuth y Gemini API Keys en un pool mixto: Orden manual sigue el orden unificado de arriba abajo; Vencimiento primero usa OAuth gratis antes del respaldo.",
			"config.authMode": "Estrategia de enrutamiento",
			"config.authModeDesc": "Controla qué tarjetas de credenciales participan en el enrutamiento; la lista superior siempre muestra todas las tarjetas OAuth y API Key sin cambiar esta estrategia al verlas o editarlas.",
			"authMode.needKeyFirst": "Añade al menos 1 Gemini API Key antes de cambiar al modo solo API Key",
			"authMode.poolFallbackNoKeyHint": "Aún no hay Gemini API Keys configuradas; el pool mixto usa solo cuentas OAuth. Puedes añadir una API Key en cualquier momento.",
			"config.poolSelectionPolicy": "Política de selección de credenciales",
			"config.poolSelectionPolicyDesc": "Vencimiento primero prioriza cuotas OAuth próximas a reiniciarse; Orden manual sigue estrictamente el orden mixto de tarjetas OAuth y API Key (modelos no-Gemini omiten Keys).",
			"config.policyExpiryFirst": "Vencimiento primero",
			"config.policyManualOrder": "Secuencia manual",
			"config.poolFallbackOrder": "Prioridad de respaldo",
			"config.poolFallbackOrderDesc": "Orden entre L2 AI Credits y L3 Gemini API Key cuando se agota L1 (los modelos no-Gemini nunca degradan a Key).",
			"config.fallbackCreditsFirst": "Credits → Key",
			"config.fallbackKeyFirst": "Key → Credits",
			"geminiKey.fallbackHeading": "Pool de respaldo L3 Gemini API Key",
			"geminiKey.fallbackDesc": "Se activa solo al agotarse la cuota del pool (solo modelos Gemini; Claude / Argon / Orchestrator nunca degradan). Guardado local 0600.",
			"geminiKey.addBtn": "Añadir clave",
			"geminiKey.editBtn": "Editar",
			"geminiKey.aliasLabel": "Alias de clave",
			"geminiKey.aliasPlaceholder": "Ej.: Respaldo 1",
			"geminiKey.proxyLabel": "Proxy dedicado (opcional)",
			"geminiKey.proxyPlaceholder": "Usa proxy global si vacío (http/socks5)",
			"geminiKey.emptyList": "Sin claves Gemini API configuradas. Añade una o más abajo.",
			"geminiKey.activeBadge": "Activa",
			"geminiKey.setActive": "Priorizar",
			"geminiKey.clearCooldown": "Quitar enfriamiento",
			"geminiKey.statusReady": "Lista",
			"geminiKey.statusCooling": "Enfriando",
			"geminiKey.statusInvalid": "Clave inválida",
			"geminiKey.statusDisabled": "Desactivada",
			"geminiKey.keyAdded": "Gemini API Key añadida",
			"geminiKey.keyUpdated": "Gemini API Key actualizada",
			"geminiKey.keyRemoved": "Gemini API Key eliminada",
			"geminiKey.cooldownCleared": "Enfriamiento de Gemini API Key limpiado",
			"geminiKey.defaultBaseUrl": "Base URL global por defecto",
			"credential.typeApiKey": "API Key",
			"credential.inactiveInStrategy": "Inactiva en la estrategia actual",
			"geminiKey.cardScopeHint": "Solo modelos Gemini (Claude / GPT / Orchestrator omiten automáticamente las API Keys)",
			"geminiKey.replaceKeyPlaceholder": "Deja vacío para conservar la clave actual; escribe una nueva para reemplazarla",
			"account.creditsCooling": "Credits en pausa",
			"status.tierCredits": "Credits",
			"status.tierKeyFallback": "Respaldo Key"
		};
		//#endregion
		//#region src/client/locales.ts
		/** Native DSH locale dictionaries for the Antigravity UI. */
		const NS = "agy-link";
		//#endregion
		//#region src/client/toolview/styles.ts
		const ROW_CSS = `
/* Container */
.agy-tv-root {
	display: flex;
	flex-direction: column;
	width: 100%;
	min-width: 0;
	position: relative;
	font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif);
	margin: 2px 0;
}

/* Collapsed Header Row */
.agy-tv-row {
	display: flex;
	align-items: center;
	height: calc(24px + var(--dsh-content-font-delta, 0px));
	min-width: 0;
	position: relative;
	overflow: hidden;
	cursor: pointer;
	user-select: none;
	background: transparent;
	border: none;
	padding: 0;
	width: 100%;
	text-align: left;
	color: var(--dsw-alias-label-primary, #0f172a);
}

/* Running sweep shimmer animation */
.agy-tv-root[data-state="run"] .agy-tv-row:after {
	content: "";
	position: absolute;
	top: 0;
	bottom: 0;
	left: 0;
	width: 300px;
	background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 60%, transparent) 55%, transparent 100%);
	pointer-events: none;
	animation: 2.6s ease-out infinite agy-tv-sweep;
}
@keyframes agy-tv-sweep {
	0% { left: -300px; }
	90%, 100% { left: 100%; }
}

/* Leading Icon with Hover-to-Arrow transition */
.agy-tv-leading {
	position: relative;
	flex: none;
	width: calc(16px + var(--dsh-content-font-delta, 0px));
	height: calc(16px + var(--dsh-content-font-delta, 0px));
	display: inline-flex;
	align-items: center;
	justify-content: center;
	margin-right: 6px;
	color: var(--dsw-alias-label-tertiary, #64748b);
}
.agy-tv-leading svg {
	width: calc(14px + var(--dsh-content-font-delta, 0px));
	height: calc(14px + var(--dsh-content-font-delta, 0px));
}
.agy-tv-icon-idle {
	display: inline-flex;
	opacity: 1;
	transition: opacity 0.1s ease;
}
.agy-tv-chevron-hover {
	position: absolute;
	inset: 0;
	margin: auto;
	opacity: 0;
	transition: opacity 0.1s ease;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	color: var(--dsw-alias-label-secondary, #334155);
}
.agy-tv-row:hover .agy-tv-icon-idle {
	opacity: 0;
}
.agy-tv-row:hover .agy-tv-chevron-hover {
	opacity: 1;
}
.agy-tv-chevron-open {
	position: relative;
	flex: none;
	width: calc(16px + var(--dsh-content-font-delta, 0px));
	height: calc(16px + var(--dsh-content-font-delta, 0px));
	display: inline-flex;
	align-items: center;
	justify-content: center;
	margin-right: 6px;
	color: var(--dsw-alias-label-secondary, #334155);
}
.agy-tv-chevron-open svg {
	width: calc(14px + var(--dsh-content-font-delta, 0px));
	height: calc(14px + var(--dsh-content-font-delta, 0px));
}

/* Title */
.agy-tv-title {
	flex: none;
	font-size: var(--dsh-content-font-size-secondary, 13px);
	line-height: calc(24px + var(--dsh-content-font-delta, 0px));
	color: var(--dsw-alias-label-secondary, #334155);
	font-weight: 400;
}

/* Dot separator */
.agy-tv-sep {
	background: var(--dsw-alias-label-caption, #94a3b8);
	border-radius: 1px;
	flex: none;
	width: 2px;
	height: 2px;
	margin: 0 8px;
}

/* Summary */
.agy-tv-summary {
	text-overflow: ellipsis;
	white-space: nowrap;
	min-width: 0;
	font-size: var(--dsh-content-font-size-secondary, 13px);
	line-height: calc(24px + var(--dsh-content-font-delta, 0px));
	color: var(--dsw-alias-label-tertiary, #64748b);
	flex: auto;
	overflow: hidden;
}
.agy-tv-summary-err {
	color: var(--dsw-alias-state-error-primary, #dc2626);
}

/* File link button */
.agy-tv-file-link {
	text-overflow: ellipsis;
	white-space: nowrap;
	min-width: 0;
	font: inherit;
	text-align: left;
	font-size: var(--dsh-content-font-size-secondary, 13px);
	line-height: calc(24px + var(--dsh-content-font-delta, 0px));
	color: var(--dsw-alias-label-secondary, #334155);
	text-decoration: underline dotted;
	text-decoration-color: var(--dsw-alias-label-tertiary, #64748b);
	text-underline-offset: 3px;
	cursor: pointer;
	background: none;
	border: none;
	flex: 0 auto;
	margin: 0;
	padding: 0;
	text-decoration-thickness: 1px;
	overflow: hidden;
}
.agy-tv-file-link:hover {
	color: var(--dsw-alias-label-primary, #0f172a);
	text-decoration-color: currentColor;
}

/* Diff stat badge (+10 -2) */
.agy-tv-diff-stat {
	font-family: var(--ds-font-family-code, ui-monospace, monospace);
	font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 2px);
	color: var(--dsw-alias-label-caption, #94a3b8);
	margin-left: 10px;
	flex: none;
}

/* Preview text */
.agy-tv-preview {
	font-family: var(--ds-font-family-code, ui-monospace, monospace);
	font-size: 11px;
	color: var(--dsw-alias-label-caption, #94a3b8);
	margin-left: 8px;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	max-width: 35%;
	flex: none;
}

/* Body wrap */
.agy-tv-body-wrap {
	display: flex;
	flex-direction: column;
}

/* Card container */
.agy-tv-card {
	border: 0.5px solid var(--dsw-alias-border-l1, #e2e8f0);
	background: var(--dsw-alias-markdown-code-block, #f8fafc);
	font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
	font-size: 12px;
	line-height: 1.55;
	border-radius: 12px;
	margin: 4px 0 4px 4px;
	display: flex;
	flex-direction: column;
	overflow: hidden;
}

/* Card Header */
.agy-tv-card-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	padding: 8px 12px;
	background: var(--dsw-alias-markdown-code-block-banner, rgba(0, 0, 0, 0.02));
	border-bottom: 0.5px solid var(--dsw-alias-border-l2, #e2e8f0);
}
.agy-tv-card-header-left {
	display: flex;
	align-items: baseline;
	gap: 8px;
	min-width: 0;
	flex: 1;
	overflow: hidden;
}
.agy-tv-prompt-glyph {
	color: var(--dsw-alias-label-caption, #94a3b8);
	flex: none;
	font-weight: 700;
}
.agy-tv-card-cwd {
	color: var(--dsw-alias-label-tertiary, #64748b);
	flex: none;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.agy-tv-card-cmd {
	color: var(--dsw-alias-label-primary, #0f172a);
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: pre;
	font-weight: 600;
}
.agy-tv-card-path {
	color: var(--dsw-alias-label-primary, #0f172a);
	font-weight: 600;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

/* Copy button */
.agy-tv-copy-btn {
	display: inline-flex;
	align-items: center;
	gap: 4px;
	background: transparent;
	border: none;
	padding: 2px 6px;
	margin: 0;
	color: var(--dsw-alias-label-secondary, #334155);
	cursor: pointer;
	font-size: 11px;
	line-height: 16px;
	border-radius: 4px;
	transition: background-color 0.1s ease, color 0.1s ease;
	flex: none;
}
.agy-tv-copy-btn:hover {
	background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.05));
	color: var(--dsw-alias-label-primary, #0f172a);
}

/* Images carried inside a bridged tool's payload */
.agy-tv-card-images {
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	padding: 8px 14px 0;
}
.agy-tv-card-image {
	max-width: 100%;
	max-height: 240px;
	border-radius: 6px;
	border: 1px solid var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.12));
	object-fit: contain;
}

/* Card scrollable content */
.agy-tv-card-content {
	max-height: 260px;
	overflow-y: auto;
	overflow-x: auto;
	padding: 10px 14px;
	white-space: pre-wrap;
	word-break: break-word;
	color: var(--dsw-alias-label-secondary, #334155);
	scrollbar-width: thin;
	scrollbar-color: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.2)) transparent;
}
.agy-tv-card-content::-webkit-scrollbar {
	width: 6px;
	height: 6px;
}
.agy-tv-card-content::-webkit-scrollbar-thumb {
	background: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.18));
	border-radius: 6px;
	background-clip: padding-box;
}
.agy-tv-card-content::-webkit-scrollbar-track {
	background: transparent;
	margin: 6px 0;
}

/* Diff lines */
.agy-tv-diff-list {
	display: flex;
	flex-direction: column;
	padding: 6px 0;
	max-height: 280px;
	overflow-y: auto;
	overflow-x: auto;
	scrollbar-width: thin;
	scrollbar-color: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.2)) transparent;
}
.agy-tv-diff-list::-webkit-scrollbar {
	width: 6px;
	height: 6px;
}
.agy-tv-diff-list::-webkit-scrollbar-thumb {
	background: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.18));
	border-radius: 6px;
}
.agy-tv-diff-list::-webkit-scrollbar-track {
	background: transparent;
	margin: 4px 0;
}
.agy-tv-diff-line {
	display: flex;
	gap: 8px;
	padding: 0 12px;
	min-height: 20px;
	line-height: 20px;
	white-space: pre-wrap;
	word-break: break-word;
}
.agy-tv-diff-del {
	background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #dc2626) 10%, transparent);
	color: var(--dsw-alias-state-error-primary, #dc2626);
}
.agy-tv-diff-add {
	background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #059669) 10%, transparent);
	color: var(--dsw-alias-state-success-primary, #059669);
}
.agy-tv-diff-marker {
	flex: none;
	width: 14px;
	font-weight: 700;
	user-select: none;
}

/* Inspect button */
.agy-tv-inspect-btn {
	border: 0.5px solid var(--dsw-alias-border-l3, #cbd5e1);
	background: var(--dsw-alias-bg-base, #ffffff);
	color: var(--dsw-alias-label-secondary, #334155);
	cursor: pointer;
	opacity: 0;
	border-radius: 999px;
	align-self: flex-start;
	align-items: center;
	gap: 4px;
	margin: 4px 0 2px 4px;
	padding: 2px 8px;
	font-size: 11px;
	line-height: 16px;
	transition: opacity 0.1s;
	display: inline-flex;
}
.agy-tv-root:hover .agy-tv-inspect-btn,
.agy-tv-inspect-btn:focus-visible {
	opacity: 1;
}
.agy-tv-inspect-btn:hover {
	background: var(--dsw-alias-interactive-bg-hover-solid, #f1f5f9);
	color: var(--dsw-alias-label-primary, #0f172a);
}

/* Question Card Styles */
.agy-tv-question-wrap {
	padding: 10px 14px;
	display: flex;
	flex-direction: column;
	gap: 10px;
	font-family: inherit;
}
.agy-tv-q-item {
	display: flex;
	flex-direction: column;
	gap: 6px;
}
.agy-tv-q-prompt {
	font-size: 13px;
	font-weight: 600;
	color: var(--dsw-alias-label-primary, #0f172a);
}
.agy-tv-q-opts {
	display: flex;
	flex-direction: column;
	gap: 6px;
}
.agy-tv-q-opt {
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 6px 10px;
	border-radius: 6px;
	background: var(--dsw-alias-bg-l2, rgba(127, 127, 127, 0.08));
	border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.2));
	color: var(--dsw-alias-label-primary, #334155);
	cursor: pointer;
	text-align: left;
	font-size: 12.5px;
	transition: all 0.15s ease;
}
.agy-tv-q-opt:hover {
	background: var(--dsw-alias-bg-hover, rgba(127, 127, 127, 0.15));
	border-color: var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.35));
}
.agy-tv-q-opt.selected {
	background: rgba(16, 185, 129, 0.12);
	border-color: #10b981;
	color: #10b981;
}
.agy-tv-q-check {
	width: 14px;
	height: 14px;
	border: 1.5px solid currentColor;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
}
.agy-tv-q-check.radio {
	border-radius: 50%;
}
.agy-tv-q-check.checkbox {
	border-radius: 3px;
}
.agy-tv-q-check.checked:after {
	content: "";
	width: 6px;
	height: 6px;
	background: currentColor;
	border-radius: inherit;
}
.agy-tv-q-footer {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-top: 6px;
	border-top: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.15));
}
.agy-tv-q-insert-btn {
	padding: 5px 12px;
	border-radius: 6px;
	font-size: 12px;
	font-weight: 600;
	background: rgba(16, 185, 129, 0.15);
	border: 1px solid #10b981;
	color: #10b981;
	cursor: pointer;
	transition: all 0.15s ease;
}
.agy-tv-q-insert-btn:disabled {
	opacity: 0.4;
	cursor: not-allowed;
}
.agy-tv-q-insert-btn:not(:disabled):hover {
	background: #10b981;
	color: #fff;
}
.agy-tv-q-answered {
	font-size: 11px;
	color: var(--dsw-alias-label-tertiary, #888);
}

/* Image Card Styles */
.agy-tv-img-wrap {
	padding: 10px 14px;
	display: flex;
	flex-direction: column;
	gap: 8px;
}
.agy-tv-img-meta {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
}
.agy-tv-img-prompt {
	font-size: 12.5px;
	color: var(--dsw-alias-label-primary, #334155);
	font-style: italic;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.agy-tv-img-badges {
	display: flex;
	gap: 4px;
	flex-shrink: 0;
}
.agy-tv-img-badge {
	font-size: 11px;
	padding: 1px 6px;
	border-radius: 4px;
	background: var(--dsw-alias-bg-l2, rgba(127, 127, 127, 0.1));
	border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.2));
	color: var(--dsw-alias-label-secondary, #888);
}
.agy-tv-img-preview-box {
	max-height: 320px;
	overflow: hidden;
	border-radius: 6px;
	border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.2));
	display: flex;
	align-items: center;
	justify-content: center;
	background: repeating-conic-gradient(rgba(127,127,127,0.08) 0% 25%, transparent 0% 50%) 50% / 16px 16px;
	cursor: zoom-in;
}
.agy-tv-img-thumb {
	max-width: 100%;
	max-height: 320px;
	object-fit: contain;
}
`;
		const gDoc = globalThis.document;
		if (gDoc !== void 0 && gDoc !== null) {
			const styleId = "dsh-agy-link-toolview-css";
			if (gDoc.getElementById(styleId) === null) {
				const st = gDoc.createElement("style");
				st.id = styleId;
				st.textContent = ROW_CSS;
				const host = gDoc.head ?? gDoc.documentElement;
				if (host) host.appendChild(st);
			}
		}
		//#endregion
		//#region src/client/toolview/runtime.ts
		function react() {
			const mod = require("react");
			if (mod === void 0 || mod === null) throw new Error("dsh-agy-link toolview requires react at render time (browser host)");
			return mod;
		}
		function hx(type, props, ...children) {
			return react().createElement(type, props, ...children);
		}
		//#endregion
		//#region src/client/toolview/toggle.ts
		/** Cache user-expanded tool cards across TanStack Virtualizer remount cycles */
		const expandedToolBlockKeys = /* @__PURE__ */ new Set();
		/** Cache user-collapsed cards that default to expanded (e.g. step checklists). */
		const collapsedToolBlockKeys = /* @__PURE__ */ new Set();
		function useToggle(initial = false, key) {
			const R2 = react();
			const init = key ? initial ? !collapsedToolBlockKeys.has(key) : expandedToolBlockKeys.has(key) : initial;
			const [value, setValue] = R2.useState(init);
			const toggle = () => {
				setValue((prev) => {
					const next = !prev;
					if (key) {
						if (next) {
							expandedToolBlockKeys.add(key);
							collapsedToolBlockKeys.delete(key);
						} else {
							expandedToolBlockKeys.delete(key);
							collapsedToolBlockKeys.add(key);
						}
					}
					return next;
				});
			};
			return [value, toggle];
		}
		//#endregion
		//#region src/client/toolview/icons.ts
		function IconChevronDownOutline14(size = 14, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 14 14",
				fill: "none",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M11.8486 5.5L11.4238 5.92383L8.69727 8.65137C8.44157 8.90706 8.21562 9.13382 8.01172 9.29785C7.79912 9.46883 7.55595 9.61756 7.25 9.66602C7.08435 9.69222 6.91565 9.69222 6.75 9.66602C6.44405 9.61756 6.20088 9.46883 5.98828 9.29785C5.78438 9.13382 5.55843 8.90706 5.30273 8.65137L2.57617 5.92383L2.15137 5.5L3 4.65137L3.42383 5.07617L6.15137 7.80273C6.42595 8.07732 6.59876 8.24849 6.74023 8.3623C6.87291 8.46904 6.92272 8.47813 6.9375 8.48047C6.97895 8.48703 7.02105 8.48703 7.0625 8.48047C7.07728 8.47813 7.12709 8.46904 7.25977 8.3623C7.40124 8.24849 7.57405 8.07732 7.84863 7.80273L10.5762 5.07617L11 4.65137L11.8486 5.5Z",
				fill: "currentColor"
			}));
		}
		function IconApiOutline14(size = 14, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 14 14",
				fill: "none",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				transform: "translate(0.6689 1.073)",
				d: "M11.4818 5.57813C11.4818 4.45301 11.4807 3.66237 11.4075 3.05908C11.3359 2.46953 11.2024 2.13852 10.9939 1.89441C10.9247 1.81341 10.8493 1.73801 10.7683 1.66882C10.5242 1.46033 10.1932 1.32686 9.60364 1.25525C9.00034 1.18198 8.20974 1.18091 7.0846 1.18091L5.57813 1.18091C4.45301 1.18091 3.66238 1.18198 3.05908 1.25525C2.46953 1.32686 2.13852 1.46033 1.89441 1.66882C1.81341 1.73801 1.73801 1.81341 1.66882 1.89441C1.46033 2.13852 1.32686 2.46953 1.25525 3.05908C1.18198 3.66238 1.18091 4.45301 1.18091 5.57813L1.18091 6.2771C1.18091 7.40218 1.18197 8.19288 1.25525 8.79614C1.32687 9.38553 1.46036 9.71674 1.66882 9.96082C1.73797 10.0417 1.81347 10.1173 1.89441 10.1864C2.13851 10.3948 2.46965 10.5275 3.05908 10.5991C3.66238 10.6724 4.45298 10.6735 5.57813 10.6735L7.0846 10.6735C8.20977 10.6735 9.00033 10.6724 9.60364 10.5991C10.1931 10.5275 10.5242 10.3948 10.7683 10.1864C10.8493 10.1173 10.9247 10.0417 10.9939 9.96082C11.2024 9.71674 11.3358 9.38553 11.4075 8.79614C11.4808 8.19288 11.4818 7.40218 11.4818 6.2771L11.4818 5.57813ZM12.6627 6.2771C12.6627 7.37222 12.6637 8.247 12.5798 8.93799C12.4942 9.64284 12.3133 10.2359 11.8928 10.7282C11.7834 10.8562 11.6637 10.9751 11.5356 11.0845C11.0434 11.5049 10.4511 11.6867 9.74634 11.7723C9.05525 11.8563 8.17999 11.8552 7.0846 11.8552L5.57813 11.8552C4.48273 11.8552 3.60747 11.8563 2.91638 11.7723C2.21157 11.6867 1.61933 11.5049 1.12708 11.0845C0.99901 10.9751 0.879281 10.8562 0.769898 10.7282C0.349454 10.2359 0.168506 9.64284 0.0828864 8.93799C-0.00101964 8.247 4.88512e-07 7.37222 6.47206e-07 6.2771L6.47206e-07 5.57813C6.47206e-07 4.48273 -0.00106163 3.60747 0.0828864 2.91638C0.168502 2.21168 0.349594 1.61928 0.769898 1.12708C0.879302 0.998981 0.998981 0.879302 1.12708 0.769898C1.61928 0.349594 2.21168 0.168502 2.91638 0.0828864C3.60747 -0.00106163 4.48273 6.47206e-07 5.57813 6.47206e-07L7.0846 6.47206e-07C8.17999 6.47206e-07 9.05525 -0.00106163 9.74634 0.0828864C10.451 0.168505 11.0434 0.349587 11.5356 0.769898C11.6637 0.879302 11.7834 0.998981 11.8928 1.12708C12.3131 1.61928 12.4942 2.21169 12.5798 2.91638C12.6638 3.60747 12.6627 4.48273 12.6627 5.57813L12.6627 6.2771Z",
				fill: "currentColor"
			}), hx("path", {
				transform: "translate(0.6689 1.073)",
				d: "M6.02607 5.50955L6.44306 5.9274L3.84284 8.52762L3.425 8.11063L3.00715 7.69278L4.77253 5.9274L3.00715 4.16202L3.84284 3.32633L6.02607 5.50955Z",
				fill: "currentColor"
			}), hx("path", {
				transform: "translate(0.6689 1.073)",
				d: "M9.23789 7.35397L9.23789 8.53488L6.96238 8.53488L6.96238 7.35397L9.23789 7.35397Z",
				fill: "currentColor"
			}));
		}
		function IconEditOutline16(size = 14, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M9.94076 1.34942C10.7047 0.90231 11.6503 0.902415 12.4143 1.34942C12.7061 1.52015 12.9688 1.79118 13.3104 2.13284C13.6521 2.47448 13.9231 2.73721 14.0939 3.02894C14.5408 3.79294 14.5409 4.73856 14.0939 5.50251C13.9231 5.79415 13.652 6.05704 13.3104 6.39861L6.65932 13.0497C6.28068 13.4284 6.00695 13.7108 5.66543 13.9097C5.32391 14.1085 4.94315 14.2074 4.42705 14.3498L3.24394 14.6761C2.77527 14.8054 2.34538 14.9262 2.00131 14.9684C1.65196 15.0112 1.17964 15.0013 0.810764 14.6325C0.441921 14.2637 0.432107 13.7913 0.47486 13.442C0.517035 13.0979 0.6379 12.668 0.767181 12.1993L1.09352 11.0162C1.23588 10.5001 1.33481 10.1193 1.5336 9.77784C1.7325 9.43632 2.0149 9.1626 2.39355 8.78395L9.04466 2.13284C9.38625 1.79126 9.64911 1.52016 9.94076 1.34942ZM15.5427 14.8398H7.55223L8.96707 13.425H15.5427V14.8398ZM3.39382 9.78422C2.965 10.213 2.84244 10.3436 2.75709 10.49C2.67183 10.6366 2.61862 10.8079 2.45733 11.3925L2.13099 12.5756C2.00183 13.0439 1.92194 13.3419 1.88863 13.5536C2.10041 13.5204 2.39872 13.4416 2.86764 13.3123L4.05075 12.9859C4.63544 12.8246 4.80669 12.7715 4.95323 12.6862C5.09968 12.6008 5.23022 12.4783 5.65905 12.0494L10.721 6.98644L8.45577 4.72121L3.39382 9.78422ZM11.7 2.57079C11.3774 2.38198 10.9777 2.38198 10.6551 2.57079C10.5602 2.62647 10.4487 2.72931 10.0449 3.13311L9.45604 3.72094L11.7213 5.98617L12.3102 5.39833C12.7139 4.99457 12.8168 4.88307 12.8725 4.78818C13.0613 4.46561 13.0612 4.06585 12.8725 3.74326C12.8169 3.64827 12.7146 3.53752 12.3102 3.13311C11.9057 2.72863 11.795 2.6264 11.7 2.57079Z",
				fill: "currentColor"
			}));
		}
		function IconBrowseOutline16(size = 14, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M11.2426 4.80473V6.10551H4.75819V4.80473H11.2426Z",
				fill: "currentColor"
			}), hx("path", {
				d: "M9.40858 7.84478V9.14557H4.75819V7.84478H9.40858Z",
				fill: "currentColor"
			}), hx("path", {
				d: "M9.23438 0.546389C10.1941 0.546389 10.9683 0.544914 11.5859 0.611819C12.2161 0.680096 12.7634 0.825745 13.2393 1.17139C13.5172 1.3733 13.7619 1.61812 13.9639 1.896C14.3096 2.37183 14.4551 2.91922 14.5234 3.54932C14.5903 4.16686 14.5889 4.94133 14.5889 5.90088V10.0981C14.5889 11.0576 14.5903 11.8321 14.5234 12.4497C14.4552 13.0798 14.3094 13.6272 13.9639 14.103C13.7619 14.381 13.5172 14.6257 13.2393 14.8276C12.7633 15.1734 12.2163 15.3189 11.5859 15.3872C10.9683 15.4541 10.1942 15.4536 9.23438 15.4536H6.76563C5.80591 15.4536 5.03168 15.4541 4.41407 15.3872C3.78385 15.3189 3.23665 15.1734 2.76074 14.8276C2.48291 14.6257 2.23802 14.3809 2.03614 14.103C1.69066 13.6272 1.54483 13.0798 1.47657 12.4497C1.40973 11.8321 1.41114 11.0576 1.41114 10.0981V5.90088C1.41113 4.94132 1.40966 4.16686 1.47657 3.54932C1.54488 2.91921 1.69042 2.37184 2.03614 1.896C2.2381 1.61807 2.4828 1.37333 2.76074 1.17139C3.23665 0.825682 3.78386 0.680109 4.41407 0.611819C5.03168 0.544905 5.80591 0.546389 6.76563 0.546389H9.23438ZM6.76563 1.896C5.77586 1.896 5.0876 1.89738 4.55957 1.95459C4.0443 2.01043 3.76214 2.11349 3.55469 2.26416C3.39135 2.38284 3.24761 2.52662 3.12891 2.68994C2.97821 2.89736 2.8752 3.17967 2.81934 3.69483C2.76214 4.22279 2.76075 4.91131 2.76074 5.90088V10.0981C2.76074 11.0876 2.76221 11.7762 2.81934 12.3042C2.87516 12.8194 2.97829 13.1026 3.12891 13.3101C3.24754 13.4733 3.39147 13.6172 3.55469 13.7358C3.76213 13.8865 4.04438 13.9896 4.55957 14.0454C5.0876 14.1026 5.77586 14.103 6.76563 14.103H9.23438C10.2242 14.103 10.9124 14.1026 11.4404 14.0454C11.9556 13.9896 12.2379 13.8865 12.4453 13.7358C12.6086 13.6172 12.7525 13.4733 12.8711 13.3101C13.0217 13.1026 13.1248 12.8195 13.1807 12.3042C13.2378 11.7762 13.2393 11.0876 13.2393 10.0981V5.90088C13.2393 4.91131 13.2379 4.22279 13.1807 3.69483C13.1248 3.17969 13.0218 2.89736 12.8711 2.68994C12.7524 2.52667 12.6086 2.38281 12.4453 2.26416C12.2379 2.11355 11.9556 2.01041 11.4404 1.95459C10.9124 1.8974 10.2241 1.896 9.23438 1.896H6.76563Z",
				fill: "currentColor"
			}));
		}
		function IconSearchOutline16(size = 14, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M11.894845 6.647401C11.894845 3.725463 9.534486 1.356779 6.623219 1.35657C3.711786 1.35657 1.351635 3.725338 1.351635 6.647401C1.351843 9.569296 3.711911 11.938273 6.623219 11.938273C9.534361 11.938064 11.894637 9.569171 11.894845 6.647401ZM13.245462 6.647401C13.245254 10.317935 10.280401 13.293613 6.623219 13.293821C2.965871 13.293821 0.000204 10.31806 0 6.647401C0 2.976574 2.965746 0 6.623219 0C10.280526 0.000205 13.245462 2.9767 13.245462 6.647401Z",
				fill: "currentColor"
			}), hx("path", {
				d: "M16.000417 15.041079L15.044449 16.000433L11.530434 12.473588L12.486298 11.514234L16.000417 15.041079Z",
				fill: "currentColor"
			}));
		}
		function IconCodeOutline16(size = 14, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				fillRule: "evenodd",
				clipRule: "evenodd",
				d: "M12.3368 1.53569L11.931 4.43172H14.8086V5.79673H11.7404L11.1962 9.67859H14.2839V11.0436H11.0056L10.4994 14.6529L9.14873 14.4643L9.62731 11.0436H5.75876L5.25252 14.6529L3.90186 14.4643L4.38043 11.0436H1.69141V9.67859H4.57104L5.11417 5.79673H2.21609V4.43172H5.30581L5.73724 1.34713L7.08995 1.53569L6.68414 4.43172H10.5527L10.9841 1.34713L12.3368 1.53569ZM5.94937 9.67859H9.81791L10.361 5.79673H6.49353L5.94937 9.67859Z",
				fill: "currentColor"
			}));
		}
		function IconInspectOutline12(size = 12, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				style: {
					display: "inline-block",
					verticalAlign: "-1.5px",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M16 8L10.8571 12V10.552L14.1383 8L10.8571 5.448V4L16 8ZM5.14286 10.552L1.86171 8L5.14286 5.448V4L0 8L5.14286 12V10.552ZM9.02514 4L5.59657 12H6.84057L10.2691 4H9.02514Z",
				fill: "currentColor"
			}));
		}
		function IconCopyOutline16(size = 12, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				style: {
					display: "inline-block",
					verticalAlign: "-1.5px",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M6.14929 4.02032C7.11197 4.02032 7.87983 4.02016 8.49597 4.07598C9.12128 4.13269 9.65792 4.25188 10.1415 4.53106C10.7202 4.8653 11.2008 5.3459 11.535 5.92462C11.8142 6.40818 11.9334 6.94481 11.9901 7.57012C12.0459 8.18625 12.0458 8.95419 12.0458 9.9168C12.0458 10.8795 12.0459 11.6473 11.9901 12.2635C11.9334 12.8888 11.8142 13.4254 11.535 13.909C11.2008 14.4877 10.7202 14.9683 10.1415 15.3025C9.65792 15.5817 9.12128 15.7009 8.49597 15.7576C7.87984 15.8134 7.11196 15.8133 6.14929 15.8133C5.18667 15.8133 4.41874 15.8134 3.80261 15.7576C3.1773 15.7009 2.64067 15.5817 2.1571 15.3025C1.5784 14.9683 1.09778 14.4877 0.76355 13.909",
				fill: "currentColor"
			}));
		}
		function IconCheckOutline14(size = 12, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 14 14",
				fill: "none",
				style: {
					display: "inline-block",
					verticalAlign: "-1.5px",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M11.5635 4.58984L7.61426 9.07715C7.35154 9.37561 7.11346 9.64812 6.89453 9.84668C6.66593 10.054 6.38519 10.2506 6.01465 10.3164C5.82079 10.3508 5.62207 10.3529 5.42773 10.3213C5.0561 10.2609 4.77266 10.0674 4.54102 9.86328C4.31926 9.66791 4.07752 9.39911 3.81055 9.10449L2.44531 7.59863L3.55664 6.59082L4.92188 8.09766C5.21256 8.41844 5.38878 8.61191 5.53223 8.73828C5.61022 8.80699 5.65253 8.83192 5.66895 8.83984C5.69648 8.84429 5.72449 8.84467 5.75195 8.83984C5.72657 8.84451 5.75564 8.85422 5.88672 8.73535C6.02833 8.60692 6.20225 8.41088 6.48828 8.08594L10.4385 3.59961L11.5635 4.58984Z",
				fill: "currentColor"
			}));
		}
		function IconQuestionOutline16(size = 14, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M8 1C4.134 1 1 3.91 1 7.5c0 1.547.575 2.973 1.559 4.093L1.13 14.54a.5.5 0 00.627.63l3.238-1.079C5.875 14.316 6.91 14.5 8 14.5c3.866 0 7-2.91 7-6.5S11.866 1 8 1zm0 10.5a.75.75 0 110-1.5.75.75 0 010 1.5zm1.09-3.41c-.42.34-.59.54-.59.91H7.5v-.5c0-.66.36-1.12.82-1.48.44-.35.68-.61.68-1.02 0-.55-.45-1-1-1s-1 .45-1 1H6c0-1.1.9-2 2-2s2 .9 2 2c0 .73-.39 1.25-.91 1.67z",
				fill: "currentColor"
			}));
		}
		function IconImageOutline16(size = 14, className = "") {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, hx("path", {
				d: "M14 3H2a1 1 0 00-1 1v8a1 1 0 001 1h12a1 1 0 001-1V4a1 1 0 00-1-1zm-1 8H3l2.5-3.2 1.8 2.3 2.7-3.5L13 11zM5.5 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z",
				fill: "currentColor"
			}));
		}
		function glyph(size, className, ...paths) {
			return hx("svg", {
				width: size,
				height: size,
				className: className || void 0,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.5,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			}, ...paths);
		}
		function IconSwarm16(size = 14, className = "") {
			return glyph(size, className, hx("circle", {
				cx: 8,
				cy: 3.5,
				r: 1.7
			}), hx("circle", {
				cx: 3.5,
				cy: 12,
				r: 1.7
			}), hx("circle", {
				cx: 12.5,
				cy: 12,
				r: 1.7
			}), hx("path", { d: "M6.8 4.9L4.5 10.4M9.2 4.9L11.5 10.4M5.2 12h5.6" }));
		}
		function IconWorkflow16(size = 14, className = "") {
			return glyph(size, className, hx("rect", {
				x: 1.8,
				y: 2,
				width: 4.5,
				height: 3.5,
				rx: 1
			}), hx("rect", {
				x: 9.7,
				y: 2,
				width: 4.5,
				height: 3.5,
				rx: 1
			}), hx("rect", {
				x: 5.75,
				y: 10.5,
				width: 4.5,
				height: 3.5,
				rx: 1
			}), hx("path", { d: "M4 5.5V8h8V5.5M8 8v2.5" }));
		}
		function IconSchedule16(size = 14, className = "") {
			return glyph(size, className, hx("circle", {
				cx: 8,
				cy: 8,
				r: 5.8
			}), hx("path", { d: "M8 4.8V8l2.4 1.6" }));
		}
		function IconSubagent16(size = 14, className = "") {
			return glyph(size, className, hx("circle", {
				cx: 8,
				cy: 5.2,
				r: 2.5
			}), hx("path", { d: "M3.2 13.5c.6-2.4 2.3-3.6 4.8-3.6s4.2 1.2 4.8 3.6" }));
		}
		function IconBrowser16(size = 14, className = "") {
			return glyph(size, className, hx("circle", {
				cx: 8,
				cy: 8,
				r: 5.8
			}), hx("path", { d: "M2.4 8h11.2M8 2.2c1.7 1.6 2.5 3.6 2.5 5.8S9.7 12.2 8 13.8M8 2.2C6.3 3.8 5.5 5.8 5.5 8s.8 4.2 2.5 5.8" }));
		}
		function IconChecklist16(size = 14, className = "") {
			return glyph(size, className, hx("circle", {
				cx: 8,
				cy: 8,
				r: 5.8
			}), hx("path", { d: "M5.4 8.2l1.8 1.8 3.5-3.7" }));
		}
		function IconFocus16(size = 14, className = "") {
			return glyph(size, className, hx("circle", {
				cx: 8,
				cy: 8,
				r: 5.4
			}), hx("circle", {
				cx: 8,
				cy: 8,
				r: 1.9
			}), hx("path", { d: "M8 1.4v1.7M8 12.9v1.7M1.4 8h1.7M12.9 8h1.7" }));
		}
		function toolIconFor(kind, size = 14) {
			switch (kind) {
				case "terminal": return IconApiOutline14(size);
				case "diff":
				case "delete": return IconEditOutline16(size);
				case "read": return IconBrowseOutline16(size);
				case "search":
				case "list": return IconSearchOutline16(size);
				case "question": return IconQuestionOutline16(size);
				case "image": return IconImageOutline16(size);
				case "swarm": return IconSwarm16(size);
				case "workflow": return IconWorkflow16(size);
				case "schedule":
				case "task": return IconSchedule16(size);
				case "subagent": return IconSubagent16(size);
				case "browser": return IconBrowser16(size);
				case "checklist": return IconChecklist16(size);
				case "focus": return IconFocus16(size);
				default: return IconCodeOutline16(size);
			}
		}
		//#endregion
		//#region src/common/tool-output.ts
		/** Tools whose result body is a numbered file excerpt. */
		const READ_TOOLS$1 = /* @__PURE__ */ new Set([
			"read_file",
			"view_file",
			"read",
			"open_file",
			"view_image",
			"read_image"
		]);
		const STATUS_LINE = /^(?:created|completed|updated|started|queued|finished)\s+at:\s*\S/i;
		const EXIT_LINE = /^command exited with code\s+(\d+)\s*\.?$/i;
		const TIMEOUT_LINE = /^command timed out\b.*$/i;
		const TRUNCATED_LINE = /^the tool'?s output was truncated due to being too long/i;
		const TRUNCATED_PATH = /file:\/\/[^\s)]+/i;
		const PREVIEW_LINE = /^here is a preview\b.*$/i;
		const OUTPUT_LABEL = /^command output:\s*$/i;
		const READ_RANGE = /^showing lines?\s+\d+(?:\s*[-–]\s*\d+)?\s+of\s+\d+\s*$/i;
		const READ_GUTTER = /^(\d+): ?(.*)$/;
		/**
		* Strip agy's status envelope from a tool result.
		*
		* `tool` selects the read-specific cleanup (line-range header + gutter); pass
		* an empty string when the tool name is unknown.
		*/
		function cleanToolOutput(tool, text) {
			const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
			let exitCode;
			let truncated = false;
			let fullOutputPath;
			let i = 0;
			for (; i < lines.length; i++) {
				const trimmed = (lines[i] ?? "").trim();
				if (trimmed === "") continue;
				if (STATUS_LINE.test(trimmed)) continue;
				const exit = EXIT_LINE.exec(trimmed);
				if (exit !== null) {
					exitCode = Number.parseInt(exit[1] ?? "", 10);
					if (!Number.isFinite(exitCode)) exitCode = void 0;
					continue;
				}
				if (TIMEOUT_LINE.test(trimmed)) {
					exitCode = exitCode ?? 1;
					continue;
				}
				if (TRUNCATED_LINE.test(trimmed)) {
					truncated = true;
					const path = TRUNCATED_PATH.exec(trimmed);
					if (path !== null) fullOutputPath = path[0];
					continue;
				}
				if (PREVIEW_LINE.test(trimmed)) continue;
				if (OUTPUT_LABEL.test(trimmed)) continue;
				if (READ_TOOLS$1.has(tool) && READ_RANGE.test(trimmed)) continue;
				break;
			}
			let body = lines.slice(i).join("\n");
			if (READ_TOOLS$1.has(tool)) body = stripReadGutter(body);
			body = body.replace(/^[\n]+/, "").replace(/[\s\n]+$/, "");
			const notes = [];
			if (exitCode !== void 0 && exitCode !== 0) notes.push("[exit code " + exitCode + "]");
			if (truncated) {
				const where = fullOutputPath !== void 0 ? shortenFullOutputPath(fullOutputPath) : "";
				notes.push(where !== "" ? "[output truncated · full log: " + where + "]" : "[output truncated]");
			}
			if (notes.length > 0) body = body === "" ? notes.join("\n") : body + "\n\n" + notes.join("\n");
			return {
				body,
				...exitCode !== void 0 ? { exitCode } : {},
				truncated,
				...fullOutputPath !== void 0 ? { fullOutputPath } : {}
			};
		}
		/** Keep only the tail of the truncation path: it is a 200-char temp path. */
		function shortenFullOutputPath(uri) {
			const bare = uri.replace(/^file:\/\/\/?/, "").replace(/[.,;:]+$/, "");
			const steps = /\.system_generated[\\/](.+)$/i.exec(bare);
			if (steps !== null && steps[1] !== void 0) return steps[1].replace(/\\/g, "/");
			return bare.split(/[\\/]/).slice(-2).join("/");
		}
		/**
		* Remove agy's `N: ` line-number gutter from a read result.
		*
		* Only applied when the numbering is actually consecutive: the first non-blank
		* line must start the sequence and every following match must continue it, so a
		* file that merely contains `12: foo` lines is left untouched.
		*/
		function stripReadGutter(body) {
			const lines = body.split("\n");
			let start = -1;
			for (let i = 0; i < lines.length; i++) if ((lines[i] ?? "").trim() !== "") {
				start = i;
				break;
			}
			if (start < 0) return body;
			const first = READ_GUTTER.exec(lines[start] ?? "");
			if (first === null) return body;
			let expect = Number.parseInt(first[1] ?? "", 10);
			if (!Number.isFinite(expect) || expect < 1) return body;
			const out = lines.slice();
			let stripped = 0;
			for (let i = start; i < out.length; i++) {
				const line = out[i] ?? "";
				if (line.trim() === "") continue;
				const m = READ_GUTTER.exec(line);
				if (m === null || Number.parseInt(m[1] ?? "", 10) !== expect) break;
				out[i] = m[2] ?? "";
				expect += 1;
				stripped += 1;
			}
			return stripped >= 3 ? out.join("\n") : body;
		}
		//#endregion
		//#region src/client/scroll-guard.ts
		let isScrolling = false;
		let scrollTimer = null;
		let listenerAttached = false;
		const settleListeners = /* @__PURE__ */ new Set();
		/**
		* Listeners that must hear "the gesture ended" even while an overlay owns the
		* screen. Scanners must NOT run then (they would mutate the conversation behind
		* the overlay), but in-overlay work - e.g. delivering a status snapshot the poll
		* deferred during the scroll - is exactly what should resume.
		*/
		const idleListeners = /* @__PURE__ */ new Set();
		let overlaySuspended = false;
		let overlaySuspendRefs = 0;
		let scrollClassApplied = false;
		/**
		* Publish "a scroll gesture is active" to CSS while an overlay/console is open.
		*
		* Decorative animation (the quota shimmer, progress transitions) keeps the
		* compositor repainting its subtree every frame; under a moving scroller with a
		* rounded, shadowed panel that is the observable "scrolling the console flashes"
		* symptom. Toggling on <html> ONLY when a console/overlay is actually mounted
		* avoids pointless root class mutations (and style invalidation) while
		* scrolling the conversation timeline.
		*/
		function syncScrollClass(active) {
			if (typeof document === "undefined" || !document.documentElement) return;
			try {
				document.documentElement.classList.toggle("agy-scrolling", active);
				scrollClassApplied = active;
			} catch {}
		}
		function onScrollActivity() {
			if (!isScrolling) {
				isScrolling = true;
				if ((overlaySuspended || overlaySuspendRefs > 0) && !scrollClassApplied) syncScrollClass(true);
			}
			if (scrollTimer !== null) clearTimeout(scrollTimer);
			scrollTimer = setTimeout(() => {
				isScrolling = false;
				scrollTimer = null;
				if (scrollClassApplied) syncScrollClass(false);
				for (const fn of idleListeners) try {
					fn();
				} catch {}
				if (overlaySuspended || overlaySuspendRefs > 0) return;
				for (const fn of settleListeners) try {
					fn();
				} catch {}
			}, 150);
		}
		function isScrollActive() {
			return isScrolling;
		}
		/**
		* Suspend every overlay scanner while a modal/overlay owns the screen.
		*
		* Opening the Antigravity console must freeze the conversation behind it: any
		* DOM the scanners inject while the panel composites on top becomes visible
		* flashing, and the modal's own periodic re-renders keep waking the global
		* observers. On resume we fire the settle listeners once so scanners catch up
		* on anything that changed while they were held back.
		*/
		function setOverlaySuspended(active) {
			if (overlaySuspended === active) return;
			overlaySuspended = active;
			if (!active && overlaySuspendRefs === 0) {
				if (scrollClassApplied) syncScrollClass(false);
				for (const fn of settleListeners) try {
					fn();
				} catch {}
			}
		}
		/** Ref-counted suspend for mounted Settings views (e.g. DSH native Settings dialog). */
		function acquireOverlaySuspend() {
			overlaySuspendRefs += 1;
			let released = false;
			return () => {
				if (released) return;
				released = true;
				overlaySuspendRefs = Math.max(0, overlaySuspendRefs - 1);
				if (!overlaySuspended && overlaySuspendRefs === 0) {
					if (scrollClassApplied) syncScrollClass(false);
					for (const fn of settleListeners) try {
						fn();
					} catch {}
				}
			};
		}
		/**
		* The one predicate every overlay scanner should gate on: may I mutate the DOM
		* right now? False during an active scroll gesture AND while an overlay owns
		* the screen. Scanners must not act while this is true.
		*/
		function isInteractionLocked() {
			return isScrolling || overlaySuspended || overlaySuspendRefs > 0;
		}
		/** Register a callback to run once scrolling has settled. Returns an unregister function. */
		function onScrollSettle(fn) {
			ensureScrollListener();
			settleListeners.add(fn);
			return () => {
				settleListeners.delete(fn);
			};
		}
		function onScrollIdle(fn) {
			ensureScrollListener();
			idleListeners.add(fn);
			return () => {
				idleListeners.delete(fn);
			};
		}
		function ensureScrollListener() {
			if (typeof window === "undefined" || typeof window.addEventListener !== "function" || listenerAttached) return;
			listenerAttached = true;
			window.addEventListener("scroll", onScrollActivity, {
				passive: true,
				capture: true
			});
			window.addEventListener("wheel", onScrollActivity, {
				passive: true,
				capture: true
			});
			window.addEventListener("touchmove", onScrollActivity, {
				passive: true,
				capture: true
			});
		}
		function disposeScrollListener() {
			if (typeof window === "undefined" || typeof window.removeEventListener !== "function" || !listenerAttached) return;
			window.removeEventListener("scroll", onScrollActivity, true);
			window.removeEventListener("wheel", onScrollActivity, true);
			window.removeEventListener("touchmove", onScrollActivity, true);
			listenerAttached = false;
			if (scrollTimer !== null) {
				clearTimeout(scrollTimer);
				scrollTimer = null;
			}
			settleListeners.clear();
			idleListeners.clear();
			isScrolling = false;
			syncScrollClass(false);
			overlaySuspended = false;
			overlaySuspendRefs = 0;
		}
		//#endregion
		//#region src/client/dom-observer.ts
		const handlers = /* @__PURE__ */ new Set();
		const pendingReady = /* @__PURE__ */ new Set();
		let sharedObserver = null;
		let observedBody = null;
		let readyBound = false;
		function attachObserver() {
			if (handlers.size === 0) return;
			if (typeof MutationObserver !== "function" || typeof document === "undefined" || !document.body) return;
			if (sharedObserver !== null && observedBody === document.body) return;
			if (sharedObserver !== null) {
				sharedObserver.disconnect();
				sharedObserver = null;
				observedBody = null;
			}
			const observer = new MutationObserver((mutations) => {
				if (isInteractionLocked()) return;
				for (const fn of [...handlers]) try {
					fn(mutations);
				} catch {}
			});
			try {
				observer.observe(document.body, {
					childList: true,
					subtree: true
				});
				sharedObserver = observer;
				observedBody = document.body;
			} catch {}
		}
		function unbindReady() {
			if (!readyBound) return;
			readyBound = false;
			if (typeof document !== "undefined") document.removeEventListener?.("DOMContentLoaded", flushReady);
			if (typeof window !== "undefined") window.removeEventListener?.("DOMContentLoaded", flushReady);
		}
		function flushReady() {
			unbindReady();
			attachObserver();
			for (const fn of [...pendingReady]) {
				pendingReady.delete(fn);
				if (handlers.size === 0) continue;
				try {
					fn();
				} catch {}
			}
		}
		function bindReady() {
			if (readyBound) return;
			readyBound = true;
			if (typeof document !== "undefined") document.addEventListener?.("DOMContentLoaded", flushReady, { once: true });
			if (typeof window !== "undefined") window.addEventListener?.("DOMContentLoaded", flushReady, { once: true });
		}
		/** Subscribe to shared document.body childList+subtree mutations. */
		function observeBodyMutations(handler, onReady, opts) {
			if (typeof document === "undefined") return () => {};
			handlers.add(handler);
			let readyHook = onReady ?? null;
			let disposed = false;
			const deferWhileLoading = opts?.deferWhileLoading !== false;
			if (!document.body || deferWhileLoading && document.readyState === "loading") {
				if (readyHook !== null) pendingReady.add(readyHook);
				bindReady();
			} else {
				attachObserver();
				if (readyHook !== null) {
					const run = readyHook;
					readyHook = null;
					run();
				}
			}
			return () => {
				if (disposed) return;
				disposed = true;
				handlers.delete(handler);
				if (readyHook !== null) {
					pendingReady.delete(readyHook);
					readyHook = null;
				}
				if (handlers.size === 0) {
					unbindReady();
					if (sharedObserver !== null) {
						sharedObserver.disconnect();
						sharedObserver = null;
						observedBody = null;
					}
				}
			};
		}
		//#endregion
		//#region src/client/i18n-bridge.ts
		/** Fill `{name}` placeholders in a template. */
		function fillTemplate(template, params) {
			return template.replace(/\{(\w+)\}/g, (_, name) => String(params?.[name] ?? ""));
		}
		let active = null;
		/**
		* Bind the plugin's locale service. Safe to call more than once (a plugin
		* reload replaces the binding), and tolerant of a host without `locale`.
		*/
		function bindTranslator(ctx) {
			try {
				const bound = (ctx?.locale)?.bind?.(NS);
				active = typeof bound === "function" ? bound : null;
			} catch {
				active = null;
			}
		}
		/**
		* Translate a key, falling back to `fallback` (English) when no locale service is
		* bound or the key is missing. The fallback is the source of truth for copy that
		* must never render as a bare key.
		*/
		function translateOr(key, fallback, params) {
			if (active !== null) try {
				const value = active(key, params);
				if (typeof value === "string" && value !== "" && value !== key) return value;
			} catch {}
			return fillTemplate(fallback, params);
		}
		//#endregion
		//#region src/common/timeouts.ts
		/** Status poll: keep the console responsive, never stack polls. */
		const STATUS_TIMEOUT_MS = 5e3;
		/** A write (sync / config / auth): the busy flag must always clear. */
		const WRITE_TIMEOUT_MS = 2e4;
		//#endregion
		//#region src/client/api.ts
		const win$1 = globalThis;
		const base$1 = win$1.location?.origin ?? "";
		const PLUGIN_BASE = "/plugins/agy-link";
		/** One AbortSignal.timeout helper, shared by writes and the status poll. */
		function timedSignal(ms) {
			if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") return AbortSignal.timeout(ms);
		}
		async function postJson(path, body, timeoutMs = WRITE_TIMEOUT_MS) {
			try {
				const init = {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(body)
				};
				const signal = timedSignal(timeoutMs);
				if (signal !== void 0) init.signal = signal;
				const res = await win$1.fetch?.(base$1 + path, init);
				if (!res) return null;
				try {
					const payload = await res.json();
					if (!res.ok && payload !== null && typeof payload === "object") return {
						ok: false,
						...payload
					};
					return payload;
				} catch {
					return { ok: res.ok };
				}
			} catch {
				return null;
			}
		}
		async function getJson(path) {
			try {
				const init = {};
				const signal = timedSignal(STATUS_TIMEOUT_MS);
				if (signal !== void 0) init.signal = signal;
				const res = await win$1.fetch?.(base$1 + path, init);
				if (!res || !res.ok) return null;
				return await res.json();
			} catch {
				return null;
			}
		}
		/** Small typed endpoint helper for the account-pool actions. */
		function postPool(action, body = {}, timeoutMs) {
			return postJson(`${PLUGIN_BASE}/pool/${action}`, body, timeoutMs ?? (action === "warmup" ? 9e4 : 2e4));
		}
		/** The shared config-write helper (same /config endpoint the toggles use). */
		function postConfig(key, value) {
			return postJson(`${PLUGIN_BASE}/config`, {
				key,
				value
			});
		}
		//#endregion
		//#region src/client/images/media.ts
		let builtInMediaPreviewOnlyFlag = false;
		function setBuiltInMediaPreviewOnly(enabled) {
			builtInMediaPreviewOnlyFlag = enabled === true;
		}
		/**
		* True when the DSH client is loaded in a remote browser (e.g. Cloudflare
		* Tunnel or LAN host) rather than the local desktop app / loopback origin.
		*/
		function isRemoteClient() {
			if (typeof window === "undefined" || !window.location) return false;
			const protocol = (window.location.protocol || "").toLowerCase();
			if (protocol === "file:" || protocol === "dsh-app:" || protocol === "app:" || protocol === "vscode-webview:") return false;
			const host = (window.location.hostname || "").toLowerCase();
			if (!host || host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]") return false;
			return true;
		}
		/**
		* True when media previews must stay entirely inside DSH (no host OS Open /
		* Reveal launches). Automatically enforced for remote browsers and optionally
		* toggled on locally via `builtInMediaPreviewOnly`.
		*/
		function shouldUseBuiltInMediaOnly() {
			return isRemoteClient() || builtInMediaPreviewOnlyFlag;
		}
		function getOrigin() {
			if (typeof window !== "undefined" && window.location?.origin) {
				const o = window.location.origin;
				if (o === "null" || o === "file://") return "";
				return o;
			}
			return "";
		}
		/** Check if a string is a remote web URL */
		function isRemoteUrl(url) {
			return /^https?:\/\//i.test(url.trim());
		}
		/** Build media URL from path */
		function buildMediaUrl(rawPath, opts) {
			const p = rawPath.trim();
			if (isRemoteUrl(p)) return p;
			const origin = getOrigin();
			const params = [`path=${encodeURIComponent(p)}`];
			if (opts?.compat) params.push("compat=1");
			if (opts?.download) params.push("download=1");
			if (opts?.raw) params.push("raw=1");
			return `${origin}/plugins/agy-link/media?${params.join("&")}`;
		}
		/** Check if a URL or path is an image */
		function isImageFile(pathOrUrl) {
			if (!pathOrUrl || typeof pathOrUrl !== "string") return false;
			const clean = pathOrUrl.split(/[?#]/)[0] ?? "";
			return /\.(png|jpe?g|webp|gif|svg|bmp|ico|avif|tiff?|heic|heif)$/i.test(clean);
		}
		/** Check if a URL or path is a video */
		function isVideoFile(pathOrUrl) {
			if (!pathOrUrl || typeof pathOrUrl !== "string") return false;
			const clean = pathOrUrl.split(/[?#]/)[0] ?? "";
			return /\.(mp4|m4v|webm|mov|mkv|ogv|avi|flv|wmv)$/i.test(clean);
		}
		/** Check if a URL or path is an audio file */
		function isAudioFile(pathOrUrl) {
			if (!pathOrUrl || typeof pathOrUrl !== "string") return false;
			const clean = pathOrUrl.split(/[?#]/)[0] ?? "";
			return /\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i.test(clean);
		}
		/** Check if a URL or path represents a local file or relative path */
		function isLocalFilePath(pathOrUrl) {
			if (!pathOrUrl || typeof pathOrUrl !== "string") return false;
			const trimmed = pathOrUrl.trim();
			if (trimmed.startsWith("file://")) return true;
			if (/^[A-Za-z]:[\\/]/.test(trimmed)) return true;
			if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
			if (trimmed.startsWith("\\\\")) return true;
			if (isRemoteUrl(trimmed) || trimmed.startsWith("#") || trimmed.startsWith("mailto:") || trimmed.startsWith("javascript:")) return false;
			const clean = trimmed.split(/[?#]/)[0] ?? "";
			return /\.[a-zA-Z0-9]{1,8}$/.test(clean);
		}
		/** Trigger a browser download of the original file (safe in both local & remote browsers). */
		function triggerBrowserDownload(rawPath, fileName) {
			if (typeof document === "undefined" || !rawPath.trim()) return;
			const a = document.createElement("a");
			a.href = buildMediaUrl(rawPath, { download: true });
			a.download = fileName || rawPath.split(/[?#]/)[0]?.split(/[/\\]/).pop() || "download";
			a.rel = "noopener";
			a.style.display = "none";
			(document.body ?? document.documentElement)?.appendChild(a);
			a.click();
			a.remove();
		}
		/**
		* Probe why a `<video>`, `<audio>`, or `<img>` element failed to load by issuing
		* a lightweight HEAD request and translating the HTTP status or codec cause.
		*/
		async function probeMediaError(url) {
			const fallback = translateOr("lightbox.unavailableHint", "The file may still be generating, may have moved, or needs an external app.");
			if (typeof fetch !== "function" || !url) return fallback;
			try {
				const signal = timedSignal(WRITE_TIMEOUT_MS);
				const res = await fetch(url, {
					method: "HEAD",
					...signal ? { signal } : {}
				});
				if (res.status === 401) return translateOr("lightbox.errAuth", "Authentication required (HTTP 401): reload DSH and sign in again.");
				if (res.status === 403) return translateOr("lightbox.errForbidden", "Access denied (HTTP 403): path is outside allowed workspace roots or blocked by origin policy.");
				if (res.status === 404) return translateOr("lightbox.errNotFound", "File not found (HTTP 404): it may still be generating or was moved.");
				if (res.status >= 500) return translateOr("lightbox.errServer", "Server failed to read or transcode the media (HTTP {status}).", { status: res.status });
				if (res.ok) return translateOr("lightbox.errCodec", "This browser cannot decode the video codec directly. Try downloading the original file.");
				return fallback;
			} catch {
				return fallback;
			}
		}
		/** Open a file in the host OS default app or reveal in Finder / Explorer */
		async function openInSystem(rawPath, reveal = false) {
			try {
				const url = `${getOrigin()}/plugins/agy-link/open?path=${encodeURIComponent(rawPath.trim())}${reveal ? "&reveal=1" : ""}`;
				const signal = timedSignal(WRITE_TIMEOUT_MS);
				const res = await fetch(url, {
					method: "POST",
					...signal ? { signal } : {}
				});
				if (!res.ok) return {
					ok: false,
					error: (await res.json().catch(() => ({})))?.error ?? `HTTP ${res.status}`
				};
				return await res.json();
			} catch (err) {
				return {
					ok: false,
					error: String(err)
				};
			}
		}
		//#endregion
		//#region src/client/images/styles.ts
		const IMAGE_CSS = `
.agy-image-card {
  display: inline-flex;
  flex-direction: column;
  margin: 6px 0;
  max-width: 100%;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.25));
  background: var(--dsw-alias-bg-l1, rgba(255, 255, 255, 0.03));
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  vertical-align: middle;
}

.agy-image-card:hover {
  border-color: var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.45));
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
}

.agy-image-thumb-wrap {
  position: relative;
  overflow: hidden;
  max-height: 480px;
  cursor: zoom-in;
  display: flex;
  align-items: center;
  justify-content: center;
  background: repeating-conic-gradient(rgba(127,127,127,0.08) 0% 25%, transparent 0% 50%) 50% / 16px 16px;
}

.agy-image-thumb {
  display: block;
  max-width: 100%;
  max-height: 480px;
  height: auto;
  object-fit: contain;
  transition: transform 0.2s ease;
}

.agy-image-card:hover .agy-image-thumb {
  transform: scale(1.015);
}

.agy-image-caption {
  padding: 6px 10px;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary, #aaa);
  background: var(--dsw-alias-bg-l2, rgba(127, 127, 127, 0.08));
  border-top: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.15));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.agy-image-link-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: 6px;
  padding: 1px 8px;
  height: 20px;
  line-height: 1;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 500;
  vertical-align: middle;
  color: #60a5fa;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.28);
  cursor: pointer;
  text-decoration: none;
  user-select: none;
  white-space: nowrap;
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.agy-image-link-chip:hover {
  background: rgba(59, 130, 246, 0.22);
  border-color: rgba(59, 130, 246, 0.5);
  color: #93c5fd;
  transform: translateY(-0.5px);
  box-shadow: 0 2px 10px rgba(59, 130, 246, 0.25);
}

.agy-image-link-chip:active {
  transform: translateY(0.5px);
}

.agy-chip-video {
  color: #a855f7;
  background: rgba(168, 85, 247, 0.1);
  border-color: rgba(168, 85, 247, 0.28);
}
.agy-chip-video:hover {
  background: rgba(168, 85, 247, 0.22);
  border-color: rgba(168, 85, 247, 0.5);
  color: #c084fc;
  box-shadow: 0 2px 10px rgba(168, 85, 247, 0.25);
}

.agy-image-chip-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.agy-image-chip-text {
  font-size: 11px;
  line-height: 1;
  letter-spacing: 0.2px;
}

/* Lightbox Modal */
.agy-lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 999999;
  background: rgba(6, 8, 15, 0.94);
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  user-select: none;
  opacity: 0;
  transition: opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.agy-lightbox-backdrop.open {
  opacity: 1;
}

.agy-lightbox-header {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(20, 24, 38, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 9999px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05);
  z-index: 10;
  color: #f8fafc;
  max-width: 92vw;
  box-sizing: border-box;
}

.agy-lightbox-title {
  font-size: 12px;
  font-weight: 500;
  color: #e2e8f0;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  letter-spacing: 0.2px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.agy-lightbox-tag {
  display: inline-block;
  padding: 1px 6px;
  font-size: 9.5px;
  font-weight: 600;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  color: #94a3b8;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.agy-lightbox-divider {
  width: 1px;
  height: 16px;
  background: rgba(255, 255, 255, 0.14);
  margin: 0 4px;
  flex-shrink: 0;
}

.agy-lightbox-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.agy-lightbox-btn {
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #cbd5e1;
  border-radius: 9999px;
  padding: 0 10px;
  height: 28px;
  cursor: pointer;
  font-size: 11.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
  outline: none;
}

.agy-lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.25);
  color: #ffffff;
  transform: translateY(-0.5px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.agy-lightbox-btn:active {
  transform: translateY(0.5px);
}

.agy-lightbox-btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.agy-lightbox-btn-close {
  background: rgba(239, 68, 68, 0.15);
  border-color: rgba(239, 68, 68, 0.3);
  color: #fca5a5;
  margin-left: 2px;
}

.agy-lightbox-btn-close:hover {
  background: rgba(239, 68, 68, 0.3);
  border-color: rgba(239, 68, 68, 0.5);
  color: #ffffff;
}

.agy-lightbox-hints {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  color: rgba(255, 255, 255, 0.65);
  background: rgba(15, 23, 42, 0.9);
  padding: 4px 14px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  letter-spacing: 0.2px;
  pointer-events: none;
  user-select: none;
  z-index: 5;
}

.agy-lightbox-video {
  max-width: 90vw;
  max-height: 82vh;
  border-radius: 12px;
  box-shadow: 0 25px 60px -10px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.12);
  background: #000;
  outline: none;
  display: block;
}

.agy-toast {
  position: fixed;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%) translateY(16px);
  background: rgba(20, 24, 38, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #f8fafc;
  padding: 8px 18px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
  opacity: 0;
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
  z-index: 1000000;
  display: flex;
  align-items: center;
  gap: 8px;
}

.agy-toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.agy-lightbox-body {
  flex: 1;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
}

.agy-lightbox-body.grabbing {
  cursor: grabbing;
}

.agy-lightbox-img-wrap {
  position: relative;
  transform-origin: center center;
  transition: transform 0.05s ease-out;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 92vw;
  max-height: 86vh;
  border-radius: 8px;
  box-shadow: 0 25px 60px -10px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.12);
  background: repeating-conic-gradient(rgba(255, 255, 255, 0.07) 0% 25%, rgba(0, 0, 0, 0.18) 0% 50%) 50% / 20px 20px;
}

.agy-lightbox-img {
  max-width: 90vw;
  max-height: 84vh;
  object-fit: contain;
  display: block;
  border-radius: 8px;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

.agy-lightbox-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  gap: 12px;
  color: #94a3b8;
  font-size: 13px;
}

.agy-lightbox-spinner-ring {
  width: 32px;
  height: 32px;
  border: 3px solid rgba(255, 255, 255, 0.15);
  border-top-color: #38bdf8;
  border-radius: 50%;
  animation: agySpin 0.8s linear infinite;
}

@keyframes agySpin {
  to { transform: rotate(360deg); }
}

.agy-lightbox-error-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 36px 28px;
  max-width: 460px;
  text-align: center;
  background: rgba(24, 24, 30, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
  user-select: text;
}

.agy-lightbox-error-icon {
  font-size: 32px;
  margin-bottom: 12px;
  opacity: 0.85;
}

.agy-lightbox-error-title {
  font-size: 15px;
  font-weight: 600;
  color: #f8fafc;
  margin-bottom: 8px;
}

.agy-lightbox-error-desc {
  font-size: 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #cbd5e1;
  background: rgba(0, 0, 0, 0.45);
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  word-break: break-all;
  margin-bottom: 12px;
  max-width: 100%;
}

.agy-lightbox-error-hint {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.5;
}

.agy-chip-audio {
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.28);
}
.agy-chip-audio:hover {
  background: rgba(16, 185, 129, 0.22);
  border-color: rgba(16, 185, 129, 0.5);
  color: #34d399;
}
.agy-audio-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 6px 0;
  padding: 8px 10px;
  max-width: 420px;
  border-radius: 10px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.25));
  background: var(--dsw-alias-markdown-code-block, rgba(127, 127, 127, 0.06));
}
.agy-audio-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.agy-audio-card-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #334155);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.agy-audio-card-open,
.agy-audio-card-btn {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 4px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.25));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #64748b);
  cursor: pointer;
}
.agy-audio-card-open:hover,
.agy-audio-card-btn:hover {
  color: var(--dsw-alias-label-primary, #0f172a);
}
.agy-audio-player {
  width: 100%;
  height: 34px;
}
.agy-audio-card-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.agy-audio-card-err {
  font-size: 11px;
  color: #f87171;
  line-height: 1.4;
}
.agy-sidebar-media {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background: var(--dsw-alias-bg-l0, transparent);
  color: var(--dsw-alias-label-primary, #e2e8f0);
}
.agy-sidebar-media-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.2));
  flex-shrink: 0;
}
.agy-sidebar-media-name {
  font-size: 12px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.agy-sidebar-media-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.agy-sidebar-media-btn {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.3));
  background: var(--dsw-alias-bg-l2, rgba(127, 127, 127, 0.08));
  color: var(--dsw-alias-label-primary, inherit);
  cursor: pointer;
}
.agy-sidebar-media-btn:hover {
  border-color: var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.5));
}
.agy-sidebar-media-stage {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px;
  gap: 12px;
}
.agy-sidebar-media-video {
  max-width: 100%;
  max-height: 100%;
  border-radius: 8px;
  background: #000;
  outline: none;
}
.agy-sidebar-media-audio {
  width: 100%;
  max-width: 480px;
}
.agy-sidebar-media-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 6px;
}
.agy-sidebar-media-status {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #94a3b8);
}
.agy-sidebar-media-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  max-width: 380px;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid rgba(248, 113, 113, 0.3);
  background: rgba(248, 113, 113, 0.08);
}
.agy-sidebar-media-error-title {
  font-size: 13px;
  font-weight: 600;
  color: #f87171;
}
.agy-sidebar-media-error-detail {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #cbd5e1);
  line-height: 1.5;
}
.agy-sidebar-media-error-actions {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}
`;
		function injectStyles$6() {
			if (typeof document === "undefined") return;
			const styleId = "dsh-agy-link-images-css";
			if (document.getElementById(styleId) === null) {
				const st = document.createElement("style");
				st.id = styleId;
				st.textContent = IMAGE_CSS;
				const host = document.head ?? document.documentElement;
				if (host) host.appendChild(st);
			}
		}
		//#endregion
		//#region src/client/images/clipboard.ts
		function canvasToPngBlob(source, width, height) {
			if (typeof document === "undefined") return Promise.reject(/* @__PURE__ */ new Error("Document unavailable"));
			const canvas = document.createElement("canvas");
			canvas.width = width;
			canvas.height = height;
			const ctx = canvas.getContext("2d");
			if (!ctx) return Promise.reject(/* @__PURE__ */ new Error("Canvas 2D context unavailable"));
			ctx.drawImage(source, 0, 0, width, height);
			return new Promise((resolve, reject) => {
				canvas.toBlob((out) => {
					if (out) resolve(out);
					else reject(/* @__PURE__ */ new Error("PNG encoding failed"));
				}, "image/png");
			});
		}
		async function rasterizeBlobToPng(blob, imgEl) {
			if (imgEl && imgEl.complete && imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) try {
				return await canvasToPngBlob(imgEl, imgEl.naturalWidth, imgEl.naturalHeight);
			} catch {}
			if (typeof createImageBitmap === "function") {
				const bitmap = await createImageBitmap(blob);
				try {
					return await canvasToPngBlob(bitmap, bitmap.width, bitmap.height);
				} finally {
					bitmap.close?.();
				}
			}
			if (typeof Image === "undefined" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") throw new Error("Image decoding unavailable");
			const objectUrl = URL.createObjectURL(blob);
			try {
				const decoded = await new Promise((resolve, reject) => {
					const el = new Image();
					el.onload = () => resolve(el);
					el.onerror = () => reject(/* @__PURE__ */ new Error("Image decode failed"));
					el.src = objectUrl;
				});
				const w = decoded.naturalWidth || decoded.width;
				const h = decoded.naturalHeight || decoded.height;
				if (w <= 0 || h <= 0) throw new Error("Empty image dimensions");
				return await canvasToPngBlob(decoded, w, h);
			} finally {
				URL.revokeObjectURL?.(objectUrl);
			}
		}
		/**
		* Copy an image URL (same-origin media route or remote) to the OS clipboard as
		* `image/png`. Never throws; returns `{ ok, error }` for toast feedback.
		*/
		async function copyImageToClipboard(src, imgEl) {
			if (typeof navigator === "undefined" || typeof navigator.clipboard?.write !== "function" || typeof ClipboardItem === "undefined") return {
				ok: false,
				error: "Clipboard image API unavailable"
			};
			try {
				const res = await fetch(src);
				if (!res.ok) return {
					ok: false,
					error: `HTTP ${res.status}`
				};
				const rawBlob = await res.blob();
				const pngBlob = (rawBlob.type || "").toLowerCase() === "image/png" ? rawBlob : await rasterizeBlobToPng(rawBlob, imgEl);
				await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob })]);
				return { ok: true };
			} catch (err) {
				return {
					ok: false,
					error: err instanceof Error ? err.message : String(err)
				};
			}
		}
		//#endregion
		//#region src/client/images/lightbox.ts
		let lightboxOverlay = null;
		let activeLightboxCleanup = null;
		let currentLightboxImg = null;
		let lightboxScale = 1;
		let lightboxTranslateX = 0;
		let lightboxTranslateY = 0;
		let isDraggingLightbox = false;
		let dragStartX = 0;
		let dragStartY = 0;
		let sidebarOpener = null;
		let sidebarAvailability = null;
		function setLightboxSidebarOpener(openFn, canOpenFn) {
			sidebarOpener = openFn;
			sidebarAvailability = canOpenFn ?? null;
		}
		function canOpenLightboxSidebar() {
			return sidebarOpener !== null && (sidebarAvailability ? sidebarAvailability() : true);
		}
		function openLightboxSidebar(rawPath) {
			return sidebarOpener ? sidebarOpener(rawPath) : false;
		}
		function showToast(message, duration = 2200) {
			if (typeof document === "undefined") return;
			const existing = document.querySelector(".agy-toast");
			if (existing) existing.remove();
			const toast = document.createElement("div");
			toast.className = "agy-toast";
			toast.innerHTML = "<svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"></polyline></svg>";
			const label = document.createElement("span");
			label.textContent = message;
			toast.appendChild(label);
			document.body.appendChild(toast);
			requestAnimationFrame(() => toast.classList.add("show"));
			setTimeout(() => {
				toast.classList.remove("show");
				setTimeout(() => toast.remove(), 250);
			}, duration);
		}
		function createActionButtons(rawPath, isVideo, callbacks) {
			const actions = document.createElement("div");
			actions.className = "agy-lightbox-actions";
			let flashCopyImageCopied = () => {};
			if (!isVideo) {
				const btnZoomIn = document.createElement("button");
				btnZoomIn.className = "agy-lightbox-btn";
				btnZoomIn.title = translateOr("lightbox.zoomIn", "Zoom in");
				btnZoomIn.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"></line><line x1=\"11\" y1=\"8\" x2=\"11\" y2=\"14\"></line><line x1=\"8\" y1=\"11\" x2=\"14\" y2=\"11\"></line></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.zoomInChip", "Zoom in") + "</span><span style=\"display:none\">🔍+</span>";
				btnZoomIn.onclick = (e) => {
					e.stopPropagation();
					callbacks.onZoomIn();
				};
				const btnZoomOut = document.createElement("button");
				btnZoomOut.className = "agy-lightbox-btn";
				btnZoomOut.title = translateOr("lightbox.zoomOut", "Zoom out");
				btnZoomOut.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"></line><line x1=\"8\" y1=\"11\" x2=\"14\" y2=\"11\"></line></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.zoomOutChip", "Zoom out") + "</span><span style=\"display:none\">🔍-</span>";
				btnZoomOut.onclick = (e) => {
					e.stopPropagation();
					callbacks.onZoomOut();
				};
				const btnReset = document.createElement("button");
				btnReset.className = "agy-lightbox-btn";
				btnReset.title = translateOr("lightbox.reset", "Actual size (1:1)");
				btnReset.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3\"></path></svg></span><span class=\"agy-btn-text\">1:1</span>";
				btnReset.onclick = (e) => {
					e.stopPropagation();
					callbacks.onReset();
				};
				const copyImgMarkup = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"></circle><polyline points=\"21 15 16 10 5 21\"></polyline></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.copyImageChip", "Copy image") + "</span>";
				const btnCopyImage = document.createElement("button");
				btnCopyImage.className = "agy-lightbox-btn";
				btnCopyImage.dataset.agyAction = "copy-image";
				btnCopyImage.title = translateOr("lightbox.copyImage", "Copy image to clipboard (Ctrl/Cmd+C)");
				btnCopyImage.innerHTML = copyImgMarkup;
				let copyResetTimer = null;
				flashCopyImageCopied = () => {
					if (copyResetTimer) clearTimeout(copyResetTimer);
					btnCopyImage.innerHTML = "<span class=\"agy-btn-text\">" + translateOr("lightbox.copiedChip", "✓ Copied") + "</span>";
					copyResetTimer = setTimeout(() => {
						btnCopyImage.innerHTML = copyImgMarkup;
						copyResetTimer = null;
					}, 1500);
				};
				btnCopyImage.onclick = (e) => {
					e.stopPropagation();
					callbacks.onCopyImage();
				};
				actions.appendChild(btnZoomIn);
				actions.appendChild(btnZoomOut);
				actions.appendChild(btnReset);
				actions.appendChild(btnCopyImage);
			}
			if (rawPath) {
				const builtInOnly = shouldUseBuiltInMediaOnly();
				if (canOpenLightboxSidebar()) {
					const btnSidebar = document.createElement("button");
					btnSidebar.className = "agy-lightbox-btn";
					btnSidebar.dataset.agyAction = "sidebar";
					btnSidebar.title = translateOr("lightbox.sidebarTitle", "Open in the DSH right sidebar");
					btnSidebar.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect><line x1=\"15\" y1=\"3\" x2=\"15\" y2=\"21\"></line></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.sidebarChip", "Sidebar") + "</span>";
					btnSidebar.onclick = (e) => {
						e.stopPropagation();
						if (openLightboxSidebar(rawPath)) {
							showToast(translateOr("file.openedInSidebar", "Opened in the sidebar: {name}", { name: rawPath.split(/[/\\]/).pop() || rawPath }));
							callbacks.onClose();
						}
					};
					actions.appendChild(btnSidebar);
				}
				const btnDownload = document.createElement("button");
				btnDownload.className = "agy-lightbox-btn";
				btnDownload.dataset.agyAction = "download";
				btnDownload.title = translateOr("lightbox.downloadTitle", "Download original file to this device");
				btnDownload.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"7 10 12 15 17 10\"></polyline><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"></line></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.downloadChip", "Download") + "</span>";
				btnDownload.onclick = (e) => {
					e.stopPropagation();
					triggerBrowserDownload(rawPath);
				};
				actions.appendChild(btnDownload);
				if (!builtInOnly) {
					const btnOpen = document.createElement("button");
					btnOpen.className = "agy-lightbox-btn";
					btnOpen.dataset.agyAction = "open";
					btnOpen.title = translateOr("lightbox.openWithApp", "Open with the default app");
					btnOpen.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"></path><polyline points=\"15 3 21 3 21 9\"></polyline><line x1=\"10\" y1=\"14\" x2=\"21\" y2=\"3\"></line></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.openChip", "Open") + "</span>";
					btnOpen.onclick = (e) => {
						e.stopPropagation();
						openInSystem(rawPath, false).then((res) => {
							showToast(res.ok ? translateOr("lightbox.openedInApp", "Opened in the system app") : translateOr("lightbox.openFailed", "Could not open: {error}", { error: res.error || translateOr("lightbox.unknownError", "unknown error") }));
						});
					};
					actions.appendChild(btnOpen);
					const btnReveal = document.createElement("button");
					btnReveal.className = "agy-lightbox-btn";
					btnReveal.dataset.agyAction = "reveal";
					btnReveal.title = translateOr("lightbox.reveal", "Reveal in the file manager");
					btnReveal.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z\"></path></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.revealChip", "Reveal") + "</span>";
					btnReveal.onclick = (e) => {
						e.stopPropagation();
						openInSystem(rawPath, true).then((res) => {
							showToast(res.ok ? translateOr("lightbox.revealed", "Revealed in the file manager") : translateOr("lightbox.revealFailedDetail", "Could not reveal: {error}", { error: res.error || translateOr("lightbox.unknownError", "unknown error") }));
						});
					};
					actions.appendChild(btnReveal);
				}
				const btnCopyPath = document.createElement("button");
				btnCopyPath.className = "agy-lightbox-btn";
				btnCopyPath.title = translateOr("lightbox.copyPath", "Copy the full file path");
				btnCopyPath.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\" ry=\"2\"></rect><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"></path></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.copyChip", "Copy path") + "</span>";
				btnCopyPath.onclick = (e) => {
					e.stopPropagation();
					if (navigator.clipboard) navigator.clipboard.writeText(rawPath).then(() => {
						showToast(translateOr("lightbox.pathCopied", "File path copied to the clipboard"));
						btnCopyPath.innerHTML = "<span class=\"agy-btn-text\">" + translateOr("lightbox.copiedChip", "✓ Copied") + "</span>";
						setTimeout(() => {
							btnCopyPath.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\" ry=\"2\"></rect><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"></path></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.copyChip", "Copy path") + "</span>";
						}, 1500);
					}).catch(() => {});
				};
				actions.appendChild(btnCopyPath);
			}
			const divider = document.createElement("div");
			divider.className = "agy-lightbox-divider";
			actions.appendChild(divider);
			const btnClose = document.createElement("button");
			btnClose.className = "agy-lightbox-btn agy-lightbox-btn-close";
			btnClose.title = translateOr("lightbox.close", "Close (ESC)");
			btnClose.innerHTML = "<span class=\"agy-lightbox-btn-icon\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"></line><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"></line></svg></span><span class=\"agy-btn-text\">" + translateOr("lightbox.closeChip", "Close") + "</span><span style=\"display:none\">✕ " + translateOr("lightbox.closeChip", "Close") + "</span>";
			btnClose.onclick = (e) => {
				e.stopPropagation();
				callbacks.onClose();
			};
			actions.appendChild(btnClose);
			return {
				actions,
				flashCopyImageCopied
			};
		}
		function buildErrorCard(rawPath, src, onRetry) {
			const errorCard = document.createElement("div");
			errorCard.className = "agy-lightbox-error-card";
			errorCard.style.display = "none";
			const errorIcon = document.createElement("div");
			errorIcon.className = "agy-lightbox-error-icon";
			errorIcon.innerHTML = "<svg width=\"36\" height=\"36\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f87171\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"12\"></line><line x1=\"12\" y1=\"16\" x2=\"12.01\" y2=\"16\"></line></svg>";
			const errorTitle = document.createElement("div");
			errorTitle.className = "agy-lightbox-error-title";
			errorTitle.textContent = translateOr("lightbox.unavailableTitle", "Preview unavailable");
			const errorDesc = document.createElement("div");
			errorDesc.className = "agy-lightbox-error-desc";
			errorDesc.textContent = rawPath || src;
			const errorHint = document.createElement("div");
			errorHint.className = "agy-lightbox-error-hint";
			errorHint.textContent = translateOr("lightbox.unavailableHint", "The file may still be generating, may have moved, or needs an external app.");
			errorCard.appendChild(errorIcon);
			errorCard.appendChild(errorTitle);
			errorCard.appendChild(errorDesc);
			errorCard.appendChild(errorHint);
			const btnRow = document.createElement("div");
			btnRow.style.cssText = "display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;justify-content:center;";
			const btnRetry = document.createElement("button");
			btnRetry.className = "agy-lightbox-btn";
			btnRetry.dataset.agyAction = "retry";
			btnRetry.textContent = translateOr("lightbox.retryChip", "Retry");
			btnRetry.onclick = (e) => {
				e.stopPropagation();
				onRetry();
			};
			btnRow.appendChild(btnRetry);
			if (rawPath) {
				const btnDownload = document.createElement("button");
				btnDownload.className = "agy-lightbox-btn";
				btnDownload.dataset.agyAction = "download";
				btnDownload.textContent = translateOr("lightbox.downloadChip", "Download");
				btnDownload.onclick = (e) => {
					e.stopPropagation();
					triggerBrowserDownload(rawPath);
				};
				btnRow.appendChild(btnDownload);
				if (!shouldUseBuiltInMediaOnly()) {
					const btnOpen = document.createElement("button");
					btnOpen.className = "agy-lightbox-btn";
					btnOpen.dataset.agyAction = "reveal";
					btnOpen.textContent = translateOr("lightbox.revealAction", "Reveal in the file manager");
					btnOpen.onclick = (e) => {
						e.stopPropagation();
						openInSystem(rawPath, true).then((r) => {
							showToast(r.ok ? translateOr("lightbox.revealed", "Revealed in the file manager") : translateOr("lightbox.revealFailed", "Could not locate the file"));
						});
					};
					btnRow.appendChild(btnOpen);
				}
			}
			errorCard.appendChild(btnRow);
			return {
				card: errorCard,
				setDetail: (detail) => {
					errorHint.textContent = detail;
				}
			};
		}
		/**
		* Open fullscreen Lightbox modal
		*/
		function openLightbox(src, title = "Image Preview", rawPath) {
			if (typeof document === "undefined") return;
			injectStyles$6();
			if (lightboxOverlay) {
				activeLightboxCleanup?.();
				activeLightboxCleanup = null;
				lightboxOverlay.remove();
				lightboxOverlay = null;
			}
			lightboxScale = 1;
			lightboxTranslateX = 0;
			lightboxTranslateY = 0;
			const overlay = document.createElement("div");
			overlay.className = "agy-lightbox-backdrop";
			const isVideo = isVideoFile(rawPath || src);
			const header = document.createElement("div");
			header.className = "agy-lightbox-header";
			const tagEl = document.createElement("span");
			tagEl.className = "agy-lightbox-tag";
			tagEl.textContent = isVideo ? "VIDEO" : "IMG";
			header.appendChild(tagEl);
			const titleEl = document.createElement("div");
			titleEl.className = "agy-lightbox-title";
			titleEl.textContent = title;
			header.appendChild(titleEl);
			const body = document.createElement("div");
			body.className = "agy-lightbox-body";
			const imgWrap = document.createElement("div");
			imgWrap.className = "agy-lightbox-img-wrap";
			const updateTransform = () => {
				imgWrap.style.transform = `translate(${lightboxTranslateX}px, ${lightboxTranslateY}px) scale(${lightboxScale})`;
			};
			const cleanupListeners = () => {
				window.removeEventListener("keydown", onKeyDown);
				window.removeEventListener("mousemove", onMouseMove);
				window.removeEventListener("mouseup", onMouseUp);
			};
			const closeLightbox = () => {
				cleanupListeners();
				if (activeLightboxCleanup === cleanupListeners) activeLightboxCleanup = null;
				if (lightboxOverlay === overlay) currentLightboxImg = null;
				overlay.classList.remove("open");
				setTimeout(() => {
					overlay.remove();
					if (lightboxOverlay === overlay) lightboxOverlay = null;
				}, 200);
			};
			let flashCopied = () => {};
			const handleCopyImage = async () => {
				if (isVideo) return false;
				const res = await copyImageToClipboard(src, currentLightboxImg);
				if (res.ok) {
					showToast(translateOr("lightbox.imageCopied", "Image copied to the clipboard"));
					flashCopied();
					return true;
				}
				showToast(translateOr("lightbox.copyImageFailed", "Could not copy image: {error}", { error: res.error || translateOr("lightbox.unknownError", "unknown error") }));
				return false;
			};
			const { actions, flashCopyImageCopied } = createActionButtons(rawPath, isVideo, {
				onZoomIn: () => {
					lightboxScale = Math.min(lightboxScale * 1.3, 5);
					updateTransform();
				},
				onZoomOut: () => {
					lightboxScale = Math.max(lightboxScale / 1.3, .2);
					updateTransform();
				},
				onReset: () => {
					lightboxScale = 1;
					lightboxTranslateX = 0;
					lightboxTranslateY = 0;
					updateTransform();
				},
				onCopyImage: handleCopyImage,
				onClose: closeLightbox
			});
			flashCopied = flashCopyImageCopied;
			header.appendChild(actions);
			overlay.appendChild(header);
			const spinner = document.createElement("div");
			spinner.className = "agy-lightbox-spinner";
			const spinnerRing = document.createElement("div");
			spinnerRing.className = "agy-lightbox-spinner-ring";
			const spinnerText = document.createElement("div");
			spinnerText.className = "agy-lightbox-spinner-text";
			spinnerText.textContent = translateOr("lightbox.loading", "Loading media…");
			spinner.appendChild(spinnerRing);
			spinner.appendChild(spinnerText);
			let retryLoad = () => {};
			const { card: errorCard, setDetail: setErrorDetail } = buildErrorCard(rawPath, src, () => retryLoad());
			if (isVideo) {
				const video = document.createElement("video");
				video.className = "agy-lightbox-video";
				video.src = src;
				video.controls = true;
				video.autoplay = true;
				video.loop = true;
				video.playsInline = true;
				let triedCompat = false;
				let currentSrc = src;
				const showReady = () => {
					spinner.style.display = "none";
					video.style.display = "";
					errorCard.style.display = "none";
				};
				video.onerror = () => {
					if (!triedCompat && rawPath && !isRemoteUrl(rawPath) && !currentSrc.includes("compat=1")) {
						triedCompat = true;
						currentSrc = buildMediaUrl(rawPath, { compat: true });
						spinnerText.textContent = translateOr("lightbox.transcoding", "Transcoding video for browser playback…");
						spinner.style.display = "flex";
						errorCard.style.display = "none";
						video.style.display = "";
						video.src = currentSrc;
						try {
							video.load();
						} catch {}
						return;
					}
					spinner.style.display = "none";
					video.style.display = "none";
					errorCard.style.display = "flex";
					probeMediaError(currentSrc).then((reason) => {
						if (overlay.isConnected) setErrorDetail(reason);
					});
				};
				video.onloadedmetadata = showReady;
				video.onloadeddata = showReady;
				retryLoad = () => {
					triedCompat = false;
					currentSrc = src;
					spinnerText.textContent = translateOr("lightbox.loading", "Loading media…");
					spinner.style.display = "flex";
					errorCard.style.display = "none";
					video.style.display = "";
					video.src = currentSrc;
					try {
						video.load();
					} catch {}
				};
				imgWrap.appendChild(spinner);
				imgWrap.appendChild(video);
				imgWrap.appendChild(errorCard);
			} else {
				const img = document.createElement("img");
				img.className = "agy-lightbox-img";
				img.src = src;
				img.alt = title;
				currentLightboxImg = img;
				img.onerror = () => {
					spinner.style.display = "none";
					img.style.display = "none";
					errorCard.style.display = "flex";
					probeMediaError(src).then((reason) => {
						if (overlay.isConnected) setErrorDetail(reason);
					});
				};
				img.onload = () => {
					spinner.style.display = "none";
					img.style.display = "";
					errorCard.style.display = "none";
				};
				retryLoad = () => {
					spinnerText.textContent = translateOr("lightbox.loading", "Loading media…");
					spinner.style.display = "flex";
					errorCard.style.display = "none";
					img.style.display = "";
					img.src = `${src}${src.includes("?") ? "&" : "?"}_r=${Date.now()}`;
				};
				imgWrap.appendChild(spinner);
				imgWrap.appendChild(img);
				imgWrap.appendChild(errorCard);
			}
			body.appendChild(imgWrap);
			const hints = document.createElement("div");
			hints.className = "agy-lightbox-hints";
			hints.textContent = isVideo ? translateOr("lightbox.hintClose", "ESC to exit · click the backdrop to close") : translateOr("lightbox.hintZoom", "ESC to exit · scroll to zoom · drag to pan · Ctrl/Cmd+C to copy");
			overlay.appendChild(hints);
			overlay.appendChild(body);
			overlay.onclick = (e) => {
				if (e.target === overlay || e.target === body) closeLightbox();
			};
			const onKeyDown = (e) => {
				if (e.key === "Escape") {
					closeLightbox();
					return;
				}
				if (!isVideo && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "c") {
					if (!(typeof window !== "undefined" ? window.getSelection?.()?.toString() : "")) {
						e.preventDefault();
						handleCopyImage();
					}
				}
			};
			window.addEventListener("keydown", onKeyDown);
			body.onmousedown = (e) => {
				if (isVideo) return;
				isDraggingLightbox = true;
				dragStartX = e.clientX - lightboxTranslateX;
				dragStartY = e.clientY - lightboxTranslateY;
				body.classList.add("grabbing");
			};
			const onMouseMove = (e) => {
				if (!isDraggingLightbox) return;
				lightboxTranslateX = e.clientX - dragStartX;
				lightboxTranslateY = e.clientY - dragStartY;
				updateTransform();
			};
			const onMouseUp = () => {
				if (isDraggingLightbox) {
					isDraggingLightbox = false;
					body.classList.remove("grabbing");
				}
			};
			window.addEventListener("mousemove", onMouseMove);
			window.addEventListener("mouseup", onMouseUp);
			activeLightboxCleanup = cleanupListeners;
			if (!isVideo) body.onwheel = (e) => {
				e.preventDefault();
				const factor = e.deltaY < 0 ? 1.15 : .87;
				lightboxScale = Math.max(.2, Math.min(lightboxScale * factor, 5));
				updateTransform();
			};
			document.body.appendChild(overlay);
			lightboxOverlay = overlay;
			requestAnimationFrame(() => overlay.classList.add("open"));
		}
		//#endregion
		//#region src/client/images/audio.ts
		function enhanceAudioLink(link, rawHref, resolvedHref) {
			link.dataset.agyAudioEnhanced = "true";
			const pathToUse = rawHref.startsWith("file://") ? rawHref : resolvedHref.startsWith("file://") ? resolvedHref : rawHref || resolvedHref;
			const mediaUrl = buildMediaUrl(pathToUse);
			const fileName = (pathToUse.split(/[/\\]/).pop() || link.textContent || "Audio").trim();
			if (!link.querySelector(".agy-audio-link-icon")) {
				const badge = document.createElement("span");
				badge.className = "agy-image-link-chip agy-chip-audio agy-audio-link-icon";
				badge.setAttribute("role", "button");
				badge.setAttribute("tabindex", "0");
				badge.title = translateOr("audio.toggleTitle", "Play/toggle audio player ({name})", { name: fileName });
				badge.innerHTML = "<span class=\"agy-image-chip-icon\"><svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg></span><span class=\"agy-image-chip-text\">" + translateOr("audio.listenChip", "Listen") + "</span>";
				const togglePlayer = (e) => {
					e.preventDefault();
					e.stopPropagation();
					const next = link.nextElementSibling;
					if (next && next.classList.contains("agy-audio-card")) next.style.display = next.style.display === "none" ? "flex" : "none";
				};
				badge.onclick = togglePlayer;
				badge.onkeydown = (e) => {
					if (e.key === "Enter" || e.key === " ") togglePlayer(e);
				};
				link.appendChild(badge);
			}
			const next = link.nextElementSibling;
			if (next && next.classList.contains("agy-audio-card")) return;
			const card = document.createElement("div");
			card.className = "agy-audio-card";
			const header = document.createElement("div");
			header.className = "agy-audio-card-head";
			const title = document.createElement("span");
			title.className = "agy-audio-card-title";
			title.textContent = fileName;
			title.title = pathToUse;
			const actions = document.createElement("div");
			actions.className = "agy-audio-card-actions";
			if (canOpenLightboxSidebar()) {
				const sidebarBtn = document.createElement("button");
				sidebarBtn.type = "button";
				sidebarBtn.className = "agy-audio-card-btn";
				sidebarBtn.dataset.agyAction = "sidebar";
				sidebarBtn.textContent = translateOr("audio.sidebarBtn", "Sidebar");
				sidebarBtn.onclick = (e) => {
					e.stopPropagation();
					if (openLightboxSidebar(pathToUse)) showToast(translateOr("file.openedInSidebar", "Opened in the sidebar: {name}", { name: fileName }));
				};
				actions.appendChild(sidebarBtn);
			}
			const downloadBtn = document.createElement("button");
			downloadBtn.type = "button";
			downloadBtn.className = "agy-audio-card-btn";
			downloadBtn.dataset.agyAction = "download";
			downloadBtn.textContent = translateOr("audio.downloadBtn", "Download");
			downloadBtn.onclick = (e) => {
				e.stopPropagation();
				triggerBrowserDownload(pathToUse, fileName);
			};
			actions.appendChild(downloadBtn);
			if (!shouldUseBuiltInMediaOnly()) {
				const revealBtn = document.createElement("button");
				revealBtn.type = "button";
				revealBtn.className = "agy-audio-card-open";
				revealBtn.dataset.agyAction = "open";
				revealBtn.textContent = translateOr("audio.openBtn", "Open");
				revealBtn.onclick = (e) => {
					e.stopPropagation();
					openInSystem(pathToUse, true).then((res) => {
						if (!res.ok) showToast(translateOr("file.openFailed", "Could not open: {error}", { error: res.error || translateOr("file.notFound", "file not found") }));
					});
				};
				actions.appendChild(revealBtn);
			}
			header.appendChild(title);
			header.appendChild(actions);
			const audio = document.createElement("audio");
			audio.className = "agy-audio-player";
			audio.controls = true;
			audio.preload = "metadata";
			audio.src = mediaUrl;
			const errEl = document.createElement("div");
			errEl.className = "agy-audio-card-err";
			errEl.style.display = "none";
			audio.onerror = () => {
				errEl.style.display = "block";
				errEl.textContent = translateOr("lightbox.unavailableTitle", "Preview unavailable");
				probeMediaError(mediaUrl).then((reason) => {
					if (card.isConnected) errEl.textContent = reason;
				});
			};
			audio.onloadedmetadata = () => {
				errEl.style.display = "none";
			};
			card.appendChild(header);
			card.appendChild(audio);
			card.appendChild(errEl);
			link.insertAdjacentElement("afterend", card);
		}
		//#endregion
		//#region src/client/images/mutation-filter.ts
		const IGNORED_ANCESTOR_SELECTOR = ".agy-image-card, .agy-image-link-chip, .agy-lightbox-backdrop, .agy-toast, .agy-modal-backdrop, script, style";
		const TRACKED_MARKDOWN_SELECTOR = "[data-agy-alt-md], div[class*=\"_markdown_\"], [data-markdown-variant]";
		const RELEVANT_ELEMENT_SELECTOR = "a[href], img, span[class*=\"imageAlt\"], span[class*=\"_imageAlt_\"], div[class*=\"_markdown_\"], [data-markdown-variant]";
		function closestElement(node) {
			if (!node) return null;
			if (node.nodeType === 1) return node;
			return node.parentElement ?? null;
		}
		/** Whether any DOM mutation in `mutations` could introduce or alter image/file/media targets. */
		function hasRelevantMutation(mutations) {
			for (let i = 0; i < mutations.length; i++) {
				const m = mutations[i];
				if (!m) continue;
				const targetEl = closestElement(m.target);
				if (targetEl?.closest?.(IGNORED_ANCESTOR_SELECTOR)) continue;
				if (targetEl?.closest?.(TRACKED_MARKDOWN_SELECTOR)) {
					if (m.type === "characterData" || m.addedNodes.length > 0 || m.removedNodes.length > 0) return true;
				}
				for (let j = 0; j < m.addedNodes.length; j++) {
					const added = m.addedNodes[j];
					if (!added || added.nodeType !== 1) continue;
					const el = added;
					if (el.closest?.(IGNORED_ANCESTOR_SELECTOR)) continue;
					if (el.matches?.(RELEVANT_ELEMENT_SELECTOR) || el.querySelector?.(RELEVANT_ELEMENT_SELECTOR) !== null) return true;
				}
			}
			return false;
		}
		//#endregion
		//#region src/client/images/scanner.ts
		/**
		* Cached client context. `installImageEnhancer` receives it from `apply(ctx)` so
		* the click handler — which runs long after apply returned — can still reach
		* `ctx.get('sidebarRight')`. Never dereferenced eagerly: Cordis throws on a
		* non-injected service, so every read stays inside a guard.
		*/
		let clientContext = null;
		function setClientContext(ctx) {
			clientContext = ctx;
			if (ctx === null || ctx === void 0) setLightboxSidebarOpener(null, null);
			else setLightboxSidebarOpener(openInRightSidebar, () => clientContext !== null && canPreviewFiles(clientContext));
		}
		/** The tab type that previews a session file in the right Sidebar (documentpreview's fallback). */
		const DOCUMENT_PREVIEW_TAB = "@deepseek-ai/dsh-client-ui-sidebar-documentpreview";
		/**
		* Resolve one Cordis service without an injection declaration.
		*
		* Kept local (not imported from translate-context) on purpose: this module is
		* also loaded by SSR/toolview tests under plain ESM, and translate-context pulls
		* React in through `require`. A guarded `get()` plus a guarded property read is
		* enough here — Cordis throws on a non-injected service property, hence the try.
		*/
		function service$1(ctx, name) {
			const c = ctx;
			try {
				const fromGet = c.get?.(name);
				if (fromGet !== void 0 && fromGet !== null) return fromGet;
			} catch {}
			try {
				const direct = c[name];
				return direct === void 0 || direct === null ? void 0 : direct;
			} catch {
				return;
			}
		}
		/** The Session the visible conversation belongs to; `''` when unknown. */
		function currentSessionId$2(ctx) {
			const value = service$1(ctx, "uiSession")?.current?.value;
			if (value !== void 0 && value !== null) for (const key of [
				"key",
				"sessionId",
				"id"
			]) {
				const id = value[key];
				if (typeof id === "string" && id !== "") return id;
			}
			const byId = service$1(ctx, "sessions")?.list?.getSnapshot?.()?.byId;
			if (byId !== void 0 && byId !== null) {
				const ids = Object.keys(byId);
				if (ids.length === 1 && ids[0] !== void 0) return ids[0];
			}
			return "";
		}
		function encodeSegment(segment) {
			return encodeURIComponent(segment).replace(/%3A/gi, ":");
		}
		/** `dsh-resource://file/session/<sessionId>/<path>`, mirroring DSH's `sessionFileAddress`. */
		function sessionFileAddress(sessionId, filePath) {
			const normalized = filePath.replace(/\\/g, "/").replace(/^(?:\.\/)+/, "");
			return `dsh-resource://file/session/${encodeSegment(sessionId)}/${normalized.split("/").map(encodeSegment).join("/")}`;
		}
		/**
		* `file:///C:/x` | `file://C:/x` | `C:\x` → `C:/x`, dropping a `#L12` / `?v=1` suffix.
		*
		* Percent-decoding happens AFTER the `?#` split (so `%3F` in a name is not
		* mistaken for a query) and before the separator normalization: an encoded href
		* (`Bio%20Fuel%20Cell`, `%5C`) otherwise never matches the session cwd, and the
		* address is then rebuilt with a second round of encoding (issue #141).
		*/
		function normalizeLocalPath(raw) {
			let p = raw.trim();
			if (p.startsWith("file://")) {
				p = p.slice(7);
				if (/^\/[A-Za-z]:/.test(p)) p = p.slice(1);
			}
			const [pathPart] = p.split(/[?#]/);
			return decodePercent(pathPart ?? "").replace(/\\/g, "/").replace(/^(?:\.\/)+/, "");
		}
		/** Decode a percent-encoded path, keeping the raw text when it is malformed. */
		function decodePercent(value) {
			try {
				return decodeURIComponent(value);
			} catch {
				return value;
			}
		}
		function sidebarRightOf(ctx) {
			const sidebarRight = service$1(ctx, "sidebarRight");
			return typeof sidebarRight?.openResource === "function" ? sidebarRight : void 0;
		}
		/**
		* Whether a tab type can follow a session file address. Web/headless profiles
		* omit `ui-sidebar-documentpreview`; opening there would silently do nothing, so
		* the caller must fall back to the OS opener instead of reporting success.
		*/
		function canPreviewFiles(ctx) {
			const tabs = service$1(ctx, "sidebarRightTabs");
			const registered = tabs?.entries?.();
			if (Array.isArray(registered) && registered.some((entry) => entry?.id === DOCUMENT_PREVIEW_TAB)) return true;
			return tabs?.get?.("text")?.id === DOCUMENT_PREVIEW_TAB;
		}
		function mountedSessionId(sidebarRight) {
			const mounted = sidebarRight.mounted?.getSnapshot?.();
			return typeof mounted === "string" ? mounted : "";
		}
		/** The on-screen Session's workspace root, normalized to forward slashes. */
		function sessionWorkspace(ctx, sessionId) {
			const cwd = service$1(ctx, "sessions")?.list?.getSnapshot?.()?.byId?.[sessionId]?.cwd;
			return typeof cwd === "string" ? cwd.replace(/\\/g, "/").replace(/\/+$/, "") : "";
		}
		/**
		* Open a local file in DSH's native right Sidebar (the `ui-sidebar-documentpreview`
		* tab), exactly like the native `fileMention` chip does.
		*
		* The address is built the way `fileAddressFor` builds it: a path inside the
		* Session workspace travels relative, anything else keeps its absolute spelling.
		* Returns `false` when no Sidebar can take it, so callers can fall back.
		*/
		function openInRightSidebar(rawPath) {
			if (clientContext === null) return false;
			const sidebarRight = sidebarRightOf(clientContext);
			if (sidebarRight === void 0) return false;
			if (!canPreviewFiles(clientContext)) return false;
			const sessionId = mountedSessionId(sidebarRight) || currentSessionId$2(clientContext);
			if (sessionId === "") return false;
			const target = normalizeLocalPath(rawPath);
			if (target === "") return false;
			const cwd = sessionWorkspace(clientContext, sessionId);
			let addressPath = target;
			if (cwd !== "") {
				const lowerCwd = cwd.toLowerCase();
				if (target.toLowerCase() === lowerCwd) addressPath = "";
				else if (target.toLowerCase().startsWith(`${lowerCwd}/`)) addressPath = target.slice(cwd.length + 1);
			}
			const line = /#L(\d+)/.exec(rawPath);
			try {
				sidebarRight.openResource(sessionFileAddress(sessionId, addressPath), line === null ? void 0 : { params: { line: Number(line[1]) } });
				return true;
			} catch {
				return false;
			}
		}
		/** Get React props of a DOM element */
		function getReactProps(el) {
			const key = Object.keys(el).find((k) => k.startsWith("__reactProps"));
			if (!key) return null;
			return el[key];
		}
		function rewriteMediaOrigins(origin) {
			if (!origin || origin.includes("127.0.0.1") || origin.includes("localhost")) return;
			const images = document.querySelectorAll("img[src*=\"/plugins/agy-link/media\"]:not([data-agy-origin-rewritten])");
			for (let i = 0; i < images.length; i++) {
				const img = images[i];
				if (!img) continue;
				if (img.src.includes("127.0.0.1")) {
					const u = new URL(img.src);
					img.src = `${origin}${u.pathname}${u.search}`;
				}
				img.dataset.agyOriginRewritten = "true";
			}
		}
		/**
		* PR #110 stamps non-matching alt spans as "scanned" so later passes can exit
		* early. Streaming markdown grows while tokens arrive, so a span skipped once
		* must be re-evaluated when its container's markdown text changes. Track a
		* short fingerprint on the container (never the whole text) and clear the
		* stamps only for containers whose text actually changed — the fast path stays
		* a single cheap attribute query.
		*/
		const ALT_MD_ATTR = "data-agy-alt-md";
		function markdownTextOf(container) {
			const props = getReactProps(container);
			return typeof props?.text === "string" ? props.text : "";
		}
		function altFingerprint(text) {
			let h = 5381;
			for (let i = 0; i < text.length; i++) h = (h << 5) + h + text.charCodeAt(i) | 0;
			return `${text.length}:${h}`;
		}
		function refreshChangedAltContainers() {
			const tracked = document.querySelectorAll(`[${ALT_MD_ATTR}]`);
			for (let i = 0; i < tracked.length; i++) {
				const container = tracked[i];
				if (!container) continue;
				if (!container.querySelector("span[class*=\"imageAlt\"]:not([data-agy-enhanced=\"true\"]), span[class*=\"_imageAlt_\"]:not([data-agy-enhanced=\"true\"])")) {
					container.removeAttribute(ALT_MD_ATTR);
					continue;
				}
				const next = altFingerprint(markdownTextOf(container));
				if (container.getAttribute(ALT_MD_ATTR) === next) continue;
				container.setAttribute(ALT_MD_ATTR, next);
				const spans = container.querySelectorAll("span[class*=\"imageAlt\"], span[class*=\"_imageAlt_\"]");
				for (let j = 0; j < spans.length; j++) {
					const span = spans[j];
					if (span && span.dataset.agyEnhanced !== "true") delete span.dataset.agyAltScanned;
				}
			}
		}
		function enhanceAltSpans() {
			refreshChangedAltContainers();
			const unenhancedSpans = document.querySelectorAll("span[class*=\"imageAlt\"]:not([data-agy-alt-scanned]):not([data-agy-enhanced]), span[class*=\"_imageAlt_\"]:not([data-agy-alt-scanned]):not([data-agy-enhanced])");
			if (unenhancedSpans.length === 0) return;
			const seenContainers = /* @__PURE__ */ new Set();
			for (let i = 0; i < unenhancedSpans.length; i++) {
				const span = unenhancedSpans[i];
				if (!span) continue;
				const container = span.closest("div[class*=\"_markdown_\"], [data-markdown-variant]");
				if (container) seenContainers.add(container);
				else span.dataset.agyAltScanned = "true";
			}
			for (const container of seenContainers) {
				const allSpans = container.querySelectorAll("span[class*=\"imageAlt\"], span[class*=\"_imageAlt_\"]");
				if (allSpans.length === 0) continue;
				const mdText = markdownTextOf(container);
				container.setAttribute(ALT_MD_ATTR, altFingerprint(mdText));
				if (!mdText) continue;
				const imgMatches = [];
				const re = /!\[(.*?)\]\((file:\/\/\/[^\s)]+|file:\/\/[^\s)]+|[A-Za-z]:[\\/][^\s)]+|\/home\/[^\s)]+|\/mnt\/[a-zA-Z]\/[^\s)]+|\\\\wsl\.localhost\\[^\s)]+)\)/g;
				let m;
				while ((m = re.exec(mdText)) !== null) imgMatches.push({
					alt: m[1] ?? "",
					target: m[2] ?? ""
				});
				if (imgMatches.length === 0) {
					for (let j = 0; j < allSpans.length; j++) {
						const span = allSpans[j];
						if (span) span.dataset.agyAltScanned = "true";
					}
					continue;
				}
				for (let j = 0; j < allSpans.length; j++) {
					const span = allSpans[j];
					if (!span || span.dataset.agyEnhanced === "true") continue;
					span.dataset.agyAltScanned = "true";
					const altText = (span.textContent ?? "").trim();
					const match = imgMatches.find((im) => im.alt.trim() === altText) ?? imgMatches[j];
					if (!match) continue;
					span.dataset.agyEnhanced = "true";
					const mediaUrl = buildMediaUrl(match.target);
					const card = document.createElement("div");
					card.className = "agy-image-card";
					const thumbWrap = document.createElement("div");
					thumbWrap.className = "agy-image-thumb-wrap";
					thumbWrap.title = translateOr("image.zoomHint", "{alt} (click to view full screen)", { alt: altText || "Image" });
					const img = document.createElement("img");
					img.className = "agy-image-thumb";
					img.src = mediaUrl;
					img.alt = altText || "Preview";
					img.loading = "lazy";
					img.onerror = () => {
						card.style.display = "none";
						span.style.display = "";
					};
					thumbWrap.appendChild(img);
					card.appendChild(thumbWrap);
					if (altText) {
						const caption = document.createElement("div");
						caption.className = "agy-image-caption";
						caption.textContent = altText;
						card.appendChild(caption);
					}
					thumbWrap.onclick = (e) => {
						e.stopPropagation();
						openLightbox(mediaUrl, altText || "Image Preview", match.target);
					};
					span.style.display = "none";
					span.parentNode?.insertBefore(card, span);
				}
				if (!container.querySelector("span[class*=\"imageAlt\"]:not([data-agy-enhanced=\"true\"]), span[class*=\"_imageAlt_\"]:not([data-agy-enhanced=\"true\"])")) container.removeAttribute(ALT_MD_ATTR);
			}
		}
		function enhanceImageLink(link, rawHref, resolvedHref) {
			link.dataset.agyLinkEnhanced = "true";
			const pathToUse = rawHref.startsWith("file://") ? rawHref : resolvedHref.startsWith("file://") ? resolvedHref : rawHref || resolvedHref;
			const mediaUrl = buildMediaUrl(pathToUse);
			const linkText = (link.textContent ?? "Image").replace(/预览$/, "").trim();
			link.addEventListener("click", (e) => {
				if (e.target?.closest?.(".agy-image-link-chip")) return;
				e.preventDefault();
				e.stopPropagation();
				openLightbox(mediaUrl, linkText, pathToUse);
			});
			if (!link.querySelector(".agy-image-link-icon")) {
				const badge = document.createElement("span");
				badge.className = "agy-image-link-chip agy-image-link-icon";
				badge.setAttribute("role", "button");
				badge.setAttribute("tabindex", "0");
				badge.title = translateOr("image.previewTitle", "Preview ({name})", { name: linkText });
				badge.innerHTML = "<span class=\"agy-image-chip-icon\"><svg width=\"12\" height=\"12\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-1px;display:inline-block;\"><path d=\"M1 8s3-5.5 7-5.5S15 8 15 8s-3 5.5-7 5.5S1 8 1 8z\"/><circle cx=\"8\" cy=\"8\" r=\"2.5\"/></svg></span><span class=\"agy-image-chip-text\">" + translateOr("image.previewChip", "Preview") + "</span>";
				badge.onclick = (e) => {
					e.preventDefault();
					e.stopPropagation();
					openLightbox(mediaUrl, linkText, pathToUse);
				};
				badge.onkeydown = (e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						e.stopPropagation();
						openLightbox(mediaUrl, linkText, pathToUse);
					}
				};
				link.appendChild(badge);
			}
		}
		function enhanceVideoLink(link, rawHref, resolvedHref) {
			link.dataset.agyVideoEnhanced = "true";
			const pathToUse = rawHref.startsWith("file://") ? rawHref : resolvedHref.startsWith("file://") ? resolvedHref : rawHref || resolvedHref;
			const mediaUrl = buildMediaUrl(pathToUse);
			const linkText = (link.textContent ?? "Video").replace(/播放$/, "").trim();
			link.addEventListener("click", (e) => {
				if (e.target?.closest?.(".agy-image-link-chip")) return;
				e.preventDefault();
				e.stopPropagation();
				openLightbox(mediaUrl, linkText, pathToUse);
			});
			if (!link.querySelector(".agy-video-link-icon")) {
				const badge = document.createElement("span");
				badge.className = "agy-image-link-chip agy-chip-video agy-video-link-icon";
				badge.setAttribute("role", "button");
				badge.setAttribute("tabindex", "0");
				badge.title = translateOr("image.playTitle", "Play video ({name})", { name: linkText });
				badge.innerHTML = "<span class=\"agy-image-chip-icon\"><svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"5 3 19 12 5 21 5 3\"></polygon></svg></span><span class=\"agy-image-chip-text\">" + translateOr("image.playChip", "Play") + "</span>";
				badge.onclick = (e) => {
					e.preventDefault();
					e.stopPropagation();
					openLightbox(mediaUrl, linkText, pathToUse);
				};
				badge.onkeydown = (e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						e.stopPropagation();
						openLightbox(mediaUrl, linkText, pathToUse);
					}
				};
				link.appendChild(badge);
			}
		}
		function openFileOrFallback(pathToUse) {
			const fileName = pathToUse.split(/[/\\]/).pop() || pathToUse;
			if (openInRightSidebar(pathToUse)) {
				showToast(translateOr("file.openedInSidebar", "Opened in the sidebar: {name}", { name: fileName }));
				return;
			}
			if (shouldUseBuiltInMediaOnly()) {
				showToast(translateOr("file.remoteOpenBlocked", "Host OS app launch is disabled in remote / built-in preview mode"));
				return;
			}
			openInSystem(pathToUse, false).then((res) => {
				showToast(res.ok ? translateOr("file.openedInSystem", "Opened in the system app: {name}", { name: fileName }) : translateOr("file.openFailed", "Could not open: {error}", { error: res.error || translateOr("file.notFound", "file not found") }));
			});
		}
		function enhanceFileLink(link, rawHref, resolvedHref) {
			link.dataset.agyFileEnhanced = "true";
			const pathToUse = rawHref.startsWith("file://") ? rawHref : resolvedHref.startsWith("file://") ? resolvedHref : rawHref || resolvedHref;
			link.addEventListener("click", (e) => {
				if (e.target?.closest?.(".agy-image-link-chip")) return;
				e.preventDefault();
				e.stopPropagation();
				openFileOrFallback(pathToUse);
			});
		}
		function enhanceLinks() {
			const links = document.querySelectorAll("a[href]:not([data-agy-link-scanned]):not([data-agy-link-enhanced]):not([data-agy-video-enhanced]):not([data-agy-audio-enhanced]):not([data-agy-file-enhanced])");
			for (let i = 0; i < links.length; i++) {
				const link = links[i];
				if (!link) continue;
				link.dataset.agyLinkScanned = "true";
				const rawHref = link.getAttribute("href") ?? "";
				const resolvedHref = link.href ?? "";
				if (rawHref.includes("/plugins/agy-link/embed") || resolvedHref.includes("/plugins/agy-link/embed")) continue;
				if (isImageFile(rawHref) || isImageFile(resolvedHref)) enhanceImageLink(link, rawHref, resolvedHref);
				else if (isVideoFile(rawHref) || isVideoFile(resolvedHref)) enhanceVideoLink(link, rawHref, resolvedHref);
				else if (isAudioFile(rawHref) || isAudioFile(resolvedHref)) enhanceAudioLink(link, rawHref, resolvedHref);
				else if (rawHref.startsWith("file://") || resolvedHref.startsWith("file://") || isLocalFilePath(rawHref)) enhanceFileLink(link, rawHref, resolvedHref);
			}
		}
		/**
		* Scan DOM for imageAlt spans and enhance them with live rendered images
		*/
		function scanAndEnhanceImages() {
			if (typeof document === "undefined") return;
			if (isInteractionLocked()) return;
			rewriteMediaOrigins(getOrigin());
			enhanceAltSpans();
			enhanceLinks();
		}
		let imageEnhancerDispose = null;
		let imageScanTimer = null;
		let unbindImageSettle = null;
		let delegatedClickListener = null;
		function scheduleImageScan(delayMs = 100) {
			if (isInteractionLocked()) return;
			if (imageScanTimer !== null) return;
			imageScanTimer = setTimeout(() => {
				imageScanTimer = null;
				if (isInteractionLocked()) return;
				scanAndEnhanceImages();
			}, delayMs);
		}
		function handleGlobalLinkClick(e) {
			const target = e.target;
			const a = target?.closest("a");
			if (!a) return;
			if (a.dataset.agyLinkEnhanced === "true" || a.dataset.agyVideoEnhanced === "true" || a.dataset.agyAudioEnhanced === "true" || a.dataset.agyFileEnhanced === "true") return;
			if (target?.closest?.(".agy-image-link-chip")) return;
			const rawHref = a.getAttribute("href") ?? "";
			const resolvedHref = a.href ?? "";
			if (rawHref.includes("/plugins/agy-link/embed") || resolvedHref.includes("/plugins/agy-link/embed")) return;
			if (rawHref.startsWith("file://") || resolvedHref.startsWith("file://") || isLocalFilePath(rawHref)) {
				const pathToUse = rawHref.startsWith("file://") ? rawHref : resolvedHref.startsWith("file://") ? resolvedHref : rawHref || resolvedHref;
				if (/^https?:\/\//i.test(pathToUse) && !pathToUse.includes("/plugins/agy-link/")) return;
				e.preventDefault();
				e.stopPropagation();
				openFileOrFallback(pathToUse);
			}
		}
		function installImageEnhancer(ctx) {
			if (ctx) setClientContext(ctx);
			if (typeof window === "undefined" || typeof document === "undefined") return () => {};
			imageEnhancerDispose?.();
			injectStyles$6();
			const unbindBody = observeBodyMutations((mutations) => {
				if (isInteractionLocked()) return;
				if (hasRelevantMutation(mutations)) scheduleImageScan(100);
			}, () => scanAndEnhanceImages());
			unbindImageSettle = onScrollSettle(() => {
				scheduleImageScan(100);
			});
			delegatedClickListener = handleGlobalLinkClick;
			document.addEventListener("click", delegatedClickListener, true);
			const dispose = () => {
				unbindBody();
				if (unbindImageSettle !== null) {
					unbindImageSettle();
					unbindImageSettle = null;
				}
				if (imageScanTimer !== null) {
					clearTimeout(imageScanTimer);
					imageScanTimer = null;
				}
				if (delegatedClickListener !== null) {
					document.removeEventListener("click", delegatedClickListener, true);
					delegatedClickListener = null;
				}
				if (imageEnhancerDispose === dispose) imageEnhancerDispose = null;
			};
			imageEnhancerDispose = dispose;
			return dispose;
		}
		//#endregion
		//#region src/common/mirror-error.ts
		const MIRROR_UNKNOWN_TOOL_RE = /^\s*(?:Error:\s*)?unknown tool\s+["'`]?agy_tool["'`]?(?:\s*:|\s*$)/i;
		const MIRROR_TOOL_RELOAD_NOTICE = "Step already executed in agy (result replay skipped during bridge reload — not a tool error).";
		/** True when a tool-result text is DSH's transient `unknown tool "agy_tool"` miss. */
		function isMirrorToolNotFoundText(text) {
			if (text === "") return false;
			return MIRROR_UNKNOWN_TOOL_RE.test(text.trim());
		}
		//#endregion
		//#region src/client/toolview/args.ts
		function parsedArgsRaw(block) {
			const settled = block;
			if ("call" in settled && settled.call !== null && typeof settled.call.argsRaw === "string") return settled.call.argsRaw;
			const running = block;
			if (typeof running.argsRaw === "string") return running.argsRaw;
			return "";
		}
		function parseArgs(block) {
			const raw = parsedArgsRaw(block);
			if (raw === "") return null;
			try {
				const v = JSON.parse(raw);
				return typeof v === "object" && v !== null && !Array.isArray(v) ? v : null;
			} catch {
				return null;
			}
		}
		function cleanString(val) {
			if (typeof val !== "string") return "";
			let s = val.trim();
			if (s.startsWith("\"") && s.endsWith("\"") || s.startsWith("'") && s.endsWith("'")) s = s.slice(1, -1).trim();
			return s;
		}
		function parseInnerArgs(raw) {
			if (raw === void 0 || raw === null) return {};
			if (typeof raw === "object" && !Array.isArray(raw)) return raw;
			if (typeof raw === "string") {
				let s = raw.trim();
				if (s.startsWith("\"") && s.endsWith("\"") || s.startsWith("'") && s.endsWith("'")) try {
					const unquoted = JSON.parse(s);
					if (typeof unquoted === "string") s = unquoted.trim();
				} catch {}
				try {
					const parsed = JSON.parse(s);
					if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) return parsed;
					return { value: parsed };
				} catch {
					return { value: raw };
				}
			}
			return { value: raw };
		}
		/**
		* Kept as the projection the card model reads text through, but deliberately
		* lossless: an MCP envelope carries images and structured blocks too, and this
		* function used to keep only the `text` ones. Decoding now belongs to
		* `unwrapToolPayload()`, which runs over the full text.
		*/
		function cleanResultText(text) {
			return text;
		}
		function mirrorInfo(block) {
			const a = parseArgs(block);
			if (a === null) return null;
			let tool = typeof a.tool === "string" ? a.tool : "";
			if (tool === "") return null;
			let input = {};
			const raw = a.input;
			if (typeof raw === "object" && raw !== null && !Array.isArray(raw)) input = raw;
			else if (typeof raw === "string") try {
				const p = JSON.parse(raw);
				if (typeof p === "object" && p !== null && !Array.isArray(p)) input = p;
				else input = { value: raw };
			} catch {
				input = { value: raw };
			}
			let server = typeof a.server === "string" && a.server !== "" ? cleanString(a.server) : void 0;
			if (/^(call_mcp_tool|callMcpTool|call_mcp|mcp_call)$/i.test(tool)) {
				const s = pick(input, "ServerName", "server_name", "serverName", "server");
				if (s) server = cleanString(s);
				const innerTool = pick(input, "ToolName", "tool_name", "toolName", "name", "tool");
				const rawInner = input.Arguments ?? input.arguments ?? input.args ?? input.parameters ?? input.params ?? input.input;
				if (innerTool) {
					tool = cleanString(innerTool);
					input = parseInnerArgs(rawInner);
				}
			} else if (tool.startsWith("mcp__")) {
				const parts = tool.slice(5).split("__");
				if (parts.length >= 2) {
					server = parts[0];
					tool = parts.slice(1).join("__");
				}
			} else {
				const bridge = /^mcp_([A-Za-z0-9][A-Za-z0-9._-]*?)_([A-Za-z][A-Za-z0-9_:.-]*)$/.exec(tool);
				if (bridge !== null && !tool.startsWith("mcp__")) {
					server = bridge[1];
					tool = bridge[2];
				}
			}
			return {
				tool,
				input,
				...server ? { server } : {}
			};
		}
		function pick(input, ...keys) {
			for (const k of keys) {
				const v = input[k];
				if (typeof v === "string" && v !== "") return v;
			}
		}
		function num(input, ...keys) {
			for (const k of keys) {
				const v = input[k];
				if (typeof v === "number" && Number.isFinite(v)) return v;
			}
		}
		function resultText(block) {
			const settled = block;
			if (!Array.isArray(settled.content)) return "";
			const parts = [];
			for (const b of settled.content) if (b && typeof b === "object" && b.type === "text" && typeof b.text === "string") parts.push(b.text);
			return cleanResultText(parts.join("\n"));
		}
		function isSettled(block) {
			return block.kind === "tool-result" || "content" in block;
		}
		function isError(block) {
			const settled = block;
			return settled.isError === true || settled.error !== void 0 && settled.error !== null;
		}
		/**
		* True when a mirrored `agy_tool` card recorded DSH's transient
		* `ToolNotFoundError: Error: unknown tool "agy_tool"` (e.g. plugin reloaded or
		* `tools` sub-fiber restarted between span cut and dispatch). The underlying
		* agy tool had already completed, so this must not display as a red tool error.
		*/
		function isTransientMirrorToolNotFound(block) {
			if (!isError(block)) return false;
			const text = resultText(block);
			if (isMirrorToolNotFoundText(text)) return true;
			return block.error?.code === "UNKNOWN_TOOL" && /\bagy_tool\b/i.test(text);
		}
		const CARD_IMAGE_PATH_RE = /(?<![\w:/])(?:file:\/\/\/?)?(?:[A-Za-z]:[\\/]|\\\\wsl\.localhost\\|\/|~\/)[^\s"'`<>|)\]]+?\.(?:png|jpe?g|webp|gif|bmp|avif)\b/gi;
		/** Extract local image paths / file:// image URIs from tool output text. */
		function extractImagePathsFromText(text) {
			if (!text) return [];
			const out = [];
			const seen = /* @__PURE__ */ new Set();
			for (const m of text.matchAll(CARD_IMAGE_PATH_RE)) {
				let p = m[0].trim();
				if (p.startsWith("file://")) {
					p = p.slice(7);
					if (/^\/[A-Za-z]:/.test(p)) p = p.slice(1);
				}
				if (p === "" || seen.has(p)) continue;
				seen.add(p);
				out.push(p);
			}
			return out;
		}
		//#endregion
		//#region src/client/toolview/payload.ts
		const MAX_DEPTH = 5;
		const MAX_IMAGES = 6;
		/** Base64 characters kept across all images (≈3 MB of encoded payload). */
		const MAX_IMAGE_CHARS = 3e6;
		/** Envelopes are pretty-printed only while they stay readable inline. */
		const MAX_PRETTY_CHARS = 2e4;
		function addImage(out, src) {
			if (out.images.length >= MAX_IMAGES) return;
			if (out.imageChars + src.length > MAX_IMAGE_CHARS) return;
			out.images.push(src);
			out.imageChars += src.length;
		}
		function dataUrl(data, mime) {
			if (typeof data !== "string" || data === "") return null;
			const type = typeof mime === "string" && mime !== "" ? mime : "image/png";
			return data.startsWith("data:") ? data : `data:${type};base64,${data}`;
		}
		/** ACP/MCP image blocks come as either `data`+`mimeType` or a plain URL. */
		function imageSource(node) {
			const direct = dataUrl(node.data ?? node.Data, node.mimeType ?? node.mime_type ?? node.MimeType);
			if (direct !== null) return direct;
			const uri = node.uri ?? node.url ?? node.Uri ?? node.Url;
			return typeof uri === "string" && /^(data:|https?:\/\/)/.test(uri) ? uri : null;
		}
		function collect(node, depth, out) {
			if (depth > MAX_DEPTH || node === null || node === void 0) return;
			if (Array.isArray(node)) {
				for (const item of node) collect(item, depth + 1, out);
				return;
			}
			if (typeof node === "string") {
				if (node !== "") out.texts.push(node);
				return;
			}
			if (typeof node !== "object") return;
			const rec = node;
			const type = typeof rec.type === "string" ? rec.type : typeof rec.Type === "string" ? rec.Type : "";
			if (type === "image" || type === "Image") {
				const src = imageSource(rec);
				if (src !== null) addImage(out, src);
				else out.texts.push("[image]");
				return;
			}
			if (type === "resource_link" || type === "resource" || type === "ResourceLink") {
				const name = rec.name ?? rec.Name ?? rec.title ?? rec.Title;
				const uri = rec.uri ?? rec.Uri ?? rec.resource;
				const label = typeof name === "string" && name !== "" ? name : void 0;
				const href = typeof uri === "string" && uri !== "" ? uri : void 0;
				if (label !== void 0 || href !== void 0) out.texts.push(`[${label ?? "resource"}] ${href ?? ""}`.trim());
				return;
			}
			if (type === "terminal" || type === "terminal_output") {
				const exit = rec.exitCode ?? rec.exit_code;
				if (typeof exit === "number" && exit !== 0) out.texts.push(`[exit code ${exit}]`);
				const body = rec.output ?? rec.text ?? rec.content;
				if (body !== void 0) collect(body, depth + 1, out);
				return;
			}
			const content = rec.content ?? rec.Content;
			if (content !== void 0 && Array.isArray(content)) {
				collect(content, depth + 1, out);
				return;
			}
			const results = rec.results ?? rec.Results;
			if (Array.isArray(results)) {
				for (const entry of results) {
					const inner = entry?.result;
					collect(inner ?? entry, depth + 1, out);
				}
				return;
			}
			if (content !== void 0 && typeof content === "object") {
				collect(content, depth + 1, out);
				return;
			}
			if (type === "text" || type === "Text") {
				const text = rec.text ?? rec.Text;
				if (typeof text === "string" && text !== "") out.texts.push(text);
				return;
			}
			const text = rec.text ?? rec.Text;
			if (typeof text === "string" && text !== "") {
				out.texts.push(text);
				return;
			}
			out.texts.push(JSON.stringify(rec, null, 2));
		}
		/** Pretty-print a minified JSON document so JSON answers stop being one long line. */
		function prettyJson(text) {
			const trimmed = text.trim();
			if (!/^[[{]/.test(trimmed) || trimmed.length > MAX_PRETTY_CHARS) return null;
			const newlines = trimmed.split("\n").length - 1;
			try {
				const value = JSON.parse(trimmed);
				if (value === null || typeof value !== "object") return null;
				const pretty = JSON.stringify(value, null, 2);
				if (newlines > 3 || pretty.length > MAX_PRETTY_CHARS) return null;
				return pretty === trimmed ? null : pretty;
			} catch {
				return null;
			}
		}
		/**
		* Decode one tool result text into its payload.
		*
		* Plain text passes through untouched; a JSON envelope is unwrapped; a
		* minified JSON answer becomes readable JSON.
		*/
		function unwrapToolPayload(text) {
			if (text === "") return {
				text,
				images: [],
				unwrapped: false
			};
			const trimmed = text.trim();
			if (!/^[[{]/.test(trimmed)) return {
				text,
				images: [],
				unwrapped: false
			};
			let value;
			try {
				value = JSON.parse(trimmed);
			} catch {
				return {
					text,
					images: [],
					unwrapped: false
				};
			}
			const out = {
				texts: [],
				images: [],
				imageChars: 0
			};
			collect(value, 0, out);
			const joined = out.texts.join("\n").trim();
			const envelope = value !== null && typeof value === "object" && (Array.isArray(value.content) || Array.isArray(value.results));
			if (joined === "" && out.images.length === 0) {
				if (envelope) return {
					text: "",
					images: [],
					unwrapped: true
				};
				const pretty = prettyJson(text);
				return {
					text: pretty ?? text,
					images: [],
					unwrapped: pretty !== null
				};
			}
			return {
				text: joined,
				images: out.images,
				unwrapped: true
			};
		}
		//#endregion
		//#region src/common/checklist.ts
		/** Normalize agy / markdown / JSON status variants onto the 5 canonical step states. */
		function normalizeChecklistStatus(raw) {
			if (typeof raw !== "string") return "pending";
			const s = raw.trim().toLowerCase();
			if (s === "done" || s === "completed" || s === "complete" || s === "x") return "done";
			if (s === "in_progress" || s === "in-progress" || s === "in progress" || s === "active" || s === "running" || s === ">" || s === "/") return "in_progress";
			if (s === "skipped" || s === "skip" || s === "canceled" || s === "cancelled" || s === "-") return "skipped";
			if (s === "failed" || s === "fail" || s === "error" || s === "!") return "failed";
			return "pending";
		}
		const CHECKLIST_LINE_RE = /^\s*-\s*\[( |x|X|>|\/|-|!)\]\s+(.+?)\s*$/;
		/** Parse Antigravity checklist markdown (`- [ ]`, `- [>]`, `- [/]`, `- [x]`, `- [-]`, `- [!]`). */
		function parseChecklistMarkdown(md) {
			if (typeof md !== "string" || md.trim() === "") return [];
			const items = [];
			for (const line of md.split(/\r?\n/)) {
				const m = CHECKLIST_LINE_RE.exec(line);
				if (!m) continue;
				const title = m[2].trim();
				if (title === "") continue;
				items.push({
					title,
					status: normalizeChecklistStatus(m[1])
				});
			}
			return items;
		}
		function parseStepEntry(entry) {
			if (typeof entry === "string") {
				const parsed = parseChecklistMarkdown(entry);
				if (parsed.length > 0) return parsed[0];
				const trimmed = entry.trim();
				return trimmed !== "" ? {
					title: trimmed,
					status: "pending"
				} : null;
			}
			if (typeof entry !== "object" || entry === null) return null;
			const rec = entry;
			const rawTitle = rec.title ?? rec.Title ?? rec.content ?? rec.Content ?? rec.text ?? rec.name;
			const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
			if (title === "") return null;
			return {
				title,
				status: normalizeChecklistStatus(rec.status ?? rec.Status ?? rec.state)
			};
		}
		/**
		* Extract structured checklist items from `update_steps` / `todo_write` args
		* (`steps` / `Steps` / `todos`), falling back to markdown checklists in
		* `input.markdown`, `input.output`, or `fallbackText`.
		*/
		function parseChecklistSteps(input, fallbackText) {
			if (Array.isArray(input)) {
				const items = input.map(parseStepEntry).filter((x) => x !== null);
				if (items.length > 0) return items;
			}
			if (typeof input === "object" && input !== null) {
				const rec = input;
				for (const key of [
					"steps",
					"Steps",
					"todos",
					"items"
				]) {
					const candidate = rec[key];
					if (Array.isArray(candidate)) {
						const items = candidate.map(parseStepEntry).filter((x) => x !== null);
						if (items.length > 0) return items;
					}
				}
				for (const key of [
					"markdown",
					"Markdown",
					"output",
					"Output"
				]) {
					const candidate = rec[key];
					if (typeof candidate === "string") {
						const items = parseChecklistMarkdown(candidate);
						if (items.length > 0) return items;
					}
				}
			}
			if (typeof fallbackText === "string") {
				const items = parseChecklistMarkdown(fallbackText);
				if (items.length > 0) return items;
			}
			return [];
		}
		function markdownBoxFor(status) {
			switch (status) {
				case "done": return "[x]";
				case "in_progress": return "[>]";
				case "skipped": return "[-]";
				case "failed": return "[!]";
				default: return "[ ]";
			}
		}
		/** Format checklist steps using Antigravity's canonical `- [box] title` syntax. */
		function formatChecklistMarkdown(steps) {
			return steps.map((s) => `- ${markdownBoxFor(s.status)} ${s.title}`).join("\n");
		}
		/** Compute step counts and active step title matching Antigravity's `stepTray`. */
		function summarizeChecklist(steps) {
			let done = 0;
			let inProgress = 0;
			let pending = 0;
			let skipped = 0;
			let failed = 0;
			let activeTitle = "";
			for (const s of steps) if (s.status === "done") done++;
			else if (s.status === "in_progress") {
				inProgress++;
				if (activeTitle === "") activeTitle = s.title;
			} else if (s.status === "skipped") skipped++;
			else if (s.status === "failed") failed++;
			else pending++;
			return {
				done,
				total: steps.length,
				inProgress,
				pending,
				skipped,
				failed,
				activeTitle
			};
		}
		//#endregion
		//#region src/client/toolview/extended-model.ts
		const SUBAGENT_TOOLS = /* @__PURE__ */ new Set([
			"invoke_subagent",
			"define_subagent",
			"manage_subagents",
			"send_message"
		]);
		const BROWSER_TOOLS = /* @__PURE__ */ new Set([
			"open_browser_url",
			"navigate_page",
			"take_screenshot",
			"capture_browser_screenshot",
			"read_browser_page",
			"click",
			"click_element",
			"fill",
			"fill_form",
			"type_text",
			"press_key",
			"evaluate_script",
			"list_pages",
			"new_page",
			"select_page",
			"close_page",
			"wait_for",
			"hover",
			"drag",
			"scroll",
			"browser_subagent"
		]);
		function badge(label, tone = "neutral") {
			return label && label.trim() !== "" ? [{
				label: label.trim(),
				tone
			}] : [];
		}
		function classifyExtendedCard(tool, input, desc, out, raw, server) {
			if (tool === "update_steps" || tool === "todo_write" || Array.isArray(input.steps)) {
				const steps = parseChecklistSteps(input, out);
				if (steps.length > 0 || tool === "update_steps" || tool === "todo_write") {
					const sum = summarizeChecklist(steps);
					const progress = translateOr("tv.checklistProgress", "{done}/{total} steps", {
						done: sum.done,
						total: sum.total
					});
					const detail = sum.activeTitle ? `${progress} · ${sum.activeTitle}` : sum.inProgress > 1 ? `${progress} · ${translateOr("tv.checklistInProgress", "{count} in progress", { count: sum.inProgress })}` : progress;
					const badges = [
						...badge(progress, sum.done === sum.total && sum.total > 0 ? "ok" : sum.inProgress > 0 ? "accent" : "neutral"),
						...sum.inProgress > 0 ? badge(translateOr("tv.checklistInProgress", "{count} in progress", { count: sum.inProgress }), "accent") : [],
						...sum.skipped > 0 ? badge(translateOr("tv.checklistSkipped", "{count} skipped", { count: sum.skipped }), "neutral") : [],
						...sum.failed > 0 ? badge(translateOr("tv.checklistFailed", "{count} failed", { count: sum.failed }), "warn") : []
					];
					const markdownOut = out !== "" && !/^OK$/i.test(out.trim()) ? out : formatChecklistMarkdown(steps);
					const cleanDesc = desc && /^steps:\s+/i.test(desc) ? desc.replace(/^steps:\s+/i, "") : desc;
					return {
						kind: "checklist",
						tool,
						server,
						title: steps.length > 0 ? detail : cleanDesc ?? detail,
						checklist: steps,
						badges,
						output: markdownOut,
						raw
					};
				}
			}
			if (tool === "update_focus" || typeof input.focus === "string" && tool.includes("focus")) {
				const rawFocus = pick(input, "focus", "Focus", "title", "Title");
				const cleanDesc = desc && /^focus:\s+/i.test(desc) ? desc.replace(/^focus:\s+/i, "") : desc;
				const focus = rawFocus ?? cleanDesc;
				return {
					kind: "focus",
					tool,
					server,
					title: focus || tool.replace(/_/g, " "),
					badges: badge(translateOr("tv.focus", "Focus"), "accent"),
					...focus ? { brief: focus } : {},
					output: out !== "" && !/^OK$/i.test(out.trim()) ? out : "",
					raw
				};
			}
			if (tool === "swarm") {
				const action = pick(input, "action", "Action") ?? "status";
				const name = pick(input, "name", "Name", "title", "Title");
				const model = pick(input, "model", "Model");
				const workspace = pick(input, "workspace", "Workspace");
				const n = num(input, "n", "N");
				const tasks = Array.isArray(input.tasks) ? input.tasks : void 0;
				const brief = pick(input, "brief", "Brief", "title", "Title");
				const badges = [
					...badge(action, "accent"),
					...badge(name, "ok"),
					...badge(workspace),
					...badge(model),
					...n !== void 0 ? badge(`×${n}`) : tasks ? badge(`${tasks.length} tasks`) : []
				];
				return {
					kind: "swarm",
					tool,
					server,
					title: desc ?? (name ? `${action} · ${name}` : `swarm · ${action}`),
					badges,
					...brief ? { brief } : {},
					output: out,
					raw
				};
			}
			if (tool === "run_workflow") {
				const scriptPath = pick(input, "ScriptPath", "script_path", "scriptPath");
				const cwd = pick(input, "Cwd", "cwd");
				const script = pick(input, "Script", "script");
				const wfDesc = pick(input, "Description", "description") ?? desc;
				const fileName = scriptPath ? scriptPath.split(/[/\\]/).pop() : void 0;
				const badges = [...badge(fileName ?? (script ? "inline python" : void 0), "accent"), ...badge(cwd)];
				return {
					kind: "workflow",
					tool,
					server,
					title: wfDesc ?? fileName ?? "Python workflow",
					badges,
					...script ? { brief: script } : {},
					...scriptPath ? { path: scriptPath } : {},
					output: out,
					raw
				};
			}
			if (tool === "schedule") {
				const cron = pick(input, "CronExpression", "cron_expression", "cron");
				const secs = num(input, "DurationSeconds", "duration_seconds");
				const isDaemon = input.IsDaemon === true || input.is_daemon === true;
				const cond = pick(input, "TimerCondition", "timer_condition");
				const prompt = pick(input, "Prompt", "prompt");
				const when = cron ? `cron: ${cron}` : secs !== void 0 ? `${secs}s timer` : "schedule";
				const badges = [
					...badge(when, "accent"),
					...isDaemon ? badge("daemon", "ok") : [],
					...badge(cond && cond !== "never" ? `cancel: ${cond}` : void 0)
				];
				return {
					kind: "schedule",
					tool,
					server,
					title: desc ?? when,
					badges,
					...prompt ? { brief: prompt } : {},
					output: out,
					raw
				};
			}
			if (tool === "manage_task") {
				const action = pick(input, "Action", "action") ?? "list";
				const taskId = pick(input, "TaskId", "task_id");
				const taskInput = pick(input, "Input", "input");
				const badges = [...badge(action, action === "kill" ? "warn" : "accent"), ...badge(taskId)];
				return {
					kind: "task",
					tool,
					server,
					title: desc ?? (taskId ? `${action} · ${taskId}` : action),
					badges,
					...taskInput ? { brief: taskInput } : {},
					output: out,
					raw
				};
			}
			if (SUBAGENT_TOOLS.has(tool)) {
				const role = pick(input, "Role", "role", "Name", "name");
				const typeName = pick(input, "TypeName", "typeName");
				const action = pick(input, "Action", "action");
				const recipient = pick(input, "Recipient", "recipient");
				const model = pick(input, "Model", "model");
				const workspace = pick(input, "Workspace", "workspace");
				const body = pick(input, "Prompt", "prompt", "Message", "message", "Description", "description");
				return {
					kind: "subagent",
					tool,
					server,
					title: desc ?? (role && typeName ? `${role} (${typeName})` : role ?? typeName ?? (recipient ? `→ ${recipient}` : action ? `${tool} · ${action}` : tool)),
					badges: [
						...badge(tool === "invoke_subagent" ? void 0 : tool, "accent"),
						...badge(action),
						...badge(typeName),
						...badge(model && model !== "inherit" ? model : void 0),
						...badge(workspace && workspace !== "inherit" ? workspace : void 0, "ok"),
						...badge(recipient)
					],
					...body ? { brief: body } : {},
					output: out,
					raw
				};
			}
			const isBrowserServer = server !== void 0 && /browser|chrome|playwright|puppeteer/i.test(server);
			if (BROWSER_TOOLS.has(tool) || isBrowserServer) {
				const url = pick(input, "Url", "url", "PageUrl", "pageUrl");
				const selector = pick(input, "Selector", "selector", "Element", "element", "Text", "text", "Value", "value");
				const script = pick(input, "Script", "script", "Function", "function", "Expression", "expression");
				const images = extractImagePathsFromText(out);
				const badges = [...badge(tool, "accent"), ...badge(server)];
				return {
					kind: "browser",
					tool,
					server,
					title: desc ?? url ?? selector ?? tool.replace(/_/g, " "),
					badges,
					...url ? { url } : {},
					...script || selector ? { brief: script ?? selector } : {},
					...images[0] ? {
						imagePath: images[0],
						imagePaths: images
					} : {},
					output: out,
					raw
				};
			}
			return null;
		}
		//#endregion
		//#region src/client/toolview/format.ts
		function relativize(p, cwd, home) {
			if (cwd && p.startsWith(cwd)) {
				const rel = p.slice(cwd.length).replace(/^[/\\]+/, "");
				return rel !== "" ? rel : p;
			}
			if (home && p.startsWith(home)) return "~" + p.slice(home.length);
			return p;
		}
		function clip(s, max) {
			return s.length > max ? s.slice(0, max) + "\n… (+" + (s.length - max) + " chars)" : s;
		}
		function trimTrailingBlankLines(s) {
			return s.replace(/[\t ]*\r?\n[\t ]*(\r?\n[\t ]*)*$/, "\n");
		}
		function previewLine(model, cwd, home) {
			if (model.kind === "diff") {
				const rel = relativize(model.path ?? "file", cwd, home);
				const display = rel.length > 40 ? "…" + rel.slice(-40) : rel;
				return model.oldText != null ? `± ${display}` : `+ ${display}`;
			}
			const out = model.output;
			if (out !== void 0 && out !== "") {
				const first = out.split("\n").find((l) => l.trim() !== "");
				if (first !== void 0 && first.trim() !== "") return first.trim().slice(0, 80);
			}
		}
		function cls(...names) {
			return names.filter((n) => typeof n === "string" && n !== "").join(" ");
		}
		/**
		* Locale lookup with an English fallback: the mirror card renders through
		* host-provided `t` when the registration declares the namespace, but tests
		* and hosts without the seat call it bare. The old literals were mixed
		* 中文 and English as BOTH fallback and primary, so non-Chinese users saw
		* Chinese buttons on mirror cards.
		*/
		function tr$1(t, key, fallback, params) {
			if (typeof t === "function") try {
				const v = t(key, params);
				if (typeof v === "string" && v !== "" && v !== key) return fillTemplate(v, params);
			} catch {}
			return params !== void 0 ? fillTemplate(fallback, params) : fallback;
		}
		function displayTitle(model, t) {
			switch (model.kind) {
				case "terminal": return tr$1(t, "tv.command", "Command");
				case "diff": return model.tool === "write_to_file" || model.tool === "write_file" || model.tool === "create_file" ? tr$1(t, "tv.write", "Write") : tr$1(t, "tv.edit", "Edit");
				case "read": return tr$1(t, "tv.read", "Read");
				case "search": return model.tool === "search_web" || model.tool === "web_search" ? tr$1(t, "tv.webSearch", "Web Search") : tr$1(t, "tv.search", "Search");
				case "list": return tr$1(t, "tv.list", "List");
				case "delete": return tr$1(t, "tv.delete", "Delete");
				case "question": return tr$1(t, "tv.question", "Question");
				case "image": return tr$1(t, "tv.image", "Image");
				case "swarm": return tr$1(t, "tv.swarm", "Swarm");
				case "workflow": return tr$1(t, "tv.workflow", "Workflow");
				case "schedule": return tr$1(t, "tv.schedule", "Schedule");
				case "task": return tr$1(t, "tv.task", "Task");
				case "subagent": return tr$1(t, "tv.subagent", "Subagent");
				case "browser": return tr$1(t, "tv.browser", "Browser");
				case "checklist": return tr$1(t, "tv.checklist", "Checklist");
				case "focus": return tr$1(t, "tv.focus", "Focus");
				default:
					if (model.tool && model.tool !== "agy_tool") return model.server ? `${model.server}: ${model.tool}` : model.tool.replace(/_/g, " ");
					return tr$1(t, "tv.tool", "Tool");
			}
		}
		function displaySummary(model, cwd, home, t) {
			if (model.kind === "checklist" && model.checklist && model.checklist.length > 0) {
				const sum = summarizeChecklist(model.checklist);
				const progress = t ? tr$1(t, "tv.checklistProgress", "{done}/{total} steps", {
					done: sum.done,
					total: sum.total
				}) : translateOr("tv.checklistProgress", "{done}/{total} steps", {
					done: sum.done,
					total: sum.total
				});
				if (sum.activeTitle) return `${progress} · ${sum.activeTitle}`;
				if (sum.inProgress > 1) return `${progress} · ${t ? tr$1(t, "tv.checklistInProgress", "{count} in progress", { count: sum.inProgress }) : translateOr("tv.checklistInProgress", "{count} in progress", { count: sum.inProgress })}`;
				return progress;
			}
			if (model.kind === "focus") return model.brief || model.title;
			if (model.kind === "terminal") return model.command ?? model.title;
			if (model.kind === "diff") return relativize(model.path ?? "file", cwd, home);
			if (model.kind === "read") {
				const rawPath = model.path ?? "";
				return rawPath !== "" ? relativize(rawPath, cwd, home) : model.title;
			}
			if (model.kind === "search") return model.title.replace(/^(Web search|Search)\s*/i, "") || model.title;
			if (model.kind === "list") return model.title.replace(/^List\s*(directory\s*)?/i, "") || model.title;
			if (model.kind === "question") return model.title;
			if (model.kind === "image") return model.prompt || model.title;
			if (model.server && model.title.startsWith(`${model.server}: `)) return model.title.slice(model.server.length + 2);
			return model.title;
		}
		function diffStat(model) {
			if (model.kind !== "diff") return null;
			const oldText = model.oldText ?? "";
			const newText = model.newText ?? "";
			const oldLines = oldText === "" ? 0 : oldText.split("\n").length;
			const newLines = newText === "" ? 0 : newText.split("\n").length;
			if (oldLines === 0 && newLines === 0) return null;
			if (oldLines === 0) return `+${newLines}`;
			return `+${newLines} -${oldLines}`;
		}
		//#endregion
		//#region src/client/toolview/card-model.ts
		const TERMINAL_TOOLS = /* @__PURE__ */ new Set([
			"run_command",
			"bash",
			"execute_command",
			"ops_bash",
			"sh",
			"shell",
			"pwsh",
			"powershell",
			"shell_command"
		]);
		const DIFF_TOOLS = /* @__PURE__ */ new Set([
			"replace_file_content",
			"edit_file",
			"replace_in_file",
			"edit",
			"write_to_file",
			"write_file",
			"create_file",
			"write",
			"apply_patch"
		]);
		const READ_TOOLS = /* @__PURE__ */ new Set([
			"read_file",
			"view_file",
			"read",
			"open_file"
		]);
		const SEARCH_TOOLS = /* @__PURE__ */ new Set([
			"find_by_name",
			"glob",
			"ops_glob",
			"search_files",
			"grep_search",
			"search",
			"ops_grep",
			"search_file_content",
			"grep",
			"search_web",
			"web_search"
		]);
		const LIST_TOOLS = /* @__PURE__ */ new Set([
			"list_dir",
			"ls",
			"list_directory"
		]);
		const DELETE_TOOLS = /* @__PURE__ */ new Set([
			"delete_file",
			"remove_file",
			"rm"
		]);
		const QUESTION_TOOLS = /* @__PURE__ */ new Set([
			"ask_question",
			"ask",
			"question"
		]);
		const IMAGE_TOOLS = /* @__PURE__ */ new Set([
			"generate_image",
			"create_image",
			"render_image"
		]);
		function buildCardModel(block, payload, cwd, home) {
			const info = mirrorInfo(block);
			if (info === null) return {
				kind: "generic",
				title: "agy_tool",
				output: payload.text,
				raw: parsedArgsRaw(block)
			};
			const { tool, input } = info;
			const out = payload.text;
			const desc = pick(input, "Description", "description", "toolAction", "toolSummary", "Instruction", "instruction");
			if (tool === "invoke_subagent") {
				const directRole = pick(input, "Role", "role");
				const directTypeName = pick(input, "TypeName", "typeName");
				const prompt = pick(input, "Prompt", "prompt") ?? "";
				if (directTypeName && /image[-_\s]?gen/i.test(directTypeName) || directRole && /image[-_\s]?gen/i.test(directRole)) {
					const paths = extractImagePathsFromText(out);
					const imageName = pick(input, "ImageName", "image_name", "name") ?? (paths[0]?.split(/[/\\]/).pop() || "image");
					const ratio = pick(input, "AspectRatio", "aspect_ratio") ?? "1:1";
					return {
						kind: "image",
						tool,
						server: info.server,
						title: desc ?? `Generate Image · ${imageName}`,
						prompt,
						imageName,
						aspectRatio: ratio,
						...paths[0] ? {
							imagePath: paths[0],
							imagePaths: paths
						} : {},
						output: out,
						raw: parsedArgsRaw(block)
					};
				}
			}
			const extended = classifyExtendedCard(tool, input, desc, out, parsedArgsRaw(block), info.server);
			if (extended !== null) return extended;
			if (QUESTION_TOOLS.has(tool)) {
				const questionsRaw = input.questions ?? input.Questions;
				const questions = Array.isArray(questionsRaw) ? questionsRaw : [];
				const qTitle = questions[0]?.question ?? desc ?? "Ask Question";
				return {
					kind: "question",
					tool,
					server: info.server,
					title: qTitle,
					output: out,
					questions,
					raw: parsedArgsRaw(block)
				};
			}
			if (IMAGE_TOOLS.has(tool)) {
				const prompt = pick(input, "Prompt", "prompt") ?? "";
				const name = pick(input, "ImageName", "image_name", "name") ?? "image";
				const ratio = pick(input, "AspectRatio", "aspect_ratio") ?? "1:1";
				const paths = extractImagePathsFromText(out);
				return {
					kind: "image",
					tool,
					server: info.server,
					title: desc ?? `Generate Image · ${name}`,
					prompt,
					imageName: name,
					aspectRatio: ratio,
					...paths[0] ? {
						imagePath: paths[0],
						imagePaths: paths
					} : {},
					output: out,
					raw: parsedArgsRaw(block)
				};
			}
			if (TERMINAL_TOOLS.has(tool)) {
				const command = pick(input, "CommandLine", "command_line", "command", "cmd", "Cmd") ?? (desc && desc.startsWith("$ ") ? desc.replace(/\s*·\s*.*$/, "").replace(/^\$\s*/, "") : void 0) ?? JSON.stringify(input);
				const cwdVal = pick(input, "Cwd", "cwd", "WorkingDirectory", "working_directory", "workdir", "WorkDir") ?? cwd;
				const rowTitle = desc !== void 0 && !desc.startsWith("$ ") && desc !== command ? desc + " · " + command : command;
				return {
					kind: "terminal",
					tool,
					server: info.server,
					title: rowTitle,
					command,
					...cwdVal !== void 0 ? { cwd: cwdVal } : {},
					output: out
				};
			}
			if (DIFF_TOOLS.has(tool)) {
				const rawPath = pick(input, "TargetFile", "target_file", "path", "file_path", "Path", "FilePath", "AbsolutePath", "targetFile", "filename", "FileName") ?? "file";
				const path = relativize(rawPath, cwd, home);
				const oldText = pick(input, "TargetContent", "target_content", "old_string", "oldText", "OldString", "OldText", "targetContent") ?? null;
				const newText = pick(input, "ReplacementContent", "replacement_content", "new_string", "newText", "content", "NewString", "NewText", "Content", "replacementContent", "CodeContent", "code_content", "contents", "FileContents", "codeContent") ?? "";
				const action = tool === "write_to_file" || tool === "write_file" || tool === "create_file" ? "Write" : "Edit";
				const isGenericDesc = desc !== void 0 && /^(file edit|editing file|write file|writing file|file write|edit file|editing|writing|file create|creating file)$/i.test(desc.trim());
				const title = desc !== void 0 && !isGenericDesc && !desc.includes(path) ? `${action} ${path} · ${desc}` : `${action} ${path}`;
				return {
					kind: "diff",
					tool,
					server: info.server,
					title,
					path: rawPath,
					oldText,
					newText,
					output: out
				};
			}
			if (READ_TOOLS.has(tool)) {
				const path = pick(input, "AbsolutePath", "absolute_path", "TargetFile", "target_file", "path", "file_path", "filename", "Path", "FilePath", "FileName", "targetFile") ?? "";
				const offset = num(input, "offset", "Offset") ?? num(input, "StartLine", "start_line");
				const line = offset !== void 0 ? offset > 0 && (tool === "view_file" || tool === "read_file") ? offset : offset + 1 : void 0;
				const isImg = isImageFile(path);
				return {
					kind: isImg ? "image" : "read",
					tool,
					server: info.server,
					title: desc ? `${desc} · ${path}` : path !== "" ? "Read " + path : "Read",
					path,
					output: out,
					isImage: isImg,
					imagePath: isImg ? path : void 0,
					prompt: desc,
					imageName: path.split(/[/\\]/).pop() || "image",
					...path !== "" ? { location: {
						path,
						...line !== void 0 ? { line } : {}
					} } : {}
				};
			}
			if (SEARCH_TOOLS.has(tool)) {
				const rawPat = input.query ?? input.Query ?? input.pattern ?? input.Pattern ?? input.regex ?? input.Regex ?? input.QueryString;
				const q = Array.isArray(rawPat) ? rawPat.join(", ") : typeof rawPat === "string" ? rawPat : pick(input, "query", "Query", "pattern", "Pattern", "regex", "Regex", "QueryString") ?? "";
				return {
					kind: "search",
					tool,
					server: info.server,
					title: desc ?? (q !== "" ? "Search " + q : "Search"),
					output: out
				};
			}
			if (LIST_TOOLS.has(tool)) {
				const path = pick(input, "DirectoryPath", "directory_path", "path", "directory", "Path", "Directory", "SearchDirectory", "search_directory", "AbsolutePath") ?? "";
				return {
					kind: "list",
					tool,
					server: info.server,
					title: desc ?? (path !== "" ? "List " + path : "List directory"),
					output: out
				};
			}
			if (DELETE_TOOLS.has(tool)) {
				const path = pick(input, "TargetFile", "target_file", "path", "file_path", "Path", "FilePath", "AbsolutePath") ?? "";
				return {
					kind: "delete",
					tool,
					server: info.server,
					title: desc ?? "Delete " + path,
					output: out
				};
			}
			const defaultTitle = info.server ? `${info.server}: ${tool}` : tool !== "" ? tool : "agy_tool";
			const title = desc ?? defaultTitle;
			return {
				kind: "generic",
				tool,
				server: info.server,
				title,
				output: out,
				raw: parsedArgsRaw(block)
			};
		}
		/**
		* The reverse MCP bridge registers DSH's own tools inside agy as
		* `mcp_dsh-tools-<port>_<tool>`. Once unwrapped they are ordinary names
		* (`pwsh`, `read`, `edit`), so the card needs to SAY where the tool came from —
		* otherwise a DSH `pwsh` call is indistinguishable from agy's own
		* `run_command`, and the same run mixes two different execution engines.
		*/
		function bridgeBadge(server) {
			return server !== void 0 && /^dsh(-tools)?(-\d+)?$/.test(server) ? [{
				label: "DSH",
				tone: "accent"
			}] : void 0;
		}
		/**
		* One render, one decode: the payload is parsed here so the builders see the
		* tool's answer rather than the JSON envelope that carried it.
		*/
		function mirrorCardModel(block, cwd, home) {
			const payload = unwrapToolPayload(cleanToolOutput(mirrorInfo(block)?.tool ?? "", resultText(block)).body);
			const model = buildCardModel(block, payload, cwd, home);
			const badge = bridgeBadge(model.server);
			const withBadge = badge === void 0 || model.badges !== void 0 ? model : {
				...model,
				badges: badge
			};
			return payload.images.length > 0 ? {
				...withBadge,
				images: payload.images
			} : withBadge;
		}
		//#endregion
		//#region src/client/toolview/extended-styles.ts
		const EXT_CSS = `
.agy-tv-ext-wrap {
	display: flex;
	flex-direction: column;
}
.agy-tv-ext-badges {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 5px;
	padding: 8px 12px;
	border-bottom: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.16));
}
.agy-tv-ext-badge {
	display: inline-flex;
	align-items: center;
	padding: 1px 7px;
	border-radius: 999px;
	font-size: 11px;
	line-height: 16px;
	font-weight: 500;
	background: var(--dsw-alias-bg-l2, rgba(127, 127, 127, 0.1));
	border: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.22));
	color: var(--dsw-alias-label-secondary, #475569);
}
.agy-tv-ext-badge[data-tone="accent"] {
	color: #3b82f6;
	background: rgba(59, 130, 246, 0.1);
	border-color: rgba(59, 130, 246, 0.28);
}
.agy-tv-ext-badge[data-tone="ok"] {
	color: #10b981;
	background: rgba(16, 185, 129, 0.1);
	border-color: rgba(16, 185, 129, 0.28);
}
.agy-tv-ext-badge[data-tone="warn"] {
	color: #f59e0b;
	background: rgba(245, 158, 11, 0.12);
	border-color: rgba(245, 158, 11, 0.3);
}
.agy-tv-ext-url {
	padding: 6px 12px;
	font-size: 11.5px;
	color: var(--dsw-alias-state-business-primary, #2563eb);
	word-break: break-all;
	border-bottom: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.14));
}
.agy-tv-ext-brief {
	margin: 0;
	padding: 8px 12px;
	max-height: 180px;
	overflow: auto;
	white-space: pre-wrap;
	word-break: break-word;
	font-size: 11.5px;
	color: var(--dsw-alias-label-primary, #1e293b);
	background: var(--dsw-alias-bg-l1, rgba(127, 127, 127, 0.04));
	border-bottom: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.14));
}
.agy-tv-ext-shot {
	padding: 8px 12px;
	border-bottom: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.14));
}
.agy-tv-checklist-wrap {
	display: flex;
	flex-direction: column;
}
.agy-tv-checklist-list {
	display: flex;
	flex-direction: column;
	gap: 6px;
	padding: 10px 14px;
	max-height: 360px;
	overflow-y: auto;
	font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif);
	scrollbar-width: thin;
	scrollbar-color: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.2)) transparent;
}
.agy-tv-checklist-row {
	display: flex;
	align-items: flex-start;
	gap: 9px;
	font-size: 13px;
	line-height: 20px;
	color: var(--dsw-alias-label-secondary, #334155);
}
.agy-tv-checklist-row[data-status="done"] {
	color: var(--dsw-alias-label-primary, #0f172a);
}
.agy-tv-checklist-row[data-status="in_progress"] {
	color: var(--dsw-alias-label-primary, #0f172a);
	font-weight: 500;
}
.agy-tv-checklist-row[data-status="pending"] {
	color: var(--dsw-alias-label-tertiary, #64748b);
}
.agy-tv-checklist-row[data-status="skipped"] {
	color: var(--dsw-alias-label-caption, #94a3b8);
	text-decoration: line-through;
}
.agy-tv-checklist-row[data-status="failed"] {
	color: var(--dsw-alias-state-error-primary, #dc2626);
}
.agy-tv-checklist-icon {
	width: 16px;
	height: 16px;
	margin-top: 2px;
	flex: none;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	color: var(--dsw-alias-label-caption, #94a3b8);
}
.agy-tv-checklist-row[data-status="done"] .agy-tv-checklist-icon {
	color: var(--dsw-alias-state-success-primary, #10b981);
}
.agy-tv-checklist-row[data-status="in_progress"] .agy-tv-checklist-icon {
	color: var(--dsw-alias-state-business-primary, #3b82f6);
}
.agy-tv-checklist-row[data-status="failed"] .agy-tv-checklist-icon {
	color: var(--dsw-alias-state-error-primary, #dc2626);
}
.agy-tv-checklist-title {
	flex: 1;
	min-width: 0;
	white-space: pre-wrap;
	word-break: break-word;
}
.agy-tv-checklist-empty {
	padding: 10px 14px;
	font-size: 12.5px;
	color: var(--dsw-alias-label-tertiary, #64748b);
}
`;
		function ensureExtendedToolStyles() {
			const doc = globalThis.document;
			if (!doc) return;
			const styleId = "dsh-agy-link-toolview-ext-css";
			if (doc.getElementById(styleId) === null) {
				const st = doc.createElement("style");
				st.id = styleId;
				st.textContent = EXT_CSS;
				const host = doc.head ?? doc.documentElement;
				if (host) host.appendChild(st);
			}
		}
		//#endregion
		//#region src/client/toolview/checklist-card.ts
		function stepStatusIcon(status) {
			const common = {
				width: 16,
				height: 16,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.5,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				style: {
					display: "block",
					flexShrink: 0
				},
				"aria-hidden": true
			};
			switch (status) {
				case "done": return hx("svg", common, hx("circle", {
					cx: 8,
					cy: 8,
					r: 6
				}), hx("path", { d: "M5.4 8.2l1.8 1.8 3.5-3.7" }));
				case "in_progress": return hx("svg", common, hx("circle", {
					cx: 8,
					cy: 8,
					r: 6
				}), hx("circle", {
					cx: 8,
					cy: 8,
					r: 2.3,
					fill: "currentColor",
					stroke: "none"
				}));
				case "skipped": return hx("svg", common, hx("circle", {
					cx: 8,
					cy: 8,
					r: 6
				}), hx("path", { d: "M5.5 8h5" }));
				case "failed": return hx("svg", common, hx("circle", {
					cx: 8,
					cy: 8,
					r: 6
				}), hx("path", { d: "M5.8 5.8l4.4 4.4M10.2 5.8l-4.4 4.4" }));
				default: return hx("svg", common, hx("circle", {
					cx: 8,
					cy: 8,
					r: 6
				}));
			}
		}
		function ChecklistCardBody({ model, t }) {
			ensureExtendedToolStyles();
			const h = hx;
			const steps = model.checklist ?? [];
			const badges = model.badges ?? [];
			if (steps.length === 0) return h("div", { className: "agy-tv-checklist-wrap" }, h("div", { className: "agy-tv-checklist-empty" }, model.output && model.output !== "" ? model.output : t ? tr$1(t, "tv.noDetail", "(no detail)") : translateOr("tv.noDetail", "(no detail)")));
			return h("div", { className: "agy-tv-checklist-wrap" }, badges.length > 1 ? h("div", { className: "agy-tv-ext-badges" }, ...badges.map((b, i) => h("span", {
				key: "cb-" + i,
				className: "agy-tv-ext-badge",
				"data-tone": b.tone ?? "neutral"
			}, b.label))) : null, h("div", {
				className: "agy-tv-checklist-list",
				role: "list"
			}, ...steps.map((step, i) => h("div", {
				key: "cs-" + i,
				className: "agy-tv-checklist-row",
				"data-status": step.status,
				role: "listitem"
			}, h("span", { className: "agy-tv-checklist-icon" }, stepStatusIcon(step.status)), h("span", { className: "agy-tv-checklist-title" }, step.title)))));
		}
		//#endregion
		//#region src/client/toolview/extended-cards.ts
		function ExtendedCardBody({ model, t }) {
			ensureExtendedToolStyles();
			const h = hx;
			const badges = model.badges ?? [];
			const outText = model.output !== void 0 && model.output !== "" ? trimTrailingBlankLines(model.output) : void 0;
			const shot = model.imagePath || model.imagePaths?.[0];
			const shotUrl = shot ? buildMediaUrl(shot) : null;
			return h("div", { className: "agy-tv-ext-wrap" }, badges.length > 0 ? h("div", { className: "agy-tv-ext-badges" }, ...badges.map((b, i) => h("span", {
				key: "b-" + i,
				className: "agy-tv-ext-badge",
				"data-tone": b.tone ?? "neutral"
			}, b.label))) : null, model.url ? h("div", { className: "agy-tv-ext-url" }, model.url) : null, model.brief ? h("pre", { className: "agy-tv-ext-brief" }, clip(model.brief, 8e3)) : null, shotUrl && shot ? h("div", { className: "agy-tv-ext-shot" }, h("div", {
				className: "agy-tv-img-preview-box",
				onClick: (e) => {
					e.stopPropagation();
					openLightbox(shotUrl, model.title, shot);
				},
				title: translateOr("image.lightboxHint", "Click to open lightbox")
			}, h("img", {
				className: "agy-tv-img-thumb",
				src: shotUrl,
				alt: model.title,
				loading: "lazy"
			}))) : null, outText !== void 0 ? h("pre", { className: "agy-tv-card-content" }, clip(outText, 16e3)) : !model.brief && !shotUrl ? h("pre", { className: "agy-tv-card-content" }, tr$1(t, "tv.noDetail", "(no detail)")) : null);
		}
		//#endregion
		//#region src/client/toolview/image-card.ts
		function ImageCardBody({ model }) {
			const h = hx;
			const prompt = model.prompt || "";
			const name = model.imageName || "image";
			const ratio = model.aspectRatio || "1:1";
			const primary = model.imagePath || model.path || "";
			const paths = model.imagePaths && model.imagePaths.length > 0 ? model.imagePaths : primary ? [primary] : [];
			const mediaUrls = paths.map((p) => ({
				path: p,
				url: buildMediaUrl(p)
			}));
			return h("div", { className: "agy-tv-img-wrap" }, h("div", { className: "agy-tv-img-meta" }, h("div", {
				className: "agy-tv-img-prompt",
				title: prompt || name
			}, prompt ? `"${prompt}"` : name), h("div", { className: "agy-tv-img-badges" }, h("span", { className: "agy-tv-img-badge" }, ratio), ...paths.map((p, idx) => h("span", {
				key: "path-" + idx,
				className: "agy-tv-img-badge",
				title: p
			}, p.split(/[/\\]/).pop())))), ...mediaUrls.map((item, idx) => h("div", {
				key: "img-" + idx,
				className: "agy-tv-img-preview-box",
				onClick: (e) => {
					e.stopPropagation();
					openLightbox(item.url, prompt || name, item.path);
				},
				title: translateOr("image.lightboxHint", "Click to open lightbox")
			}, h("img", {
				className: "agy-tv-img-thumb",
				src: item.url,
				alt: prompt || name,
				loading: "lazy"
			}))), ...mediaUrls.length === 0 && model.output ? [h("pre", {
				key: "out",
				className: "agy-tv-card-content"
			}, model.output)] : []);
		}
		//#endregion
		//#region src/client/decisions.ts
		const DECISION_CSS = `
.agy-decision-container {
  margin: 10px 0 6px 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-l2, rgba(127, 127, 127, 0.07));
  border: 1px dashed var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.3));
}

.agy-decision-header {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #aaa);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.agy-decision-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.agy-decision-chip {
  background: var(--dsw-alias-bg-l1, rgba(255, 255, 255, 0.05));
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.25));
  color: var(--dsw-alias-label-primary, #eee);
  padding: 5px 12px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;
  user-select: none;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  text-align: left;
  max-width: 100%;
}

.agy-decision-chip:hover {
  background: var(--dsw-alias-bg-hover, rgba(127, 127, 127, 0.18));
  border-color: var(--dsw-alias-border-l4, rgba(127, 127, 127, 0.5));
  transform: translateY(-1px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
}

.agy-decision-chip:active {
  transform: translateY(0);
}

.agy-decision-chip.selected {
  background: rgba(16, 185, 129, 0.15);
  border-color: #10b981;
  color: #10b981;
}

.agy-decision-chip-num {
  font-weight: 700;
  opacity: 0.8;
}

.agy-decision-chip-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;
		function injectStyles$5() {
			if (typeof document === "undefined") return;
			const styleId = "dsh-agy-link-decisions-css";
			if (document.getElementById(styleId) === null) {
				const st = document.createElement("style");
				st.id = styleId;
				st.textContent = DECISION_CSS;
				const host = document.head ?? document.documentElement;
				if (host) host.appendChild(st);
			}
		}
		/**
		* Insert text directly into DSH's chat composer
		*/
		function insertTextIntoChatComposer(text) {
			if (typeof document === "undefined" || !text) return false;
			const inputEl = document.querySelector("[data-composer-input]") ?? document.querySelector("[role=\"textbox\"][contenteditable=\"true\"]") ?? document.querySelector("textarea");
			if (!inputEl) return false;
			inputEl.focus();
			if (inputEl instanceof HTMLTextAreaElement || inputEl instanceof HTMLInputElement) {
				const start = inputEl.selectionStart ?? inputEl.value.length;
				const end = inputEl.selectionEnd ?? inputEl.value.length;
				inputEl.setRangeText(text, start, end, "end");
				inputEl.dispatchEvent(new Event("input", { bubbles: true }));
				inputEl.dispatchEvent(new Event("change", { bubbles: true }));
				return true;
			}
			try {
				if (document.execCommand("insertText", false, text)) return true;
			} catch {}
			const existing = inputEl.textContent?.trim() ?? "";
			inputEl.textContent = existing ? `${existing} ${text}` : text;
			inputEl.dispatchEvent(new InputEvent("input", {
				bubbles: true,
				inputType: "insertText",
				data: text
			}));
			return true;
		}
		/** Check if text header suggests an actionable decision or choice prompt */
		const DECISION_HEADER_REGEX = /(?:请(?:您)?(?:拍板|指示|决定|选择|决策)|decision|next\s+step|choose|拍板|选择方案)/i;
		/** Extract numbered options or choice items from a decision list */
		function extractOptionsFromList(container) {
			const options = [];
			const listItems = container.querySelectorAll("li");
			if (listItems.length > 0) for (let i = 0; i < listItems.length; i++) {
				const li = listItems[i];
				if (!li) continue;
				const text = (li.textContent ?? "").trim();
				if (!text) continue;
				const m = text.match(/^([0-9]+[、.．:]\s*)?(.*?)(?:[：:—\-·]|\n|$)/);
				const num = m?.[1]?.trim() ?? `${i + 1}.`;
				let title = m?.[2]?.trim() || text.slice(0, 50);
				if (title.length > 40) title = title.slice(0, 40) + "…";
				options.push({
					num,
					title,
					fullText: text
				});
			}
			return options;
		}
		/**
		* Scan DOM for decision prompts and mount interactive choice chips.
		*
		* IDEMPOTENCE (incident 2026-10-23 — "scroll back and forth = insane flashing"):
		* DSH renders these containers inside a TanStack-Virtual list with dynamic
		* measurement (`measureElement` + `anchorTo:"start"`). Injecting a toolbar
		* changes the measured item height, which makes the virtualizer rewrite
		* scrollTop; the resulting re-render rebuilds the markdown/heading nodes
		* (dropping the per-HEADING guard) and this scanner injected the toolbar
		* again — growth on every scroll pass, i.e. a flashing flywheel.
		*
		* Two independent guards now make injection strictly once-per-container:
		*   1. `data-agy-decisions-scanned` on the container, written on EVERY pass
		*      (it used to be read here but never assigned anywhere in the codebase),
		*   2. "a toolbar already exists in this container" — survives React
		*      rebuilding the heading nodes during a virtualizer remount.
		*/
		function scanAndEnhanceDecisions() {
			if (typeof document === "undefined") return;
			if (isInteractionLocked()) return;
			const markdownContainers = document.querySelectorAll("div[class*=\"_markdown_\"], [data-markdown-variant]");
			for (let i = 0; i < markdownContainers.length; i++) {
				const container = markdownContainers[i];
				if (!container) continue;
				if (container.querySelector(".agy-decision-container")) {
					container.dataset.agyDecisionsScanned = "true";
					continue;
				}
				const fp = String((container.textContent ?? "").length);
				if (container.dataset.agyDecisionsScanned === "true" && container.dataset.agyDecisionsFp === fp) continue;
				container.dataset.agyDecisionsFp = fp;
				const headings = container.querySelectorAll("h2, h3, h4, p > strong");
				let attachedAny = false;
				for (let j = 0; j < headings.length; j++) {
					const heading = headings[j];
					if (!heading || heading.dataset.agyDecisionAttached === "true") continue;
					const headingText = (heading.textContent ?? "").trim();
					if (!DECISION_HEADER_REGEX.test(headingText)) continue;
					let sibling = (heading.tagName === "STRONG" && heading.parentElement?.tagName === "P" ? heading.parentElement : heading).nextElementSibling;
					let targetList = null;
					while (sibling) {
						if (sibling.tagName === "OL" || sibling.tagName === "UL") {
							targetList = sibling;
							break;
						}
						if (/^H[1-4]$/.test(sibling.tagName)) break;
						sibling = sibling.nextElementSibling;
					}
					if (!targetList) continue;
					const options = extractOptionsFromList(targetList);
					if (options.length === 0) continue;
					heading.dataset.agyDecisionAttached = "true";
					attachedAny = true;
					const box = document.createElement("div");
					box.className = "agy-decision-container";
					const header = document.createElement("div");
					header.className = "agy-decision-header";
					const headerLabel = document.createElement("span");
					headerLabel.textContent = COPY.quickFill();
					header.appendChild(headerLabel);
					box.appendChild(header);
					const chips = document.createElement("div");
					chips.className = "agy-decision-chips";
					for (const opt of options) {
						const chip = document.createElement("button");
						chip.type = "button";
						chip.className = "agy-decision-chip";
						chip.title = COPY.insertTooltip(opt.fullText);
						const numSpan = document.createElement("span");
						numSpan.className = "agy-decision-chip-num";
						numSpan.textContent = opt.num ?? "👉";
						const textSpan = document.createElement("span");
						textSpan.className = "agy-decision-chip-text";
						textSpan.textContent = opt.title;
						chip.appendChild(numSpan);
						chip.appendChild(textSpan);
						chip.onclick = (e) => {
							e.stopPropagation();
							const cleanText = opt.fullText.replace(/^[0-9]+[、.．:]\s*/, "").trim();
							insertTextIntoChatComposer(COPY.insertPayload((opt.num ? opt.num + " " : "") + cleanText));
							chip.classList.add("selected");
							setTimeout(() => chip.classList.remove("selected"), 1200);
						};
						chips.appendChild(chip);
					}
					box.appendChild(chips);
					targetList.parentNode?.insertBefore(box, targetList.nextSibling);
				}
				container.dataset.agyDecisionsScanned = "true";
				if (attachedAny) container.dataset.agyDecisionsFp = String((container.textContent ?? "").length);
			}
		}
		let decisionChipsDispose = null;
		let decisionScanTimer = null;
		let unbindDecisionSettle = null;
		function scheduleDecisionScan(delayMs = 100) {
			if (isInteractionLocked()) return;
			if (decisionScanTimer !== null) return;
			decisionScanTimer = setTimeout(() => {
				decisionScanTimer = null;
				if (isInteractionLocked()) return;
				scanAndEnhanceDecisions();
			}, delayMs);
		}
		/** Chip copy: localized through the shared bridge (issue #153). */
		const COPY = {
			quickFill: () => translateOr("decision.quickFill", "💬 Click an option to fill it in:"),
			insertTooltip: (text) => translateOr("decision.insertTooltip", "Insert: {text}", { text }),
			insertPayload: (choice) => translateOr("decision.insertPayload", "I choose {choice}", { choice })
		};
		function installDecisionChips() {
			if (typeof window === "undefined" || typeof document === "undefined") return () => {};
			decisionChipsDispose?.();
			injectStyles$5();
			const unbindBody = observeBodyMutations(() => scheduleDecisionScan(100), () => scanAndEnhanceDecisions());
			unbindDecisionSettle = onScrollSettle(() => {
				scheduleDecisionScan(200);
			});
			const dispose = () => {
				unbindBody();
				if (unbindDecisionSettle !== null) {
					unbindDecisionSettle();
					unbindDecisionSettle = null;
				}
				if (decisionScanTimer !== null) {
					clearTimeout(decisionScanTimer);
					decisionScanTimer = null;
				}
				if (decisionChipsDispose === dispose) decisionChipsDispose = null;
			};
			decisionChipsDispose = dispose;
			return dispose;
		}
		//#endregion
		//#region src/client/toolview/question-card.ts
		function QuestionCardBody({ model }) {
			const h = hx;
			const questions = model.questions ?? [];
			const [selectedMap, setSelectedMap] = react().useState({});
			const [inserted, setInserted] = react().useState(false);
			const toggleOption = (qIdx, opt, isMulti) => {
				setSelectedMap((prev) => {
					const next = { ...prev };
					const current = new Set(next[qIdx] ?? []);
					if (isMulti) {
						if (current.has(opt)) current.delete(opt);
						else current.add(opt);
					} else {
						current.clear();
						current.add(opt);
					}
					next[qIdx] = current;
					return next;
				});
			};
			const onInsert = () => {
				const parts = [];
				for (let i = 0; i < questions.length; i++) {
					const sel = Array.from(selectedMap[i] ?? []);
					if (sel.length > 0) parts.push(sel.join("; "));
				}
				if (parts.length > 0) {
					insertTextIntoChatComposer(parts.join("\n"));
					setInserted(true);
					setTimeout(() => setInserted(false), 1500);
				}
			};
			const qNodes = [];
			for (let i = 0; i < questions.length; i++) {
				const q = questions[i];
				if (!q) continue;
				const options = q.options ?? [];
				const isMulti = q.is_multi_select === true;
				const sel = selectedMap[i] ?? /* @__PURE__ */ new Set();
				const optNodes = options.map((opt, oIdx) => {
					const isChecked = sel.has(opt);
					return h("button", {
						key: "opt-" + oIdx,
						type: "button",
						className: cls("agy-tv-q-opt", isChecked && "selected"),
						onClick: (e) => {
							e.stopPropagation();
							toggleOption(i, opt, isMulti);
						}
					}, h("span", { className: cls("agy-tv-q-check", isMulti ? "checkbox" : "radio", isChecked && "checked") }), h("span", { className: "agy-tv-q-opt-text" }, opt));
				});
				qNodes.push(h("div", {
					key: "q-" + i,
					className: "agy-tv-q-item"
				}, h("div", { className: "agy-tv-q-prompt" }, q.question || "Please select:"), h("div", { className: "agy-tv-q-opts" }, ...optNodes)));
			}
			const hasSelection = Object.values(selectedMap).some((s) => s.size > 0);
			return h("div", { className: "agy-tv-question-wrap" }, ...qNodes, h("div", { className: "agy-tv-q-footer" }, h("button", {
				type: "button",
				className: cls("agy-tv-q-insert-btn", hasSelection && "active"),
				disabled: !hasSelection,
				onClick: (e) => {
					e.stopPropagation();
					onInsert();
				}
			}, inserted ? translateOr("question.inserted", "✓ Inserted into the chat") : translateOr("question.insert", "💬 Insert into the chat")), model.output ? h("div", { className: "agy-tv-q-answered" }, translateOr("question.recorded", "Recorded: {value}", { value: String(model.output) })) : null));
		}
		//#endregion
		//#region src/client/toolview/card-bodies.ts
		function CopyButton({ text, labels, t }) {
			const [copied, setCopied] = react().useState(false);
			const copyLabel = labels?.[0] ?? tr$1(t, "code.copy", "Copy");
			const copiedLabel = labels?.[1] ?? tr$1(t, "code.copied", "Copied");
			const onCopy = (e) => {
				e.stopPropagation();
				if (typeof navigator !== "undefined" && navigator.clipboard) navigator.clipboard.writeText(text).then(() => {
					setCopied(true);
					setTimeout(() => setCopied(false), 1500);
				}).catch(() => {
					setCopied(false);
				});
			};
			return hx("button", {
				type: "button",
				className: "agy-tv-copy-btn",
				onClick: onCopy,
				title: copied ? copiedLabel : copyLabel
			}, copied ? IconCheckOutline14(11) : IconCopyOutline16(11), hx("span", null, copied ? copiedLabel : copyLabel));
		}
		/** Per-side render cap: a 5000-line write_to_file used to build 10k DOM rows
		*  inside a max-height:280px pane (99% of them invisible). */
		const DIFF_MAX_LINES = 400;
		function DiffBody({ model, t }) {
			const h = hx;
			const oldText = model.oldText ?? "";
			const newText = model.newText ?? "";
			const rows = [];
			const moreRow = (count, key) => h("div", {
				key,
				className: "agy-tv-diff-line",
				style: { color: "var(--dsw-alias-label-tertiary)" }
			}, tr$1(t, "tv.diffMore", "… {count} more lines not rendered", { count }));
			if (oldText !== "") {
				const lines = oldText.split("\n");
				const shown = Math.min(lines.length, DIFF_MAX_LINES);
				for (let i = 0; i < shown; i++) {
					const line = lines[i];
					rows.push(h("div", {
						key: "del-" + i,
						className: "agy-tv-diff-line agy-tv-diff-del"
					}, h("span", { className: "agy-tv-diff-marker" }, "-"), h("span", { style: { flex: 1 } }, line === "" ? " " : line)));
				}
				if (lines.length > shown) rows.push(moreRow(lines.length - shown, "del-more"));
			}
			if (newText !== "") {
				const lines = newText.split("\n");
				const shown = Math.min(lines.length, DIFF_MAX_LINES);
				for (let i = 0; i < shown; i++) {
					const line = lines[i];
					rows.push(h("div", {
						key: "add-" + i,
						className: "agy-tv-diff-line agy-tv-diff-add"
					}, h("span", { className: "agy-tv-diff-marker" }, "+"), h("span", { style: { flex: 1 } }, line === "" ? " " : line)));
				}
				if (lines.length > shown) rows.push(moreRow(lines.length - shown, "add-more"));
			}
			if (rows.length === 0) rows.push(h("div", {
				key: "empty",
				className: "agy-tv-diff-line",
				style: { color: "var(--dsw-alias-label-tertiary)" }
			}, tr$1(t, "tv.noChanges", "(no textual changes)")));
			return h("div", { className: "agy-tv-diff-list" }, ...rows);
		}
		/** The shared card shell: header row (left cluster + copy action), content, inspect. */
		function cardShell(headerLeft, copyNode, content, inspectNode) {
			return hx("div", { className: "agy-tv-card" }, hx("div", { className: "agy-tv-card-header" }, hx("div", { className: "agy-tv-card-header-left" }, ...headerLeft), copyNode), content, inspectNode);
		}
		function inspectButton(inspect, t) {
			return inspect !== void 0 ? hx("div", {
				key: "ins",
				style: { padding: "4px 8px 6px" }
			}, hx("button", {
				type: "button",
				className: "agy-tv-inspect-btn",
				onClick: inspect
			}, IconInspectOutline12(12), tr$1(t, "code.inspect", "Inspect"))) : null;
		}
		/** Inline images a bridged tool returned inside its payload. */
		function payloadImages(model) {
			const images = model.images ?? [];
			if (images.length === 0) return null;
			return hx("div", { className: "agy-tv-card-images" }, ...images.map((src, i) => hx("img", {
				key: "img-" + i,
				className: "agy-tv-card-image",
				src,
				alt: "",
				loading: "lazy"
			})));
		}
		/** The card's textual answer, preceded by any payload images. */
		function bodyWith(model, text) {
			const images = payloadImages(model);
			const pre = hx("pre", { className: "agy-tv-card-content" }, text);
			return images === null ? pre : hx("div", null, images, pre);
		}
		function terminalBody(model, t, inspectNode) {
			const rawBody = model.output !== void 0 && model.output !== "" ? trimTrailingBlankLines(model.output) : tr$1(t, "tv.noOutput", "(no output)");
			const copyText = model.output !== void 0 && model.output !== "" ? model.output : model.command ?? "";
			return cardShell([
				hx("span", { className: "agy-tv-prompt-glyph" }, "❯"),
				...model.cwd ? [hx("span", {
					key: "cwd",
					className: "agy-tv-card-cwd"
				}, model.cwd)] : [],
				hx("span", {
					className: "agy-tv-card-cmd",
					title: model.command
				}, model.command ?? "")
			], hx(CopyButton, {
				text: copyText,
				t
			}), bodyWith(model, clip(rawBody, 16e3)), inspectNode);
		}
		function diffCard(model, openFile, cwd, home, t, inspectNode) {
			const pathLabel = relativize(model.path ?? "file", cwd, home);
			const stat = diffStat(model);
			const copyText = model.newText ?? "";
			return cardShell([
				IconEditOutline16(13),
				hx("span", { className: "agy-tv-card-path" }, pathLabel),
				...stat ? [hx("span", {
					key: "s",
					className: "agy-tv-diff-stat"
				}, stat)] : []
			], hx(CopyButton, { text: copyText }), hx(DiffBody, {
				model,
				openFile,
				cwd,
				home,
				t
			}), inspectNode);
		}
		function readCard(model, cwd, home, t, inspectNode) {
			const pathLabel = relativize(model.path ?? "file", cwd, home);
			const rawBody = model.output !== void 0 && model.output !== "" ? trimTrailingBlankLines(model.output) : tr$1(t, "tv.noOutput", "(no output)");
			return cardShell([IconBrowseOutline16(13), hx("span", { className: "agy-tv-card-path" }, pathLabel)], hx(CopyButton, {
				text: model.output ?? "",
				t
			}), bodyWith(model, clip(rawBody, 16e3)), inspectNode);
		}
		function searchCard(model, t, inspectNode) {
			const rawBody = model.output !== void 0 && model.output !== "" ? trimTrailingBlankLines(model.output) : tr$1(t, "tv.noMatches", "(no matches)");
			return cardShell([IconSearchOutline16(13), hx("span", { className: "agy-tv-card-path" }, model.title)], hx(CopyButton, {
				text: model.output ?? "",
				t
			}), bodyWith(model, clip(rawBody, 16e3)), inspectNode);
		}
		function listCard(model, t, inspectNode) {
			const rawBody = model.output !== void 0 && model.output !== "" ? trimTrailingBlankLines(model.output) : tr$1(t, "tv.emptyDir", "(empty directory)");
			return cardShell([IconBrowseOutline16(13), hx("span", { className: "agy-tv-card-path" }, model.title)], hx(CopyButton, {
				text: model.output ?? "",
				t
			}), bodyWith(model, clip(rawBody, 16e3)), inspectNode);
		}
		function questionCard(model, inspectNode) {
			return cardShell([IconQuestionOutline16(13), hx("span", { className: "agy-tv-card-path" }, model.title)], hx(CopyButton, { text: model.output ?? model.raw ?? "" }), hx(QuestionCardBody, { model }), inspectNode);
		}
		function imageCard(model, inspectNode) {
			return cardShell([IconImageOutline16(13), hx("span", { className: "agy-tv-card-path" }, model.imageName || "Image")], hx(CopyButton, { text: model.prompt || (model.raw ?? "") }), hx(ImageCardBody, { model }), inspectNode);
		}
		function checklistCard(model, cwd, home, t, inspectNode) {
			const steps = model.checklist ?? [];
			const copyText = steps.length > 0 ? formatChecklistMarkdown(steps) : model.output ?? model.raw ?? "";
			const headerTitle = displaySummary(model, cwd, home, t);
			return cardShell([IconChecklist16(13), hx("span", { className: "agy-tv-card-path" }, headerTitle)], hx(CopyButton, {
				text: copyText,
				t
			}), hx(ChecklistCardBody, {
				model,
				t
			}), inspectNode);
		}
		function extendedCard(model, t, inspectNode) {
			const copyText = model.output !== void 0 && model.output !== "" ? model.output : model.brief ?? model.raw ?? "";
			return cardShell([toolIconFor(model.kind, 13), hx("span", { className: "agy-tv-card-path" }, model.title)], hx(CopyButton, {
				text: copyText,
				t
			}), hx(ExtendedCardBody, {
				model,
				t
			}), inspectNode);
		}
		function genericCard(model, t, inspectNode) {
			const copyText = model.output !== void 0 && model.output !== "" ? model.output : model.raw ?? "";
			const rawBody = model.output !== void 0 && model.output !== "" ? trimTrailingBlankLines(model.output) : model.raw !== void 0 && model.raw !== "" ? clip(model.raw, 4e3) : tr$1(t, "tv.noDetail", "(no detail)");
			return cardShell([IconCodeOutline16(13), hx("span", { className: "agy-tv-card-path" }, model.server ? `${model.server}: ${model.tool}` : model.title || model.tool || "Tool")], hx(CopyButton, {
				text: copyText,
				t
			}), bodyWith(model, clip(rawBody, 16e3)), inspectNode);
		}
		function CardBody({ model, openFile, cwd, home, inspect, t }) {
			const inspectNode = inspectButton(inspect, t);
			switch (model.kind) {
				case "terminal": return terminalBody(model, t, inspectNode);
				case "diff": return diffCard(model, openFile, cwd, home, t, inspectNode);
				case "read": return readCard(model, cwd, home, t, inspectNode);
				case "search": return searchCard(model, t, inspectNode);
				case "list": return listCard(model, t, inspectNode);
				case "question": return questionCard(model, inspectNode);
				case "image": return imageCard(model, inspectNode);
				case "checklist": return checklistCard(model, cwd, home, t, inspectNode);
				case "focus":
				case "swarm":
				case "workflow":
				case "schedule":
				case "task":
				case "subagent":
				case "browser": return extendedCard(model, t, inspectNode);
				default: return genericCard(model, t, inspectNode);
			}
		}
		//#endregion
		//#region src/client/orchestration/seats.ts
		const runs = /* @__PURE__ */ new Map();
		const fetchedAt = /* @__PURE__ */ new Map();
		const inFlight$1 = /* @__PURE__ */ new Set();
		const listeners$1 = /* @__PURE__ */ new Set();
		const runListeners = /* @__PURE__ */ new Map();
		const pendingScrollRuns = /* @__PURE__ */ new Set();
		let unbindScrollIdle = null;
		/** A live turn keeps adding steps; refetch this often while a card misses. */
		const REFETCH_MS = 3e3;
		/** Older empty runs rarely gain steps retroactively; avoid 3s churn when scrolling past them. */
		const EMPTY_REFETCH_MS = 3e4;
		/**
		* Tables kept in memory: the same number of runs the host keeps attribution
		* for (`MAX_RUNS` in features/orchestration/tool-seats.ts). A long session runs
		* hundreds of turns, and an older table could never be refreshed anyway; an
		* evicted run is simply fetched again when one of its cards asks.
		*/
		const MAX_CACHED_RUNS = 16;
		function emit$1(run) {
			for (const listener of [...listeners$1]) listener();
			const scoped = runListeners.get(run);
			if (scoped !== void 0) for (const listener of [...scoped]) listener();
		}
		function scheduleScrollFlush(run) {
			if (pendingScrollRuns.size >= MAX_CACHED_RUNS && !pendingScrollRuns.has(run)) {
				const oldest = pendingScrollRuns.values().next().value;
				if (oldest !== void 0) pendingScrollRuns.delete(oldest);
			}
			pendingScrollRuns.add(run);
			if (unbindScrollIdle !== null) return;
			unbindScrollIdle = onScrollIdle(() => {
				const unbind = unbindScrollIdle;
				unbindScrollIdle = null;
				unbind?.();
				const toFetch = [...pendingScrollRuns];
				pendingScrollRuns.clear();
				for (const r of toFetch) if (runListeners.size === 0 || (runListeners.get(r)?.size ?? 0) > 0) fetchRun(r);
			});
		}
		function fetchRun(run) {
			if (run === "" || inFlight$1.has(run)) return;
			if (isScrollActive()) {
				scheduleScrollFlush(run);
				return;
			}
			inFlight$1.add(run);
			(async () => {
				try {
					const res = await getJson(`/plugins/agy-link/tool-seats?run=${encodeURIComponent(run)}`);
					if (res !== null && res.disabled === true) {
						runs.set(run, {});
						fetchedAt.set(run, Number.MAX_SAFE_INTEGER);
						emit$1(run);
						return;
					}
					if (res !== null && res.seats !== void 0) {
						runs.set(run, res.seats);
						fetchedAt.set(run, Date.now());
						while (runs.size > MAX_CACHED_RUNS) {
							const oldest = runs.keys().next().value;
							if (oldest === void 0) break;
							runs.delete(oldest);
							fetchedAt.delete(oldest);
						}
						emit$1(run);
					}
				} catch {} finally {
					inFlight$1.delete(run);
				}
			})();
		}
		/**
		* The seat entry for one card, fetching the run's table on first use.
		* @param run - mirror run id from the card's arguments; `''` when absent.
		* @param step - agy step index; `-1` when absent.
		*/
		function toolSeatFor(run, step) {
			if (run === "" || step < 0) return void 0;
			const table = runs.get(run);
			const entry = table?.[String(step)];
			if (entry !== void 0) return entry;
			if (table === void 0) {
				fetchRun(run);
				return;
			}
			const at = fetchedAt.get(run) ?? 0;
			const ttl = Object.keys(table).length === 0 ? EMPTY_REFETCH_MS : REFETCH_MS;
			if (Date.now() - at > ttl) fetchRun(run);
		}
		/** Subscribe to seat table updates, optionally scoped to one `run` id. */
		function subscribeToolSeats(listener, run) {
			if (run !== void 0 && run !== "") {
				let set = runListeners.get(run);
				if (set === void 0) {
					set = /* @__PURE__ */ new Set();
					runListeners.set(run, set);
				}
				set.add(listener);
				return () => {
					set.delete(listener);
					if (set.size === 0) runListeners.delete(run);
				};
			}
			listeners$1.add(listener);
			return () => {
				listeners$1.delete(listener);
			};
		}
		//#endregion
		//#region src/client/toolview/mirror-view.ts
		function badgeNodes(badges) {
			if (badges === void 0 || badges.length === 0) return [];
			const h = hx;
			return badges.map((badge, i) => {
				const tone = badge.tone ?? "neutral";
				const color = tone === "ok" ? "#10b981" : tone === "warn" ? "#f59e0b" : tone === "accent" ? "#3b82f6" : "#94a3b8";
				return h("span", {
					key: "badge-" + i,
					className: "agy-tv-badge",
					style: {
						display: "inline-flex",
						alignItems: "center",
						height: "15px",
						padding: "0 5px",
						borderRadius: "7px",
						fontSize: "9.5px",
						fontWeight: 700,
						lineHeight: "15px",
						flexShrink: 0,
						color,
						border: "1px solid " + color,
						whiteSpace: "nowrap"
					}
				}, badge.label);
			});
		}
		function useSeat(run, step) {
			const R2 = react();
			const [, setTick] = R2.useState(0);
			const subscribe = R2.useEffect;
			if (subscribe !== void 0) subscribe(() => {
				if (run === "") return void 0;
				const unsubscribe = subscribeToolSeats(() => setTick((n) => n + 1), run);
				toolSeatFor(run, step);
				return unsubscribe;
			}, [run]);
			return toolSeatFor(run, step);
		}
		function AgyMirrorToolView(props) {
			const h = hx;
			const { block, cwd, home, openFile, inspect, t, callId } = props;
			const settle = isSettled(block);
			const transientMirrorMiss = isTransientMirrorToolNotFound(block);
			const err = !transientMirrorMiss && isError(block);
			const baseModel = mirrorCardModel(block, cwd, home);
			const model = transientMirrorMiss ? {
				...baseModel,
				output: tr$1(t, "tv.mirrorReloadSkipped", MIRROR_TOOL_RELOAD_NOTICE)
			} : baseModel;
			const cardKey = callId ? `call:${callId}` : `${model.kind}:${model.tool ?? ""}:${model.title}:${model.path ?? model.command ?? ""}`;
			const [open, setOpen] = useToggle(model.kind === "checklist", cardKey);
			const args = parseArgs(block);
			const suppressChecklist = baseModel.kind === "checklist" && !err;
			const seat = useSeat(!suppressChecklist && typeof args?.run === "string" ? args.run : "", !suppressChecklist && typeof args?.step === "number" ? args.step : -1);
			if (suppressChecklist) return null;
			const state = !settle ? "run" : err ? "err" : "ok";
			const title = displayTitle(model, t);
			const summary = displaySummary(model, cwd, home, t);
			const stat = diffStat(model);
			const preview = !open && model.kind !== "diff" ? previewLine(model, cwd, home) : void 0;
			const hasFileLink = (model.kind === "diff" || model.kind === "read") && model.path && openFile !== void 0;
			const seatBadge = seat === void 0 || seat.seat === "unknown" ? null : h("span", {
				className: "agy-tv-seat",
				title: (seat.seat === "planner" ? "planner" : "executor") + (seat.model !== void 0 ? " · " + seat.model : ""),
				style: {
					display: "inline-flex",
					alignItems: "center",
					height: "15px",
					padding: "0 5px",
					borderRadius: "7px",
					fontSize: "9.5px",
					fontWeight: 700,
					lineHeight: "15px",
					letterSpacing: "0.02em",
					flexShrink: 0,
					color: seat.seat === "planner" ? "#8b5cf6" : "#10b981",
					border: "1px solid " + (seat.seat === "planner" ? "#8b5cf6" : "#10b981"),
					opacity: .9,
					whiteSpace: "nowrap"
				}
			}, seat.seat === "planner" ? "PLN" : "EXE");
			const onFileClick = (e) => {
				e.stopPropagation();
				if (model.path && openFile) {
					if (model.location?.line !== void 0) openFile(model.path, { line: model.location.line });
					else openFile(model.path);
				}
			};
			const leading = open ? h("span", { className: "agy-tv-chevron-open" }, IconChevronDownOutline14(14)) : h("span", { className: "agy-tv-leading" }, h("span", { className: "agy-tv-icon-idle" }, toolIconFor(model.kind, 14)), h("span", { className: "agy-tv-chevron-hover" }, IconChevronDownOutline14(14)));
			const summaryNode = hasFileLink ? h("button", {
				type: "button",
				className: "agy-tv-file-link",
				onClick: onFileClick,
				title: model.path
			}, summary) : h("span", {
				className: cls("agy-tv-summary", err && "agy-tv-summary-err"),
				title: summary
			}, summary);
			const header = h("div", {
				className: "agy-tv-row",
				role: "button",
				tabIndex: 0,
				"aria-expanded": open,
				onClick: (e) => {
					e.stopPropagation();
					setOpen();
				},
				onKeyDown: (e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						setOpen();
					}
				},
				title: inspect !== void 0 ? open ? tr$1(t, "tv.hint.collapseInspect", "Click to collapse · right-click to inspect") : tr$1(t, "tv.hint.expandInspect", "Click to expand · right-click to inspect") : open ? tr$1(t, "tv.hint.collapse", "Click to collapse") : tr$1(t, "tv.hint.expand", "Click to expand"),
				onContextMenu: inspect !== void 0 ? (e) => {
					e.preventDefault();
					inspect();
				} : void 0
			}, leading, h("span", { className: "agy-tv-title" }, title), h("span", {
				className: "agy-tv-sep",
				"aria-hidden": true
			}), summaryNode, ...stat !== null ? [h("span", {
				key: "stat",
				className: "agy-tv-diff-stat"
			}, stat)] : [], ...badgeNodes(model.badges), ...seatBadge !== null ? [h("span", {
				key: "seat",
				style: {
					marginLeft: "auto",
					display: "inline-flex"
				}
			}, seatBadge)] : [], ...preview !== void 0 ? [h("span", {
				key: "prev",
				className: "agy-tv-preview",
				title: preview
			}, preview)] : []);
			return h("div", {
				className: cls("agy-tv-root", open && "agy-tv-open"),
				"data-state": state,
				"data-kind": model.kind
			}, header, ...open ? [h("div", {
				key: "wrap",
				className: "agy-tv-body-wrap"
			}, h(CardBody, {
				model,
				openFile,
				cwd,
				home,
				inspect,
				t
			}))] : []);
		}
		//#endregion
		//#region src/client/toolview/run-code-view.ts
		/** Extract the agy mirror cursor (and tool name) from a run_code program. */
		function parseAgyMirrorFromCode(argsRaw) {
			try {
				const parsed = JSON.parse(argsRaw);
				const code = typeof parsed?.code === "string" ? parsed.code : "";
				const m = /tools\['agy_tool'\]\((\{.*?"step":\d+\})\)/.exec(code);
				if (!m) return null;
				const v = JSON.parse(m[1]);
				if (typeof v.run !== "string" || typeof v.step !== "number") return null;
				const tm = /replay recorded agy tool step \d+ \(([^)]+)\)/.exec(code);
				return {
					run: v.run,
					step: v.step,
					tool: tm?.[1]
				};
			} catch {}
			return null;
		}
		/** Project a run_code program into the fields the code card renders. */
		function runCodeModel(block) {
			const raw = block !== void 0 ? parsedArgsRaw(block) : "{}";
			let code = raw;
			let description;
			try {
				const parsed = JSON.parse(raw);
				if (typeof parsed?.code === "string") code = parsed.code;
				if (typeof parsed?.description === "string" && parsed.description !== "") description = parsed.description;
			} catch {}
			const firstLine = code.split("\n").find((line) => line.trim() !== "");
			const title = description ?? (firstLine !== void 0 && firstLine.trim() !== "" ? firstLine.trim().slice(0, 120) : "run_code");
			return {
				code,
				title
			};
		}
		/**
		* Ordinary run_code toolview.
		*
		* The keyed `tool.call.toolview` registration for `run_code` REPLACES the
		* host's built-in code row rather than adding to it, so this branch owns the
		* icon, title, summary and expandable body for every non-mirror program. It
		* reuses the same styled vocabulary as the mirror card (`agy-tv-row` and
		* friends) so an ordinary Code Mode call reads exactly like a native tool row.
		*/
		function AgyCodeToolView(props) {
			const h = hx;
			const { block, inspect, t, callId } = props ?? {};
			const model = runCodeModel(block);
			const [open, setOpen] = useToggle(false, callId ? `call:${callId}` : `code:${model.title}`);
			const settle = block !== void 0 && isSettled(block);
			const err = block !== void 0 && isError(block);
			const state = !settle ? "run" : err ? "err" : "ok";
			const translate = (key) => typeof t === "function" ? t(key) : key;
			const leading = open ? h("span", { className: "agy-tv-chevron-open" }, IconChevronDownOutline14(14)) : h("span", { className: "agy-tv-leading" }, h("span", { className: "agy-tv-icon-idle" }, IconCodeOutline16(14)), h("span", { className: "agy-tv-chevron-hover" }, IconChevronDownOutline14(14)));
			const header = h("div", {
				className: "agy-tv-row",
				role: "button",
				tabIndex: 0,
				"aria-expanded": open,
				onClick: (e) => {
					e.stopPropagation();
					setOpen();
				},
				onKeyDown: (e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						setOpen();
					}
				},
				title: inspect !== void 0 ? open ? tr$1(t, "tv.hint.collapseInspect", "Click to collapse · right-click to inspect") : tr$1(t, "tv.hint.expandInspect", "Click to expand · right-click to inspect") : open ? tr$1(t, "tv.hint.collapse", "Click to collapse") : tr$1(t, "tv.hint.expand", "Click to expand"),
				onContextMenu: inspect !== void 0 ? (e) => {
					e.preventDefault();
					inspect();
				} : void 0
			}, leading, h("span", { className: "agy-tv-title" }, translate("code.title")), h("span", {
				className: "agy-tv-sep",
				"aria-hidden": true
			}), h("span", {
				className: cls("agy-tv-summary", err && "agy-tv-summary-err"),
				title: model.title
			}, model.title));
			const inspectNode = inspect !== void 0 ? h("div", {
				key: "ins",
				style: { padding: "4px 8px 6px" }
			}, h("button", {
				type: "button",
				className: "agy-tv-inspect-btn",
				onClick: inspect
			}, IconInspectOutline12(12), translate("code.inspect"))) : null;
			const body = h("div", { className: "agy-tv-card" }, h("div", { className: "agy-tv-card-header" }, h("div", { className: "agy-tv-card-header-left" }, IconCodeOutline16(13), h("span", { className: "agy-tv-card-path" }, model.title)), h(CopyButton, {
				text: model.code,
				labels: [translate("code.copy"), translate("code.copied")]
			})), h("pre", { className: "agy-tv-card-content" }, clip(model.code, 16e3)), inspectNode);
			return h("div", {
				className: cls("agy-tv-root", open && "agy-tv-open"),
				"data-state": state,
				"data-kind": "code"
			}, header, ...open ? [h("div", {
				key: "wrap",
				className: "agy-tv-body-wrap"
			}, body)] : []);
		}
		/**
		* run_code toolview: when the program is an agy mirror wrapper, render the
		* native Antigravity card instead of a raw code row; every other run_code
		* program renders through {@link AgyCodeToolView}.
		*/
		function AgyRunCodeToolView(props) {
			const typed = props;
			const block = typed?.block;
			const raw = block !== void 0 ? parsedArgsRaw(block) : "{}";
			const mirror = parseAgyMirrorFromCode(raw);
			if (mirror === null) return AgyCodeToolView(typed);
			let description;
			try {
				const parsed = JSON.parse(raw);
				if (typeof parsed?.description === "string" && parsed.description !== "") description = parsed.description;
			} catch {}
			const synthetic = {
				...block,
				call: {
					...block?.call ?? {},
					name: "agy_tool",
					argsRaw: JSON.stringify({
						run: mirror.run,
						step: mirror.step,
						...mirror.tool !== void 0 ? { tool: mirror.tool } : {},
						...description !== void 0 ? { input: { description } } : {}
					})
				}
			};
			return AgyMirrorToolView({
				...typed?.callId !== void 0 ? { callId: typed.callId } : {},
				...typed?.cwd !== void 0 ? { cwd: typed.cwd } : {},
				...typed?.home !== void 0 ? { home: typed.home } : {},
				...typed?.openFile !== void 0 ? { openFile: typed.openFile } : {},
				...typed?.inspect !== void 0 ? { inspect: typed.inspect } : {},
				block: synthetic,
				t: typed?.t
			});
		}
		//#endregion
		//#region src/client/toolview/register.ts
		/**
		* Priority of our `run_code` entry in the keyed `tool.call.toolview` slot.
		*
		* A keyed slot allows one entry per (key, priority) and the LOWEST priority
		* renders. The host's own code row (`SourceCodeRow`) registers `run_code` at
		* the default 0, so registering at 0 collided: whoever registered second threw
		* — and when that was the host's generator, the error escaped as an uncaught
		* page-load error and its next row never registered (issue #246). Below zero
		* keeps our view rendering (the mirror-in-run_code takeover depends on it)
		* without sharing a priority with the host.
		*/
		const RUN_CODE_PRIORITY = -1;
		function installAgyToolView(ctx) {
			try {
				ctx.slots?.inject?.("tool.call.toolview", () => {
					const disposers = [];
					const register = (opts, C) => {
						try {
							disposers.push(ctx.slots.register(opts, C));
						} catch (err) {
							console.warn("[dsh-agy-link] agy tool view slot registration failed:", err);
						}
					};
					register({
						name: "tool.call.toolview",
						key: "agy_tool",
						id: "agy-tool-view",
						label: "Antigravity tool",
						locale: NS
					}, AgyMirrorToolView);
					register({
						name: "tool.call.toolview",
						key: "run_code",
						id: "agy-run-code-view",
						priority: RUN_CODE_PRIORITY,
						label: "Antigravity (code mode)",
						locale: NS
					}, AgyRunCodeToolView);
					return () => {
						for (const dispose of disposers.reverse()) dispose();
					};
				});
			} catch (err) {
				console.warn("[dsh-agy-link] agy tool view slot registration failed:", err);
			}
		}
		//#endregion
		//#region src/client/mermaid-config.ts
		const MERMAID_CSS = `
div.md-code-block[data-agy-mermaid="done"]:not([data-agy-mermaid-view="source"]) [data-code-block-content] {
	display: none !important;
}
div.md-code-block[data-agy-mermaid="done"][data-agy-mermaid-view="source"] [data-agy-mermaid-svg] > .agy-mermaid-body {
	display: none !important;
}
div.md-code-block[data-agy-mermaid="render"] {
	border-color: var(--dsw-alias-border-l2, #e2e8f0);
}
div[data-agy-mermaid-svg] {
	position: relative;
	padding: 8px 8px 12px 8px;
	overflow-x: auto;
	text-align: center;
	background: var(--dsw-alias-bg-base, #ffffff);
}
div[data-agy-mermaid-svg] svg {
	max-width: 100%;
	min-width: 280px;
	height: auto;
}
.agy-mermaid-body {
	display: flex;
	justify-content: center;
	width: 100%;
	overflow-x: auto;
}
.agy-mermaid-toolbar {
	display: flex;
	justify-content: flex-end;
	padding: 2px 4px 6px 4px;
	background: transparent;
}
.agy-mermaid-toggle {
	font-size: 11px;
	line-height: 1.4;
	padding: 2px 8px;
	border-radius: 4px;
	border: 1px solid var(--dsw-alias-border-l2, #e2e8f0);
	background: var(--dsw-alias-bg-surface, #f8fafc);
	color: var(--dsw-alias-label-secondary, #475569);
	cursor: pointer;
	user-select: none;
	transition: all 0.15s ease;
}
.agy-mermaid-toggle:hover {
	background: var(--dsw-alias-bg-hover, #f1f5f9);
	color: var(--dsw-alias-label-primary, #0f172a);
}
.agy-mermaid-warn {
	padding: 6px 10px;
	margin-bottom: 6px;
	font-size: 12px;
	color: #92400e;
	background: #fef3c7;
	border-radius: 4px;
	text-align: left;
}
div[data-agy-mermaid-svg][data-agy-mermaid-error] {
	text-align: left;
	color: var(--dsw-alias-label-tertiary, #64748b);
	font-size: 12px;
	white-space: pre-wrap;
	padding: 10px 12px;
}
/* Prevent Mermaid's internal error DOM or leaked temporary nodes from escaping into document.body.
   The generic .error-icon/.error-text classes are scoped to OUR mounts and the
   leaked-body id shapes only — unqualified, they hid host UI using the same
   class names. */
div[data-agy-mermaid-svg] .error-icon,
div[data-agy-mermaid-svg] .error-text,
body > [id^="dagy-mmd"] .error-icon,
body > [id^="iagy-mmd"] .error-icon {
	display: none !important;
}
`;
		/**
		* The bundle ships mermaid.min.js and serves it from the plugin route. There
		* is deliberately NO public-CDN fallback: a floating-version, unsigned
		* script executing inside the DSH web origin (with reach into every local
		* HTTP API) is a supply-chain hazard that outweighs offline convenience.
		* When the local asset is missing the source block simply stays visible.
		*/
		const CDN_URLS = ["/plugins/agy-link/mermaid.min.js"];
		const MERMAID_FIRST_LINE = /^(?:flowchart(?:\s+\w+)?|graph\s+(?:TB|TD|LR|RL|BT)|sequenceDiagram|classDiagram(?:-v2)?|stateDiagram(?:-v2)?|erDiagram|journey|gantt|pie|mindmap|timeline|gitGraph|sankey-beta|xychart-beta|block-beta|quadrantChart|requirementDiagram|radar-beta|C4(?:Context|Container|Component|Dynamic))\b/;
		/** Content sniff: unknown-language fences are the whole reason this module exists. */
		function looksLikeMermaidSource(source) {
			const line = source.split(/\r?\n/).find((l) => l.trim() !== "");
			return line !== void 0 && MERMAID_FIRST_LINE.test(line.trim());
		}
		function isMermaidLang(lang) {
			return lang === "mermaid" || lang === "mermaidjs" || lang.startsWith("mermaid");
		}
		const KNOWN_NON_MERMAID = /* @__PURE__ */ new Set([
			"typescript",
			"ts",
			"javascript",
			"js",
			"jsx",
			"tsx",
			"python",
			"py",
			"java",
			"c",
			"cpp",
			"c++",
			"csharp",
			"cs",
			"go",
			"golang",
			"rust",
			"rs",
			"php",
			"ruby",
			"rb",
			"swift",
			"kotlin",
			"kt",
			"scala",
			"shell",
			"bash",
			"sh",
			"zsh",
			"sql",
			"html",
			"css",
			"scss",
			"less",
			"json",
			"yaml",
			"yml",
			"xml",
			"graphql",
			"toml",
			"ini",
			"dockerfile",
			"makefile"
		]);
		function isKnownNonMermaidLang(lang) {
			return KNOWN_NON_MERMAID.has(lang);
		}
		function isMermaidBlock(lang, source) {
			if (isMermaidLang(lang)) return true;
			if (KNOWN_NON_MERMAID.has(lang)) return false;
			return looksLikeMermaidSource(source);
		}
		/** Pick the mermaid theme from the host's current light/dark state. */
		function preferredMermaidTheme() {
			return typeof document !== "undefined" && (document.documentElement.classList.contains("dark") || document.body.classList.contains("dark") || window.matchMedia?.("(prefers-color-scheme: dark)").matches === true) ? "dark" : "neutral";
		}
		//#endregion
		//#region src/client/mermaid-loader.ts
		let loadPromise = null;
		let loadFailedAt = 0;
		const LOAD_RETRY_MS = 6e4;
		function injectStyles$4() {
			if (typeof document === "undefined") return;
			if (document.getElementById("agy-mermaid-css")) return;
			const st = document.createElement("style");
			st.id = "agy-mermaid-css";
			st.textContent = MERMAID_CSS;
			document.head.appendChild(st);
		}
		function loadScript(src) {
			return new Promise((resolve) => {
				const s = document.createElement("script");
				s.src = src;
				s.async = true;
				let settled = false;
				const done = (ok) => {
					if (settled) return;
					settled = true;
					s.removeEventListener("load", onLoad);
					s.removeEventListener("error", onError);
					if (!ok) s.remove();
					resolve(ok);
				};
				const onLoad = () => done(true);
				const onError = () => done(false);
				s.addEventListener("load", onLoad);
				s.addEventListener("error", onError);
				document.head.appendChild(s);
				setTimeout(() => done(false), 15e3);
			});
		}
		async function loadMermaid() {
			if (typeof window === "undefined") return null;
			if (window.mermaid !== void 0) return window.mermaid;
			if (loadPromise !== null) return loadPromise;
			if (Date.now() - loadFailedAt < LOAD_RETRY_MS) return null;
			loadPromise = (async () => {
				for (const url of CDN_URLS) if (await loadScript(url) && window.mermaid !== void 0) {
					try {
						window.mermaid.initialize({
							startOnLoad: false,
							securityLevel: "strict",
							theme: preferredMermaidTheme(),
							fontFamily: "inherit",
							suppressErrorRendering: true,
							flowchart: {
								useMaxWidth: true,
								htmlLabels: false
							}
						});
					} catch {}
					return window.mermaid;
				}
				loadFailedAt = Date.now();
				loadPromise = null;
				return null;
			})();
			return loadPromise;
		}
		//#endregion
		//#region src/client/mermaid-render.ts
		/** Banner infostring text ("mermaid") identifies the fence language. */
		function fenceLang(block) {
			const code = block.querySelector("[data-code-block-content] code") ?? block.querySelector("[data-code-block-content] pre");
			const m = (code?.getAttribute("class") ?? "").match(/language-([\w-]+)/);
			if (m?.[1]) return m[1].toLowerCase();
			const dataLang = (code?.getAttribute("data-language") ?? block.getAttribute("data-language") ?? "").trim().toLowerCase();
			if (dataLang !== "") return dataLang;
			const text = ((block.querySelector("[data-code-block-banner] [class*=\"infostring\"]") ?? block.querySelector("[data-code-block-banner] [class*=\"language\"]"))?.textContent ?? "").trim().toLowerCase();
			if (text !== "" && text !== "代码块" && text !== "code" && text !== "code block") return text.split(/\s+/)[0] ?? "";
			const bannerText = (block.querySelector("[data-code-block-banner]")?.textContent ?? "").trim().toLowerCase();
			if (bannerText !== "" && bannerText !== "代码块" && bannerText !== "code" && bannerText !== "code block") return bannerText.split(/\s+/)[0] ?? "";
			return "";
		}
		function readSource(block) {
			return ((block.querySelector("[data-code-block-content] code") ?? block.querySelector("[data-code-block-content] pre") ?? block.querySelector("[data-code-block-content]"))?.textContent ?? "").trim();
		}
		function cleanupTempElements(id) {
			if (typeof document === "undefined") return;
			if (id) {
				const delD = document.getElementById("d" + id);
				if (delD && (typeof delD.closest !== "function" || !delD.closest("[data-agy-mermaid-svg]"))) delD.remove();
				const delI = document.getElementById("i" + id);
				if (delI && (typeof delI.closest !== "function" || !delI.closest("[data-agy-mermaid-svg]"))) delI.remove();
				const el = document.getElementById(id);
				if (el && (typeof el.closest !== "function" || !el.closest("[data-agy-mermaid-svg]"))) el.remove();
			}
			const stray = document.querySelectorAll("body > [id^=\"dagy-mmd\"], body > [id^=\"iagy-mmd\"], body > [id^=\"d_agy-mmd\"], body > [id^=\"i_agy-mmd\"], body > [id^=\"agy-mmd-\"]");
			for (let i = 0; i < stray.length; i++) {
				const s = stray[i];
				if (s && (typeof s.closest !== "function" || !s.closest("[data-agy-mermaid-svg]"))) s.remove();
			}
		}
		function repairMermaidSource(source) {
			if (!/^\s*(?:flowchart|graph)\b/i.test(source)) return source;
			return source.split(/\r?\n/).map((line) => {
				let l = line;
				const subMatch = l.match(/^(\s*subgraph\s+)([^"[\]\n]+)$/i);
				if (subMatch && (subMatch[2].includes(":") || subMatch[2].includes(" ") || subMatch[2].includes("："))) {
					const title = subMatch[2].trim();
					l = `${subMatch[1]}"${title}"`;
				}
				l = l.replace(/(\b[a-zA-Z0-9_\u4e00-\u9fa5]+)\[([^"\]\n]+)\]/g, (m, id, text) => {
					if (text.includes(">") || text.includes("<") || text.includes(":") || text.includes("：") || text.includes("(") || text.includes(")")) return `${id}["${text.trim()}"]`;
					return m;
				});
				l = l.replace(/(\b[a-zA-Z0-9_\u4e00-\u9fa5]+)\(([^")\n]+)\)/g, (m, id, text) => {
					if (text.includes(">") || text.includes("<") || text.includes(":") || text.includes("：") || text.includes("[") || text.includes("]")) return `${id}("${text.trim()}")`;
					return m;
				});
				if (l.includes("-->") || l.includes("---") || l.includes("-.->") || l.includes("==>") || l.includes("<--")) {
					let inQuote = false;
					let inBracket = 0;
					let inPipe = false;
					let out = "";
					for (let i = 0; i < l.length; i++) {
						const ch = l[i];
						if (ch === "\"" && (i === 0 || l[i - 1] !== "\\")) {
							inQuote = !inQuote;
							out += ch;
						} else if (!inQuote && ch === "|") {
							inPipe = !inPipe;
							out += ch;
						} else if (!inQuote && !inPipe && (ch === "[" || ch === "(" || ch === "{")) {
							inBracket++;
							out += ch;
						} else if (!inQuote && !inPipe && (ch === "]" || ch === ")" || ch === "}")) {
							if (inBracket > 0) inBracket--;
							out += ch;
						} else if (!inQuote && !inPipe && inBracket === 0 && ch === "+") out += "&";
						else out += ch;
					}
					l = out;
				}
				return l;
			}).join("\n");
		}
		function isInvalidOrCollapsedSvg(svg) {
			if (!svg || svg.trim() === "") return true;
			if (svg.includes("class=\"error-icon\"") || svg.includes("class=\"error-text\"") || svg.includes("aria-roledescription=\"error\"")) return true;
			if (svg.includes("viewBox=\"0 0 0 0\"") || svg.includes("viewBox=\"-8 -8 16 16\"") || svg.includes("max-width: 16px") || svg.includes("max-width: 0px")) return true;
			return false;
		}
		let renderChain = Promise.resolve();
		/** Queue a render task behind the previous one. Failures never break the chain. */
		function enqueueMermaidRender(task) {
			const run = renderChain.then(task, task);
			renderChain = run.then(() => void 0, () => void 0);
			return run;
		}
		let renderSeq = 0;
		async function renderInto(block, source, lang = "") {
			block.querySelector("[data-agy-mermaid-svg]")?.remove();
			const mount = document.createElement("div");
			mount.setAttribute("data-agy-mermaid-svg", "1");
			block.appendChild(mount);
			await enqueueMermaidRender(async () => {
				const api = await loadMermaid();
				if (api === null) {
					block.setAttribute("data-agy-mermaid", "error");
					mount.setAttribute("data-agy-mermaid-error", "1");
					mount.textContent = "Mermaid renderer unavailable (offline). Diagram source stays below.";
					return;
				}
				renderSeq += 1;
				const id = "agy-mmd-" + renderSeq;
				let targetSource = source;
				try {
					let parseValidated = false;
					if (typeof api.parse === "function") try {
						await api.parse(targetSource);
						parseValidated = true;
					} catch (parseErr) {
						const repaired = repairMermaidSource(targetSource);
						if (repaired !== targetSource) try {
							await api.parse(repaired);
							targetSource = repaired;
							parseValidated = true;
						} catch {
							throw parseErr;
						}
						else throw parseErr;
					}
					if (!parseValidated && typeof api.parse !== "function") targetSource = repairMermaidSource(targetSource);
					const { svg } = await api.render(id, targetSource);
					if (isInvalidOrCollapsedSvg(svg)) throw new Error("Mermaid returned an empty or invalid diagram");
					mount.innerHTML = "";
					const toolbar = document.createElement("div");
					toolbar.className = "agy-mermaid-toolbar";
					const toggleBtn = document.createElement("button");
					toggleBtn.type = "button";
					toggleBtn.className = "agy-mermaid-toggle";
					toggleBtn.textContent = translateOr("mermaid.viewSource", "View source");
					toggleBtn.title = translateOr("mermaid.toggle", "Switch between the diagram and its source");
					toggleBtn.addEventListener("click", (ev) => {
						ev.preventDefault();
						ev.stopPropagation();
						if (block.getAttribute("data-agy-mermaid-view") === "source") {
							block.removeAttribute("data-agy-mermaid-view");
							toggleBtn.textContent = translateOr("mermaid.viewSource", "View source");
						} else {
							block.setAttribute("data-agy-mermaid-view", "source");
							toggleBtn.textContent = translateOr("mermaid.viewDiagram", "View diagram");
						}
					});
					toolbar.appendChild(toggleBtn);
					mount.appendChild(toolbar);
					const bodyDiv = document.createElement("div");
					bodyDiv.className = "agy-mermaid-body";
					bodyDiv.innerHTML = svg;
					mount.appendChild(bodyDiv);
					block.setAttribute("data-agy-mermaid", "done");
				} catch (e) {
					if (!isMermaidLang(lang)) {
						mount.remove();
						block.setAttribute("data-agy-mermaid", "fallback");
					} else {
						block.setAttribute("data-agy-mermaid", "error");
						mount.innerHTML = "<div class=\"agy-mermaid-warn\">" + translateOr("mermaid.parseFailed", "⚠️ This Mermaid diagram could not be rendered; the source is kept below.") + "</div>";
					}
				} finally {
					cleanupTempElements(id);
				}
			});
			scheduleScan$1();
		}
		let scanTimer$1 = null;
		function scheduleScan$1(delayMs = 150) {
			if (isInteractionLocked()) return;
			if (scanTimer$1 !== null) return;
			scanTimer$1 = setTimeout(() => {
				scanTimer$1 = null;
				if (isInteractionLocked()) return;
				scan();
			}, delayMs);
		}
		/**
		* Cheap content signature for a block's current source.
		*
		* Streaming rewrites the block in place (React keeps the same element and only
		* replaces the text), so the `data-agy-mermaid` state survives every chunk.
		* Without a signature, a block first scanned mid-stream parsed as incomplete
		* source, fell back to "not a diagram", and was never retried — the finished
		* diagram stayed a plain code block forever. The signature lets the scanner
		* notice that the source changed and try again.
		*/
		function sourceSignature(source) {
			let h = 5381;
			for (let i = 0; i < source.length; i++) h = (h << 5) + h + source.charCodeAt(i) | 0;
			return source.length + ":" + (h >>> 0).toString(36);
		}
		/**
		* Decide what the scanner should do with one block.
		*
		* - `skip`: already rendered this exact source, or a render is in flight.
		* - `wait`: the source changed since the last attempt; require one quiet pass
		*   so a streaming block is not rendered for every intermediate prefix.
		* - `render`: first attempt (no signature yet), or the source settled after a
		*   previous attempt.
		*/
		function mermaidScanAction(state, renderedSig, pendingSig, sig) {
			if (state === "busy") return "skip";
			if (renderedSig === sig) return "skip";
			if (renderedSig === null) return "render";
			return pendingSig === sig ? "render" : "wait";
		}
		function scan() {
			if (typeof document === "undefined") return;
			if (isInteractionLocked()) return;
			cleanupTempElements();
			const blocks = document.querySelectorAll(".md-code-block:not([data-agy-mermaid-skip=\"true\"])");
			for (let i = 0; i < blocks.length; i++) {
				const block = blocks[i];
				if (!block) continue;
				const lang = fenceLang(block);
				if (isKnownNonMermaidLang(lang)) {
					block.setAttribute("data-agy-mermaid-skip", "true");
					continue;
				}
				const source = readSource(block);
				if (source === "") continue;
				if (!isMermaidBlock(lang, source)) {
					if (source.includes("\n")) block.setAttribute("data-agy-mermaid-skip", "true");
					continue;
				}
				const state = block.getAttribute("data-agy-mermaid");
				const sig = sourceSignature(source);
				const action = mermaidScanAction(state, block.getAttribute("data-agy-mermaid-sig"), block.getAttribute("data-agy-mermaid-pending"), sig);
				if (action === "skip") continue;
				if (action === "wait") {
					block.setAttribute("data-agy-mermaid-pending", sig);
					scheduleScan$1();
					continue;
				}
				block.removeAttribute("data-agy-mermaid-pending");
				block.setAttribute("data-agy-mermaid-sig", sig);
				block.setAttribute("data-agy-mermaid", "busy");
				renderInto(block, source, lang);
			}
		}
		/** Cancel a pending coalesced scan (used by dispose). */
		function cancelScheduledScan() {
			if (scanTimer$1 !== null) {
				clearTimeout(scanTimer$1);
				scanTimer$1 = null;
			}
		}
		//#endregion
		//#region src/client/mermaid.ts
		let unbindBody$1 = null;
		let unbindMermaidSettle = null;
		/**
		* Install the mermaid overlay. Returns a disposer that disconnects the
		* observer subscription and cancels pending setup — wrap it in ctx.effect so a
		* plugin reload cannot stack handlers over the same document.
		*/
		function installMermaidRendering() {
			if (typeof window === "undefined" || typeof document === "undefined") return () => {};
			disposeMermaidRendering();
			injectStyles$4();
			cleanupTempElements();
			unbindBody$1 = observeBodyMutations(() => scheduleScan$1(150), () => {
				cleanupTempElements();
				scan();
			});
			unbindMermaidSettle = onScrollSettle(() => {
				scheduleScan$1(160);
			});
			return disposeMermaidRendering;
		}
		/** Disconnect the observer and cancel pending setup work. */
		function disposeMermaidRendering() {
			if (unbindBody$1 !== null) {
				unbindBody$1();
				unbindBody$1 = null;
			}
			if (unbindMermaidSettle !== null) {
				unbindMermaidSettle();
				unbindMermaidSettle = null;
			}
			cancelScheduledScan();
		}
		//#endregion
		//#region src/client/reasoning.ts
		const REASONING_CSS = `
/* Hover affordance on thinking disclosure rows */
div[data-variant="think"] [data-disclosure-row]:hover [class*="iconIdle"],
div[data-variant="think"] [class*="row"]:hover [class*="iconIdle"] {
	opacity: 0 !important;
}
div[data-variant="think"] [data-disclosure-row]:hover [class*="chevronHover"],
div[data-variant="think"] [class*="row"]:hover [class*="chevronHover"] {
	opacity: 1 !important;
}

/* Scrollable thinking body (does not touch DOM structure) */
div[data-variant="think"] [class*="thinkBody"] {
	max-height: 360px;
	overflow-y: auto;
	overflow-x: hidden;
	white-space: pre-wrap;
	word-break: break-word;
	padding-right: 8px;
	scrollbar-width: thin;
	scrollbar-color: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.2)) transparent;
}
div[data-variant="think"] [class*="thinkBody"]::-webkit-scrollbar {
	width: 6px;
	height: 6px;
}
div[data-variant="think"] [class*="thinkBody"]::-webkit-scrollbar-thumb {
	background: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.18));
	border-radius: 6px;
	background-clip: padding-box;
}
div[data-variant="think"] [class*="thinkBody"]::-webkit-scrollbar-track {
	background: transparent;
	margin: 4px 0;
}

/* Style leading banner token sequence without rewriting DOM: host text nodes
   keep ownership; this only paints the first line if the host wraps it. */
div[data-variant="think"] [class*="thinkBody"] > span:first-child,
div[data-variant="think"] [class*="thinkBody"] {
	font-family: inherit;
}
`;
		function injectStyles$3() {
			if (typeof document === "undefined") return;
			const styleId = "dsh-agy-link-reasoning-css";
			if (document.getElementById(styleId) === null) {
				const st = document.createElement("style");
				st.id = styleId;
				st.textContent = REASONING_CSS;
				const host = document.head ?? document.documentElement;
				if (host) host.appendChild(st);
			}
		}
		/**
		* Persistent cache of handled thinking turns (keyed by turn fingerprint).
		* Survived across TanStack Virtualizer unmount/remount cycles.
		*/
		const handledTurns = /* @__PURE__ */ new Set();
		function getTurnKey(root, text) {
			const parent = root.closest("[data-message-id], [data-item-index], [data-index], [data-role=\"message-content\"]");
			return `${parent?.getAttribute("data-message-id") ?? parent?.getAttribute("data-index") ?? parent?.getAttribute("data-item-index") ?? ""}:${text.slice(0, 100)}`;
		}
		/**
		* Try to expand a thinking row once when its body contains real prose
		* (not a bare [agy thinking turn · N tokens] chip). Uses the host's own
		* disclosure control when present — never mutates thinkBody children.
		*/
		function tryExpandThinkRow(root) {
			if (root.dataset.agyExpanded === "true") return;
			const body = root.querySelector("[class*=\"thinkBody\"]");
			if (!body) return;
			const text = (body.textContent ?? "").trim();
			if (text === "") return;
			if (/^\[agy(?: thinking turn)?(?: · \d+ (?:thinking )?tokens)?\]\s*$/.test(text)) return;
			const turnKey = getTurnKey(root, text);
			if (handledTurns.has(turnKey)) {
				root.dataset.agyExpanded = "true";
				return;
			}
			const toggle = root.querySelector("[data-disclosure-row]") ?? root.querySelector("[class*=\"disclosure\"]") ?? root.querySelector("button");
			if (!toggle) return;
			if (!toggle.dataset.agyClickBound) {
				toggle.dataset.agyClickBound = "true";
				toggle.addEventListener("click", () => {
					handledTurns.add(turnKey);
				}, {
					capture: true,
					passive: true
				});
			}
			if (isInteractionLocked()) return;
			if (toggle.getAttribute("aria-expanded") === "true" || toggle.getAttribute("data-state") === "open" || root.getAttribute("data-state") === "open" || toggle.dataset.expanded === "true" || root.dataset.expanded === "true" || !body.hidden && body.style.display !== "none" && body.clientHeight > 8) {
				handledTurns.add(turnKey);
				root.dataset.agyExpanded = "true";
				return;
			}
			handledTurns.add(turnKey);
			root.dataset.agyExpanded = "true";
			try {
				toggle.click();
			} catch {}
		}
		function scanThinkingRows() {
			if (typeof document === "undefined") return;
			if (isInteractionLocked()) return;
			const rows = document.querySelectorAll("div[data-variant=\"think\"]:not([data-agy-expanded=\"true\"])");
			for (let i = 0; i < rows.length; i++) {
				const row = rows[i];
				if (row) tryExpandThinkRow(row);
			}
		}
		let scanTimer = null;
		function scheduleScan(delayMs = 150) {
			if (isInteractionLocked()) return;
			if (scanTimer !== null) return;
			scanTimer = setTimeout(() => {
				scanTimer = null;
				if (isInteractionLocked()) return;
				scanThinkingRows();
			}, delayMs);
		}
		let unbindBody = null;
		let unbindSettle = null;
		/**
		* Install the auto-expand reasoning overlay. Returns a disposer that
		* disconnects the observer subscription — wrap it in ctx.effect so a plugin
		* reload cannot stack handlers.
		*/
		function installAutoExpandReasoning() {
			if (typeof window === "undefined" || typeof document === "undefined") return () => {};
			disposeAutoExpandReasoning();
			injectStyles$3();
			unbindBody = observeBodyMutations(() => scheduleScan(150), () => scanThinkingRows());
			unbindSettle = onScrollSettle(() => {
				scheduleScan(60);
			});
			return disposeAutoExpandReasoning;
		}
		/** Disconnect the observer and cancel pending work. */
		function disposeAutoExpandReasoning() {
			if (unbindBody !== null) {
				unbindBody();
				unbindBody = null;
			}
			if (unbindSettle !== null) {
				unbindSettle();
				unbindSettle = null;
			}
			if (scanTimer !== null) {
				clearTimeout(scanTimer);
				scanTimer = null;
			}
		}
		//#endregion
		//#region src/client/react.ts
		const R$1 = require("react");
		const { createElement: h$1, useState: useState$1, useEffect: useEffect$1, useRef } = R$1;
		const useMemo = typeof R$1.useMemo === "function" ? R$1.useMemo : ((factory) => factory());
		const reactDom = require("react-dom");
		//#endregion
		//#region src/client/images/sidebar-preview.ts
		const SIDEBAR_VIDEO_ID = "dsh-agy-link/video";
		const SIDEBAR_AUDIO_ID = "dsh-agy-link/audio";
		const SIDEBAR_IMAGE_COMPAT_ID = "dsh-agy-link/image-compat";
		const SIDEBAR_VIDEO_EXTENSIONS = [
			".mp4",
			".m4v",
			".webm",
			".mov",
			".mkv",
			".ogv",
			".avi",
			".flv",
			".wmv"
		];
		const SIDEBAR_AUDIO_EXTENSIONS = [
			".mp3",
			".wav",
			".ogg",
			".m4a",
			".aac",
			".flac",
			".opus"
		];
		const SIDEBAR_IMAGE_COMPAT_EXTENSIONS = [
			".tif",
			".tiff",
			".heic",
			".heif"
		];
		function readService(ctx, name) {
			const c = ctx;
			if (!c) return void 0;
			try {
				const fromGet = c.get?.(name);
				if (fromGet !== void 0 && fromGet !== null) return fromGet;
			} catch {}
			try {
				const direct = c[name];
				return direct === void 0 || direct === null ? void 0 : direct;
			} catch {
				return;
			}
		}
		function safeDecode(segment) {
			try {
				return decodeURIComponent(segment);
			} catch {
				return segment;
			}
		}
		function sessionCwd(ctx, sessionId) {
			if (!sessionId) return "";
			const cwd = readService(ctx, "sessions")?.list?.getSnapshot?.()?.byId?.[sessionId]?.cwd;
			return typeof cwd === "string" ? cwd.replace(/\\/g, "/").replace(/\/+$/, "") : "";
		}
		/**
		* Resolve a DSH sidebar `dsh-resource://file/session/<sessionId>/<path>` address
		* back to an absolute filesystem path suitable for `/plugins/agy-link/media`.
		*/
		function resolveSidebarResourcePath(ctx, resourceAddress, metaAbsolutePath) {
			if (typeof metaAbsolutePath === "string" && metaAbsolutePath.trim() !== "") return metaAbsolutePath.trim();
			const addr = (resourceAddress || "").trim();
			if (!addr) return "";
			const match = /^dsh-resource:\/\/file\/session\/([^/]+)\/(.*)$/i.exec(addr);
			if (match) {
				const sid = safeDecode(match[1] ?? "");
				const decodedRel = (match[2] ?? "").split("/").map(safeDecode).join("/").replace(/\\/g, "/");
				if (/^[A-Za-z]:\//.test(decodedRel) || decodedRel.startsWith("/") || decodedRel.startsWith("//")) return decodedRel;
				const cwd = sessionCwd(ctx, sid);
				if (cwd) return `${cwd}/${decodedRel.replace(/^\/+/, "")}`;
				return decodedRel;
			}
			if (addr.startsWith("file://")) {
				let p = addr.slice(7);
				if (/^\/[A-Za-z]:/.test(p)) p = p.slice(1);
				return safeDecode(p).replace(/\\/g, "/");
			}
			return addr;
		}
		function withCacheBust(url, nonce) {
			if (nonce <= 0) return url;
			return `${url}${url.includes("?") ? "&" : "?"}_r=${nonce}`;
		}
		function createSidebarMediaRenderer(ctx, kind) {
			return function SidebarMediaPreview(rawProps) {
				const props = rawProps ?? {};
				const resourceAddress = props.resourceAddress ?? "";
				const content = props.content;
				const revision = content?.revision ?? 0;
				const filePath = resolveSidebarResourcePath(ctx, resourceAddress, props.absolutePath ?? content?.absolutePath);
				const fileName = (filePath.split(/[/\\]/).pop() || resourceAddress || kind).trim();
				const [compatAttempted, setCompatAttempted] = useState$1(false);
				const [loading, setLoading] = useState$1(true);
				const [transcoding, setTranscoding] = useState$1(false);
				const [errorMsg, setErrorMsg] = useState$1(null);
				const [nonce, setNonce] = useState$1(0);
				useEffect$1(() => {
					injectStyles$6();
				}, []);
				useEffect$1(() => {
					setCompatAttempted(false);
					setLoading(true);
					setTranscoding(false);
					setErrorMsg(null);
					setNonce(0);
				}, [resourceAddress, revision]);
				const mediaSrc = filePath ? withCacheBust(buildMediaUrl(filePath, kind === "video" && compatAttempted ? { compat: true } : void 0), nonce) : "";
				const handleLoaded = () => {
					setLoading(false);
					setTranscoding(false);
					setErrorMsg(null);
					content?.loaded?.(String(revision));
				};
				const handleFailure = (urlToProbe) => {
					setLoading(false);
					setTranscoding(false);
					setErrorMsg(translateOr("lightbox.unavailableHint", "The file may still be generating, may have moved, or needs an external app."));
					content?.failed?.();
					probeMediaError(urlToProbe).then((detail) => {
						setErrorMsg(detail);
					});
				};
				const handleVideoError = () => {
					if (!compatAttempted && filePath && !isRemoteUrl(filePath)) {
						setCompatAttempted(true);
						setLoading(true);
						setTranscoding(true);
						setErrorMsg(null);
						return;
					}
					handleFailure(mediaSrc);
				};
				const handleReload = () => {
					setCompatAttempted(false);
					setLoading(true);
					setTranscoding(false);
					setErrorMsg(null);
					setNonce((n) => n + 1);
					content?.reload?.();
				};
				const handleCopyPath = () => {
					if (!filePath || typeof navigator === "undefined" || !navigator.clipboard?.writeText) return;
					navigator.clipboard.writeText(filePath).then(() => {
						showToast(translateOr("lightbox.pathCopied", "File path copied to the clipboard"));
					}).catch(() => {});
				};
				const handleOpenInApp = () => {
					if (!filePath) return;
					openInSystem(filePath, false).then((res) => {
						showToast(res.ok ? translateOr("lightbox.openedInApp", "Opened in the system app") : translateOr("lightbox.openFailed", "Could not open: {error}", { error: res.error || translateOr("lightbox.unknownError", "unknown error") }));
					});
				};
				const builtInOnly = shouldUseBuiltInMediaOnly();
				const toolbarChildren = [h$1("span", {
					className: "agy-sidebar-media-name",
					title: filePath
				}, fileName), h$1("div", { className: "agy-sidebar-media-actions" }, kind !== "audio" && filePath ? h$1("button", {
					type: "button",
					className: "agy-sidebar-media-btn",
					"data-agy-action": "fullscreen",
					onClick: () => openLightbox(mediaSrc, fileName, filePath)
				}, translateOr("sidebarMedia.fullscreen", "Fullscreen")) : null, filePath ? h$1("button", {
					type: "button",
					className: "agy-sidebar-media-btn",
					"data-agy-action": "download",
					onClick: () => triggerBrowserDownload(filePath, fileName)
				}, translateOr("sidebarMedia.download", "Download")) : null, filePath ? h$1("button", {
					type: "button",
					className: "agy-sidebar-media-btn",
					"data-agy-action": "copy-path",
					onClick: handleCopyPath
				}, translateOr("sidebarMedia.copyPath", "Copy path")) : null, filePath && !builtInOnly ? h$1("button", {
					type: "button",
					className: "agy-sidebar-media-btn",
					"data-agy-action": "open",
					onClick: handleOpenInApp
				}, translateOr("sidebarMedia.openInApp", "Open in app")) : null)];
				let mediaNode = null;
				if (filePath && errorMsg === null) {
					if (kind === "video") mediaNode = h$1("video", {
						className: "agy-sidebar-media-video",
						src: mediaSrc,
						controls: true,
						playsInline: true,
						preload: "metadata",
						onLoadedMetadata: handleLoaded,
						onLoadedData: handleLoaded,
						onError: handleVideoError
					});
					else if (kind === "audio") mediaNode = h$1("audio", {
						className: "agy-sidebar-media-audio",
						src: mediaSrc,
						controls: true,
						preload: "metadata",
						onLoadedMetadata: handleLoaded,
						onCanPlay: handleLoaded,
						onError: () => handleFailure(mediaSrc)
					});
					else mediaNode = h$1("img", {
						className: "agy-sidebar-media-img",
						src: mediaSrc,
						alt: fileName,
						onLoad: handleLoaded,
						onError: () => handleFailure(mediaSrc)
					});
				}
				const statusBanner = errorMsg !== null ? h$1("div", { className: "agy-sidebar-media-error" }, h$1("div", { className: "agy-sidebar-media-error-title" }, translateOr("lightbox.unavailableTitle", "Preview unavailable")), h$1("div", { className: "agy-sidebar-media-error-detail" }, errorMsg), h$1("div", { className: "agy-sidebar-media-error-actions" }, h$1("button", {
					type: "button",
					className: "agy-sidebar-media-btn",
					"data-agy-action": "retry",
					onClick: handleReload
				}, translateOr("sidebarMedia.retry", "Reload")), filePath ? h$1("button", {
					type: "button",
					className: "agy-sidebar-media-btn",
					"data-agy-action": "download",
					onClick: () => triggerBrowserDownload(filePath, fileName)
				}, translateOr("sidebarMedia.download", "Download")) : null)) : loading ? h$1("div", { className: "agy-sidebar-media-status" }, transcoding ? translateOr("sidebarMedia.transcoding", "Transcoding to browser-compatible MP4…") : translateOr("lightbox.loading", "Loading media…")) : null;
				return h$1("div", {
					className: "agy-sidebar-media",
					"data-agy-sidebar-media": kind
				}, h$1("div", { className: "agy-sidebar-media-bar" }, ...toolbarChildren), h$1("div", { className: "agy-sidebar-media-stage" }, statusBanner, mediaNode));
			};
		}
		function buildDefinitions() {
			return [
				{
					id: SIDEBAR_VIDEO_ID,
					extensions: [...SIDEBAR_VIDEO_EXTENSIONS],
					binaryExtensions: [...SIDEBAR_VIDEO_EXTENSIONS],
					priority: "extension",
					title: () => translateOr("sidebarMedia.videoTitle", "Video Preview"),
					loading: "renderer",
					wrap: false
				},
				{
					id: SIDEBAR_AUDIO_ID,
					extensions: [...SIDEBAR_AUDIO_EXTENSIONS],
					binaryExtensions: [...SIDEBAR_AUDIO_EXTENSIONS],
					priority: "extension",
					title: () => translateOr("sidebarMedia.audioTitle", "Audio Preview"),
					loading: "renderer",
					wrap: false
				},
				{
					id: SIDEBAR_IMAGE_COMPAT_ID,
					extensions: [...SIDEBAR_IMAGE_COMPAT_EXTENSIONS],
					binaryExtensions: [...SIDEBAR_IMAGE_COMPAT_EXTENSIONS],
					priority: "extension",
					title: () => translateOr("sidebarMedia.imageTitle", "Extended Image Preview"),
					loading: "renderer",
					wrap: false
				}
			];
		}
		function registerPreviewDefinitions(ctx) {
			const registerAll = (scope) => {
				const previews = readService(scope, "documentPreviews");
				if (typeof previews?.register !== "function") return () => {};
				const disposers = [];
				for (const def of buildDefinitions()) try {
					const d = previews.register(def);
					if (typeof d === "function") disposers.push(d);
				} catch (err) {
					console.warn("[dsh-agy-link] sidebar documentPreview registration failed:", err);
				}
				return () => {
					for (const dispose of disposers) try {
						dispose();
					} catch {}
				};
			};
			if (typeof ctx.inject !== "function") return registerAll(ctx);
			const fiber = ctx.inject(["documentPreviews"], (scope) => {
				if (typeof scope.effect !== "function") return registerAll(scope);
				scope.effect(() => registerAll(scope), "agy-link: sidebar documentPreviews");
			});
			return () => {
				try {
					fiber?.dispose?.();
				} catch {}
			};
		}
		/**
		* Install DSH native right-sidebar video, audio, and extended image previews.
		* Degrades cleanly to a no-op on hosts without `documentPreviews` or `slots`.
		*/
		function installSidebarMediaPreviews(ctx) {
			const disposers = [];
			disposers.push(registerPreviewDefinitions(ctx));
			const slots = ctx.slots;
			if (typeof slots?.inject === "function" && typeof slots?.register === "function") {
				const VideoRenderer = createSidebarMediaRenderer(ctx, "video");
				const AudioRenderer = createSidebarMediaRenderer(ctx, "audio");
				const ImageRenderer = createSidebarMediaRenderer(ctx, "image");
				const slotDisposers = [];
				try {
					slots.inject("sidebar.right.tab.document", () => {
						const d1 = slots.register({
							name: "sidebar.right.tab.document",
							key: SIDEBAR_VIDEO_ID,
							locale: NS
						}, VideoRenderer);
						const d2 = slots.register({
							name: "sidebar.right.tab.document",
							key: SIDEBAR_AUDIO_ID,
							locale: NS
						}, AudioRenderer);
						const d3 = slots.register({
							name: "sidebar.right.tab.document",
							key: SIDEBAR_IMAGE_COMPAT_ID,
							locale: NS
						}, ImageRenderer);
						const cleanup = () => {
							for (const d of [
								d3,
								d2,
								d1
							]) try {
								d();
							} catch {}
						};
						slotDisposers.push(cleanup);
						return cleanup;
					});
				} catch (err) {
					console.warn("[dsh-agy-link] sidebar document slot registration failed:", err);
				}
				disposers.push(() => {
					for (const cleanup of slotDisposers.splice(0)) try {
						cleanup();
					} catch {}
				});
			}
			return () => {
				for (const dispose of disposers.reverse()) try {
					dispose();
				} catch {}
			};
		}
		//#endregion
		//#region src/client/services.ts
		let ctxRef = null;
		/** Remember the client root context for the DOM-level enhancers. */
		function setServicesContext(ctx) {
			ctxRef = ctx;
		}
		/** The client root context captured at apply() time (null before it). */
		function servicesContext() {
			return ctxRef;
		}
		/**
		* Resolve one Cordis service without declaring it.
		* @param ctx - a client context (root or injected).
		* @param name - the service id.
		* @returns the service, or undefined when this composition does not provide it.
		*/
		function serviceOf(ctx, name) {
			const c = ctx;
			if (c === null || c === void 0) return void 0;
			try {
				const fromReflect = c.reflect?.get?.(name, false);
				if (fromReflect !== void 0 && fromReflect !== null) return fromReflect;
			} catch {}
			try {
				const fromGet = c.get?.(name);
				if (fromGet !== void 0 && fromGet !== null) return fromGet;
			} catch {}
			try {
				const direct = c[name];
				return direct === void 0 || direct === null ? void 0 : direct;
			} catch {
				return;
			}
		}
		/** The Session the visible conversation belongs to; `''` when unknown. */
		function currentSessionId$1(ctx) {
			const value = serviceOf(ctx, "uiSession")?.current?.value;
			if (value !== void 0 && value !== null) for (const key of [
				"key",
				"sessionId",
				"id"
			]) {
				const id = value[key];
				if (typeof id === "string" && id !== "") return id;
			}
			const byId = serviceOf(ctx, "sessions")?.list?.getSnapshot?.()?.byId;
			if (byId !== void 0 && byId !== null) {
				const ids = Object.keys(byId);
				if (ids.length === 1 && ids[0] !== void 0) return ids[0];
			}
			return "";
		}
		//#endregion
		//#region src/client/status.ts
		const STATUS_CACHE_KEY = "dsh_agy_status_cache";
		function loadInitialStatusCache() {
			try {
				const raw = win$1.localStorage?.getItem(STATUS_CACHE_KEY);
				if (raw) {
					const parsed = JSON.parse(raw);
					if (parsed && typeof parsed === "object") return parsed;
				}
			} catch {}
			return null;
		}
		let statusCache = loadInitialStatusCache();
		setBuiltInMediaPreviewOnly(statusCache?.builtInMediaPreviewOnly === true);
		let lastEtag$1 = null;
		let lastPublishedEtag = null;
		let lastPublishedJson = null;
		let pendingPersistHandle = null;
		let pendingPersistJson = null;
		let inFlightStatus = null;
		function safeStringify(st) {
			if (st === null) return null;
			try {
				return JSON.stringify(st);
			} catch {
				return null;
			}
		}
		/**
		* Strip diagnostic-only volatile fields (`cacheStats`, `lastRun`) that no
		* client UI reads so background turns do not re-render mounted consoles.
		*/
		function comparableStatusJson(st) {
			if (st === null) return null;
			const rec = st;
			if (!("cacheStats" in rec) && !("lastRun" in rec)) return safeStringify(st);
			const { cacheStats: _c, lastRun: _l, ...uiRelevant } = rec;
			return safeStringify(uiRelevant);
		}
		function cancelPendingPersist() {
			if (pendingPersistHandle === null) return;
			const cancelIdle = win$1.cancelIdleCallback;
			if (pendingPersistHandle.kind === "idle" && typeof cancelIdle === "function") cancelIdle(pendingPersistHandle.id);
			else clearTimeout(pendingPersistHandle.id);
			pendingPersistHandle = null;
		}
		function schedulePersistStatus(json) {
			if (!win$1.localStorage) return;
			pendingPersistJson = json;
			if (pendingPersistHandle !== null) return;
			const flush = () => {
				pendingPersistHandle = null;
				const payload = pendingPersistJson;
				pendingPersistJson = null;
				if (payload === null) return;
				try {
					win$1.localStorage?.setItem(STATUS_CACHE_KEY, payload);
				} catch {}
			};
			const ric = win$1.requestIdleCallback;
			if (typeof ric === "function") pendingPersistHandle = {
				kind: "idle",
				id: ric(flush, { timeout: 1e3 })
			};
			else pendingPersistHandle = {
				kind: "timer",
				id: setTimeout(flush, 0)
			};
		}
		async function fetchStatusRaw(force) {
			if (!force && inFlightStatus !== null) return inFlightStatus;
			const job = (async () => {
				try {
					const init = {};
					const signal = timedSignal(STATUS_TIMEOUT_MS);
					if (signal !== void 0) init.signal = signal;
					if (!force && lastEtag$1 !== null) init.headers = { "If-None-Match": lastEtag$1 };
					const res = await win$1.fetch?.(base$1 + "/plugins/agy-link/status", init);
					if (!res) return { kind: "error" };
					if (res.status === 304) return { kind: "not-modified" };
					if (!res.ok) return { kind: "error" };
					const etag = res.headers?.get?.("etag") ?? res.headers?.get?.("ETag") ?? null;
					if (typeof etag === "string" && etag !== "") lastEtag$1 = etag;
					const data = await res.json?.();
					return data && typeof data === "object" ? {
						kind: "ok",
						data,
						etag: typeof etag === "string" && etag !== "" ? etag : null
					} : { kind: "error" };
				} catch {
					return { kind: "error" };
				}
			})().finally(() => {
				if (inFlightStatus === job) inFlightStatus = null;
			});
			inFlightStatus = job;
			return job;
		}
		const statusListeners = /* @__PURE__ */ new Set();
		let statusPollTimer = null;
		let statusPollInterval = 3e3;
		let statusFetchSeq = 0;
		let visibilityCleanup = null;
		function isStatusEqual(a, b) {
			if (a === b) return true;
			if (a === null || b === null) return false;
			try {
				return JSON.stringify(a) === JSON.stringify(b);
			} catch {
				return false;
			}
		}
		/**
		* UI visibility switches are opt-out: a missing/undefined flag means the
		* affordance stays visible (older hosts, a not-yet-polled status, or a status
		* payload fetched before this version shipped). Only an explicit `false`
		* hides it.
		*/
		function isUiVisible(status, key) {
			return status?.[key] !== false;
		}
		/** Subscribe a non-React consumer (a slot effect, a tab registry) to snapshot updates. */
		function subscribeStatusSnapshot(listener) {
			statusListeners.add(listener);
			return () => {
				statusListeners.delete(listener);
			};
		}
		/**
		* A poll that lands mid-scroll used to re-render the whole console (every panel,
		* every quota bar) while the compositor was already repainting a moving
		* scroller - a visible hitch or flash during the gesture. The snapshot is still
		* stored immediately (state stays truthful); only the LISTENER notification is
		* deferred until the scroll settles, then flushed once with the newest payload.
		*/
		let pendingPublish = null;
		function notifyListeners(st) {
			for (const fn of [...statusListeners]) try {
				fn(st);
			} catch {}
		}
		function flushPendingPublish() {
			const pending = pendingPublish;
			pendingPublish = null;
			if (pending !== null) notifyListeners(pending);
		}
		/**
		* `onScrollIdle` keeps a Set, so re-registering the same callback is a no-op.
		* Binding on every deferred publish (instead of a module flag) keeps working
		* after a teardown cleared the listeners: the next publish re-subscribes, while
		* the steady state still holds exactly one listener.
		*/
		function bindSettleFlush() {
			onScrollIdle(flushPendingPublish);
		}
		/** Single writer for the shared status snapshot (poll loop, refresh, tests). */
		function publishStatus(st, etag = null, preSerializedComparable = null) {
			const comparable = preSerializedComparable ?? comparableStatusJson(st);
			const persistable = comparable ?? safeStringify(st);
			statusCache = st;
			lastPublishedEtag = etag;
			lastPublishedJson = comparable;
			setBuiltInMediaPreviewOnly(st.builtInMediaPreviewOnly === true);
			if (persistable !== null) schedulePersistStatus(persistable);
			if (isScrollActive()) {
				pendingPublish = st;
				bindSettleFlush();
				return;
			}
			notifyListeners(st);
		}
		/** Synchronous read of the latest shared status snapshot for DOM enhancers. */
		function getStatusSnapshot() {
			return statusCache;
		}
		async function statusPollTick(force = false) {
			if (!force && win$1.document?.hidden === true) return;
			const seq = ++statusFetchSeq;
			const res = await fetchStatusRaw(force);
			if (res.kind === "ok" && seq === statusFetchSeq) {
				if (res.etag !== null && res.etag === lastPublishedEtag) return;
				const nextJson = comparableStatusJson(res.data);
				if (lastPublishedJson !== null && nextJson !== null) {
					if (nextJson === lastPublishedJson) {
						lastPublishedEtag = res.etag;
						return;
					}
				} else if (isStatusEqual(statusCache, res.data)) {
					lastPublishedEtag = res.etag;
					return;
				}
				publishStatus(res.data, res.etag, nextJson);
			}
		}
		function attachVisibilityWake() {
			if (visibilityCleanup !== null) return;
			const doc = win$1.document;
			const w = win$1;
			const onWake = () => {
				if (doc?.hidden !== true && statusListeners.size > 0) statusPollTick(false);
			};
			doc?.addEventListener?.("visibilitychange", onWake);
			w.addEventListener?.("focus", onWake);
			visibilityCleanup = () => {
				doc?.removeEventListener?.("visibilitychange", onWake);
				w.removeEventListener?.("focus", onWake);
			};
		}
		function ensureStatusPolling() {
			attachVisibilityWake();
			if (statusPollTimer !== null) {
				if (statusPollInterval !== 3e3) {
					clearInterval(statusPollTimer);
					statusPollTimer = null;
				} else return;
			}
			statusPollInterval = 3e3;
			statusPollTick(false);
			statusPollTimer = setInterval(() => {
				statusPollTick(false);
			}, 3e3);
			statusPollTimer?.unref?.();
		}
		function stopStatusPollingIfIdle() {
			if (statusListeners.size === 0 && statusPollTimer !== null && statusPollInterval === 3e3) {
				clearInterval(statusPollTimer);
				statusPollInterval = 15e3;
				statusPollTimer = setInterval(() => {
					statusPollTick(false);
				}, 15e3);
				statusPollTimer?.unref?.();
			}
		}
		/** Stop the shared poll loop (plugin teardown / reload). */
		function disposeStatusPolling() {
			if (statusPollTimer !== null) {
				clearInterval(statusPollTimer);
				statusPollTimer = null;
			}
			visibilityCleanup?.();
			visibilityCleanup = null;
			lastEtag$1 = null;
			lastPublishedEtag = null;
			lastPublishedJson = null;
			cancelPendingPersist();
			pendingPersistJson = null;
			inFlightStatus = null;
			pendingPublish = null;
		}
		/**
		* Subscribe a component to the shared status poll. Returns the latest
		* snapshot plus a manual refresh that keeps the last good snapshot on a
		* transient failure (a failed refresh used to flip the whole panel back to
		* its loading state).
		*/
		function useAgyStatus() {
			const [status, setStatus] = useState$1(statusCache);
			useEffect$1(() => {
				statusListeners.add(setStatus);
				ensureStatusPolling();
				return () => {
					statusListeners.delete(setStatus);
					stopStatusPollingIfIdle();
				};
			}, []);
			const refresh = () => statusPollTick(true);
			return {
				status,
				refresh
			};
		}
		/**
		* Subscribe only to a derived slice of StatusPayload so per-message timeline
		* controls ignore unrelated quota/warmup ticks.
		*/
		function useStatusSelector(selector) {
			const [selected, setSelected] = useState$1(() => selector(statusCache));
			const selectorRef = useRef(selector);
			selectorRef.current = selector;
			useEffect$1(() => {
				const listener = (next) => {
					const computed = selectorRef.current(next);
					setSelected((prev) => Object.is(prev, computed) ? prev : computed);
				};
				statusListeners.add(listener);
				ensureStatusPolling();
				return () => {
					statusListeners.delete(listener);
					stopStatusPollingIfIdle();
				};
			}, []);
			return selected;
		}
		//#endregion
		//#region src/client/markdown-parse.ts
		const INLINE_TOKEN = /`[^`\n]+`|\*\*(?=\S)[^*\n]*?(?<=\S)\*\*|__(?=\S)[^_\n]*?(?<=\S)__|~~(?=\S)[^~\n]*?(?<=\S)~~|\*(?=\S)[^*\n]*?(?<=\S)\*|_(?=\S)[^_\n]*?(?<=\S)_|\[[^\]\n]*\]\([^)\s]*\)/;
		/** Split one line of Markdown into inline tokens. */
		function parseInline(text) {
			const out = [];
			let rest = text;
			let guard = 0;
			while (rest !== "" && guard++ < 4e3) {
				const match = INLINE_TOKEN.exec(rest);
				if (match === null) {
					out.push({
						type: "text",
						text: rest
					});
					break;
				}
				const token = match[0];
				if (match.index > 0) out.push({
					type: "text",
					text: rest.slice(0, match.index)
				});
				if (token.startsWith("`")) out.push({
					type: "code",
					text: token.slice(1, -1)
				});
				else if (token.startsWith("**") || token.startsWith("__")) out.push({
					type: "strong",
					text: token.slice(2, -2)
				});
				else if (token.startsWith("~~")) out.push({
					type: "del",
					text: token.slice(2, -2)
				});
				else if (token.startsWith("*") || token.startsWith("_")) out.push({
					type: "em",
					text: token.slice(1, -1)
				});
				else {
					const link = /^\[([^\]]*)\]\(([^)\s]*)\)$/.exec(token);
					out.push({
						type: "link",
						text: link?.[1] ?? token,
						href: link?.[2] ?? ""
					});
				}
				rest = rest.slice(match.index + token.length);
			}
			return out;
		}
		const FENCE = /^\s*(```+|~~~+)\s*([\w+#.-]*)\s*$/;
		const HEADING = /^(#{1,6})\s+(.*)$/;
		const RULE = /^\s*([-*_])(?:\s*\1){2,}\s*$/;
		const QUOTE = /^\s*>\s?(.*)$/;
		const LIST_ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
		const TABLE_DIVIDER = /^\s*\|?(\s*:?-{2,}:?\s*\|)+\s*:?-*:?\s*\|?\s*$/;
		const TASK = /^\[([ xX])\]\s+(.*)$/;
		/** Visual indent of a line, counting a tab as four columns. */
		function indentOf(line) {
			let width = 0;
			for (const ch of line) if (ch === " ") width += 1;
			else if (ch === "	") width += 4;
			else break;
			return width;
		}
		/** Split a table row on unescaped pipes. */
		function tableCells(line) {
			const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
			const cells = [];
			let cur = "";
			for (let i = 0; i < trimmed.length; i++) {
				const ch = trimmed[i];
				if (ch === "\\" && trimmed[i + 1] === "|") {
					cur += "|";
					i++;
				} else if (ch === "|") {
					cells.push(cur.trim());
					cur = "";
				} else cur += ch;
			}
			cells.push(cur.trim());
			return cells;
		}
		function isBlockStart(line) {
			return FENCE.test(line) || HEADING.test(line) || RULE.test(line) || QUOTE.test(line) || LIST_ITEM.test(line);
		}
		/**
		* Parse a whole Markdown document into blocks.
		*
		* `baseIndent` lets the list parser recurse on the dedented body of one item
		* without copying strings around.
		*/
		function parseMarkdown(text, baseIndent = 0) {
			const lines = text.replace(/\r\n?/g, "\n").split("\n");
			const blocks = [];
			let i = 0;
			while (i < lines.length) {
				const line = lines[i] ?? "";
				if (line.trim() === "") {
					i++;
					continue;
				}
				const fence = FENCE.exec(line);
				if (fence !== null) {
					const marker = fence[1] ?? "```";
					const lang = fence[2] ?? "";
					const body = [];
					i++;
					while (i < lines.length && !(lines[i] ?? "").trim().startsWith(marker)) {
						body.push(lines[i] ?? "");
						i++;
					}
					i++;
					blocks.push({
						type: "code",
						lang,
						text: body.join("\n")
					});
					continue;
				}
				const heading = HEADING.exec(line);
				if (heading !== null) {
					const level = Math.min(6, (heading[1] ?? "#").length);
					blocks.push({
						type: "heading",
						level,
						inline: parseInline((heading[2] ?? "").trim())
					});
					i++;
					continue;
				}
				if (RULE.test(line)) {
					blocks.push({ type: "rule" });
					i++;
					continue;
				}
				if (line.includes("|") && TABLE_DIVIDER.test(lines[i + 1] ?? "")) {
					const header = tableCells(line).map(parseInline);
					const rows = [];
					i += 2;
					while (i < lines.length && (lines[i] ?? "").includes("|") && (lines[i] ?? "").trim() !== "") {
						rows.push(tableCells(lines[i] ?? "").map(parseInline));
						i++;
					}
					blocks.push({
						type: "table",
						header,
						rows
					});
					continue;
				}
				if (QUOTE.exec(line) !== null) {
					const body = [];
					while (i < lines.length) {
						const inner = QUOTE.exec(lines[i] ?? "");
						if (inner === null) break;
						body.push(inner[1] ?? "");
						i++;
					}
					blocks.push({
						type: "quote",
						blocks: parseMarkdown(body.join("\n"), baseIndent)
					});
					continue;
				}
				const item = LIST_ITEM.exec(line);
				if (item !== null) {
					const listIndent = indentOf(item[1] ?? "") + baseIndent;
					const ordered = /^\d/.test(item[2] ?? "");
					const start = ordered ? Number.parseInt(item[2] ?? "1", 10) || 1 : 1;
					const items = [];
					while (i < lines.length) {
						const cur = lines[i] ?? "";
						const hit = LIST_ITEM.exec(cur);
						const curIndent = indentOf(cur);
						if (hit !== null && curIndent + baseIndent === listIndent && /^\d/.test(hit[2] ?? "") === ordered) {
							let rest = hit[3] ?? "";
							let checked = null;
							const task = TASK.exec(rest);
							if (task !== null) {
								checked = (task[1] ?? " ").toLowerCase() === "x";
								rest = task[2] ?? "";
							}
							const body = [rest];
							i++;
							while (i < lines.length) {
								const next = lines[i] ?? "";
								if (next.trim() === "") {
									const after = lines[i + 1] ?? "";
									if (LIST_ITEM.test(after) || indentOf(after) + baseIndent > listIndent) {
										body.push("");
										i++;
										continue;
									}
									break;
								}
								if (indentOf(next) + baseIndent <= listIndent && (LIST_ITEM.test(next) || isBlockStart(next))) break;
								if (indentOf(next) + baseIndent <= listIndent) break;
								body.push(next.slice(Math.min(next.length, listIndent + 2)));
								i++;
							}
							const [first, ...restLines] = body;
							const inline = parseInline(first ?? "");
							const children = restLines.length > 0 && restLines.some((l) => l.trim() !== "") ? parseMarkdown(restLines.join("\n")) : [];
							items.push({
								inline,
								checked,
								children
							});
							continue;
						}
						break;
					}
					blocks.push({
						type: "list",
						ordered,
						start,
						items
					});
					continue;
				}
				const para = [];
				while (i < lines.length) {
					const cur = lines[i] ?? "";
					if (cur.trim() === "" || isBlockStart(cur)) break;
					para.push(cur.trim());
					i++;
				}
				blocks.push({
					type: "paragraph",
					inline: parseInline(para.join("\n"))
				});
			}
			return blocks;
		}
		//#endregion
		//#region src/client/markdown.ts
		function renderInlineTokens(tokens, keyPrefix) {
			return tokens.map((token, index) => {
				const key = keyPrefix + "-" + index;
				switch (token.type) {
					case "code": return h$1("code", { key }, token.text);
					case "strong": return h$1("strong", { key }, token.text);
					case "em": return h$1("em", { key }, token.text);
					case "del": return h$1("del", { key }, token.text);
					case "link": return h$1("span", {
						key,
						className: "agy-md-link",
						title: token.href
					}, token.text);
					default: return token.text;
				}
			});
		}
		function renderItem(item, key) {
			return h$1("li", {
				key,
				className: item.checked === null ? void 0 : "agy-md-task"
			}, item.checked === null ? null : h$1("span", {
				className: "agy-md-check",
				"data-checked": item.checked ? "true" : "false"
			}, item.checked ? "✓" : "○"), ...renderInlineTokens(item.inline, key + "-i"), item.children.length > 0 ? renderBlocks(item.children, key + "-c") : null);
		}
		function renderBlock(block, key) {
			switch (block.type) {
				case "heading": return h$1("h" + block.level, { key }, ...renderInlineTokens(block.inline, key));
				case "code": return h$1("pre", {
					key,
					className: "agy-md-code"
				}, block.lang === "" ? null : h$1("span", { className: "agy-md-lang" }, block.lang), h$1("code", null, block.text));
				case "list": return h$1(block.ordered ? "ol" : "ul", {
					key,
					start: block.ordered && block.start !== 1 ? block.start : void 0
				}, ...block.items.map((item, index) => renderItem(item, key + "-" + index)));
				case "quote": return h$1("blockquote", { key }, ...renderBlocks(block.blocks, key));
				case "rule": return h$1("hr", { key });
				case "table": return h$1("table", {
					key,
					className: "agy-md-table"
				}, h$1("thead", null, h$1("tr", null, ...block.header.map((cell, index) => h$1("th", { key: "h" + index }, ...renderInlineTokens(cell, key + "h" + index))))), h$1("tbody", null, ...block.rows.map((row, rowIndex) => h$1("tr", { key: "r" + rowIndex }, ...row.map((cell, cellIndex) => h$1("td", { key: "c" + cellIndex }, ...renderInlineTokens(cell, key + "r" + rowIndex + "c" + cellIndex)))))));
				default: return h$1("p", { key }, ...renderInlineTokens(block.inline, key));
			}
		}
		function renderBlocks(blocks, keyPrefix) {
			return blocks.map((block, index) => renderBlock(block, keyPrefix + "-" + index));
		}
		/** Render one Markdown document as React elements inside `.agy-md`. */
		function renderMarkdown$1(text) {
			return h$1("div", { className: "agy-md" }, ...renderBlocks(parseMarkdown(text), "md"));
		}
		/** Render a single line of inline Markdown (checklist rows, captions). */
		function renderInline(text) {
			return h$1("span", { className: "agy-md agy-md-inline" }, ...renderInlineTokens(parseInline(text), "in"));
		}
		/**
		* Markdown styles. Every colour is a DSH token so light and dark come from the
		* host theme; the type scale mirrors DSH's own Markdown surface.
		*/
		const MARKDOWN_CSS = `
.agy-md {
  font-size: var(--dsw-font-markdown-base-font-size, 13.5px);
  line-height: var(--dsw-font-markdown-base-line-height, 22px);
  color: var(--dsw-alias-label-primary, #1a1c21);
  overflow-wrap: break-word;
}
.agy-md-inline { display: inline; font-size: inherit; line-height: inherit; }
.agy-md > :first-child { margin-top: 0; }
.agy-md > :last-child { margin-bottom: 0; }
.agy-md p { margin: 0 0 8px 0; white-space: pre-wrap; }
.agy-md h1, .agy-md h2, .agy-md h3, .agy-md h4, .agy-md h5, .agy-md h6 {
  margin: 14px 0 6px 0; font-weight: 600; line-height: 1.4;
  color: var(--dsw-alias-label-primary, #1a1c21);
}
.agy-md h1 { font-size: 1.3em; }
.agy-md h2 { font-size: 1.2em; }
.agy-md h3 { font-size: 1.1em; }
.agy-md h4, .agy-md h5, .agy-md h6 { font-size: 1em; }
.agy-md ul, .agy-md ol { margin: 0 0 8px 0; padding-left: 20px; }
.agy-md li { margin: 2px 0; }
.agy-md li > ul, .agy-md li > ol { margin: 2px 0 0 0; }
.agy-md li.agy-md-task { list-style: none; margin-left: -16px; }
.agy-md .agy-md-check {
  display: inline-block; width: 14px; margin-right: 4px;
  color: var(--dsw-alias-label-tertiary, #8a8f98);
}
.agy-md .agy-md-check[data-checked="true"] { color: var(--dsw-alias-state-success-primary, #22c55e); }
.agy-md code {
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  font-size: .9em; padding: 1px 4px; border-radius: 4px;
  background: var(--dsw-alias-markdown-inline-code, rgba(127,127,127,.16));
}
.agy-md pre {
  position: relative; margin: 0 0 8px 0; padding: 8px 10px; overflow-x: auto;
  border: 0.5px solid var(--dsw-alias-border-l1, rgba(127,127,127,.2));
  border-radius: 6px;
  background: var(--dsw-alias-markdown-code-block, rgba(127,127,127,.06));
}
.agy-md pre code { background: transparent; padding: 0; font-size: 12.5px; }
.agy-md .agy-md-lang {
  display: block; margin-bottom: 4px; font-size: 10px; letter-spacing: .06em;
  text-transform: uppercase; color: var(--dsw-alias-label-tertiary, #8a8f98);
}
.agy-md blockquote {
  margin: 0 0 8px 0; padding: 2px 0 2px 10px;
  border-left: 2px solid var(--dsw-alias-border-l2, rgba(127,127,127,.28));
  color: var(--dsw-alias-label-secondary, #4a4c55);
}
.agy-md hr {
  margin: 10px 0; border: 0; border-top: 0.5px dashed var(--dsw-alias-border-l2, rgba(127,127,127,.28));
}
.agy-md table { margin: 0 0 8px 0; border-collapse: collapse; font-size: 12.5px; }
.agy-md th, .agy-md td {
  padding: 4px 8px; text-align: left; vertical-align: top;
  border: 0.5px solid var(--dsw-alias-border-l1, rgba(127,127,127,.2));
}
.agy-md th { background: var(--dsw-alias-markdown-code-block-banner, rgba(127,127,127,.05)); font-weight: 600; }
.agy-md .agy-md-link {
  color: var(--dsw-alias-state-business-primary, #2563eb);
  text-decoration: underline; text-underline-offset: 2px; cursor: help;
}
`;
		const STYLE_ID$1 = "dsh-agy-link-markdown-css";
		/** Install the Markdown stylesheet once per document. */
		function injectMarkdownStyles() {
			const doc = globalThis.document;
			if (doc === void 0 || doc === null) return;
			const existing = doc.getElementById(STYLE_ID$1);
			if (existing !== null && existing !== void 0) {
				if (existing.textContent !== MARKDOWN_CSS) existing.textContent = MARKDOWN_CSS;
				return;
			}
			const style = doc.createElement("style");
			style.id = STYLE_ID$1;
			style.textContent = MARKDOWN_CSS;
			const parent = doc.head ?? doc.documentElement;
			if (parent !== null && parent !== void 0) parent.appendChild(style);
		}
		injectMarkdownStyles();
		//#endregion
		//#region src/client/orchestration/data.ts
		/** Fast enough to feel live while a turn streams, cheap because it is one GET. */
		const LIVE_POLL_MS = 1200;
		const IDLE_POLL_MS = 5e3;
		let state = {
			snapshot: null,
			loaded: false,
			unavailable: false
		};
		const listeners = /* @__PURE__ */ new Set();
		let currentSession = "";
		let timer = null;
		let inFlight = false;
		let failures = 0;
		/**
		* The host answered `disabled`: `showOrchestration` is off, so every poll would
		* rebuild a snapshot nobody can render. Set once, cleared on session change and
		* on a manual refresh (the toggle may have been flipped back on).
		*/
		let disabledByHost = false;
		let lastEtag = null;
		let lastSnapshotJson = null;
		let pendingEmit = false;
		let cancelScrollIdle = null;
		function emit() {
			for (const listener of [...listeners]) listener();
		}
		function clearDeferredEmit() {
			pendingEmit = false;
			if (cancelScrollIdle !== null) {
				cancelScrollIdle();
				cancelScrollIdle = null;
			}
		}
		function scheduleEmit() {
			if (isScrollActive()) {
				pendingEmit = true;
				if (cancelScrollIdle === null) cancelScrollIdle = onScrollIdle(() => {
					const unbind = cancelScrollIdle;
					cancelScrollIdle = null;
					unbind?.();
					if (pendingEmit) {
						pendingEmit = false;
						emit();
					}
				});
				return;
			}
			clearDeferredEmit();
			emit();
		}
		function schedule(ms) {
			if (timer !== null) clearTimeout(timer);
			const handle = setTimeout(() => {
				timer = null;
				poll();
			}, ms);
			handle.unref?.();
			timer = handle;
		}
		function noteFailure() {
			failures += 1;
			if (state.snapshot === null && failures >= 3 && !state.unavailable) {
				state = {
					...state,
					unavailable: true
				};
				scheduleEmit();
			}
		}
		async function poll() {
			if (inFlight || currentSession === "") return;
			if (win$1.document?.hidden === true) {
				if (currentSession !== "" && listeners.size > 0) schedule(state.snapshot?.live === true ? LIVE_POLL_MS : IDLE_POLL_MS);
				return;
			}
			const session = currentSession;
			inFlight = true;
			try {
				const init = {};
				const signal = timedSignal(STATUS_TIMEOUT_MS);
				if (signal !== void 0) init.signal = signal;
				if (lastEtag !== null) init.headers = { "If-None-Match": lastEtag };
				const res = await win$1.fetch?.(`${base$1}/plugins/agy-link/orchestration?session=${encodeURIComponent(session)}`, init);
				if (currentSession !== session) return;
				if (!res) {
					noteFailure();
					return;
				}
				if (res.status === 304) {
					failures = 0;
					return;
				}
				if (!res.ok) {
					noteFailure();
					return;
				}
				const payload = await res.json?.();
				if (currentSession !== session) return;
				if (payload?.disabled === true) {
					disabledByHost = true;
					failures = 0;
					if (timer !== null) {
						clearTimeout(timer);
						timer = null;
					}
					state = {
						snapshot: null,
						loaded: true,
						unavailable: false
					};
					scheduleEmit();
					return;
				}
				if (payload && payload.orchestration !== void 0) {
					failures = 0;
					const etag = res.headers?.get?.("etag") ?? res.headers?.get?.("ETag") ?? null;
					lastEtag = typeof etag === "string" && etag !== "" ? etag : null;
					let nextJson = null;
					try {
						nextJson = JSON.stringify(payload.orchestration);
					} catch {
						nextJson = null;
					}
					if (state.loaded && !state.unavailable && nextJson !== null && nextJson === lastSnapshotJson) return;
					lastSnapshotJson = nextJson;
					state = {
						snapshot: payload.orchestration,
						loaded: true,
						unavailable: false
					};
					scheduleEmit();
					return;
				}
				noteFailure();
			} catch {
				noteFailure();
			} finally {
				inFlight = false;
				if (!disabledByHost && currentSession !== "" && listeners.size > 0) schedule(state.snapshot?.live === true ? LIVE_POLL_MS : IDLE_POLL_MS);
			}
		}
		/**
		* Subscribe to one session's orchestration snapshot.
		* @param sessionId - the conversation's DSH session id; `''` means "not connected".
		* @returns the snapshot (null until the first answer), whether the first load
		*   has given up, and a manual refresh.
		*/
		function useOrchestration(sessionId, enabled = true) {
			const [, setTick] = useState$1(0);
			useEffect$1(() => {
				if (enabled === false) return void 0;
				const listener = () => setTick((n) => n + 1);
				listeners.add(listener);
				if (sessionId !== "" && sessionId !== currentSession) {
					currentSession = sessionId;
					failures = 0;
					disabledByHost = false;
					lastEtag = null;
					lastSnapshotJson = null;
					clearDeferredEmit();
					state = {
						snapshot: null,
						loaded: false,
						unavailable: false
					};
					emit();
				}
				if (sessionId !== "" && sessionId === currentSession && !inFlight) poll();
				return () => {
					listeners.delete(listener);
					if (listeners.size === 0) {
						if (timer !== null) {
							clearTimeout(timer);
							timer = null;
						}
						currentSession = "";
						failures = 0;
						lastEtag = null;
						lastSnapshotJson = null;
						clearDeferredEmit();
						state = {
							snapshot: null,
							loaded: false,
							unavailable: false
						};
					}
				};
			}, [sessionId, enabled]);
			return {
				snapshot: state.snapshot,
				loaded: state.loaded,
				unavailable: state.unavailable,
				refresh: () => {
					failures = 0;
					lastEtag = null;
					disabledByHost = false;
					if (state.unavailable) {
						state = {
							...state,
							unavailable: false
						};
						emit();
					}
					poll();
				}
			};
		}
		//#endregion
		//#region src/client/orchestration/format.ts
		/** `12,345` → `12.3k`, `997` → `997`, `1_048_576` → `1.0M`. */
		function formatTokens(n) {
			if (n === void 0 || !Number.isFinite(n) || n < 0) return "—";
			if (n < 1e3) return String(Math.round(n));
			if (n < 1e6) return (n / 1e3).toFixed(n < 1e4 ? 1 : 0) + "k";
			return (n / 1e6).toFixed(1) + "M";
		}
		/** `950` → `950ms`, `1234` → `1.2s`, `65_000` → `1m 05s`, `3_600_000` → `1h 00m`. */
		function formatDuration$1(ms) {
			if (ms === void 0 || !Number.isFinite(ms) || ms < 0) return "";
			if (ms < 1e3) return Math.max(1, Math.round(ms)) + "ms";
			const s = ms / 1e3;
			if (s < 60) return (Math.round(s * 10) / 10).toFixed(s < 10 ? 1 : 0) + "s";
			const m = Math.floor(s / 60);
			if (m < 60) return String(m) + "m " + String(Math.round(s % 60)).padStart(2, "0") + "s";
			return Math.floor(m / 60) + "h " + String(m % 60).padStart(2, "0") + "m";
		}
		/** Context occupancy as a 0–100 bar width; undefined when the window is unknown. */
		function contextPercent(used, size) {
			if (used === void 0 || size === void 0 || !Number.isFinite(used) || !Number.isFinite(size) || size <= 0) return void 0;
			return Math.max(0, Math.min(100, used / size * 100));
		}
		//#endregion
		//#region src/client/orchestration/Panel.ts
		const TEXT = "var(--agy-text-primary)";
		const MUTED = "var(--agy-text-secondary)";
		const CARD = "var(--agy-bg-card)";
		const BORDER = "var(--agy-border-card)";
		const PLANNER$1 = "#8b5cf6";
		const EXECUTOR$1 = "#10b981";
		const label = {
			planner: "planner",
			executor: "executor",
			unknown: "seat"
		};
		function seatColor(role) {
			if (role === "planner") return PLANNER$1;
			if (role === "executor") return EXECUTOR$1;
			return MUTED;
		}
		function section(title, extra, children) {
			return h$1("section", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "6px",
				padding: "10px 12px",
				borderBottom: "1px solid var(--agy-border-card)"
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "8px",
				fontSize: "11px",
				letterSpacing: "0.06em",
				textTransform: "uppercase",
				color: MUTED
			} }, h$1("span", { style: { fontWeight: 600 } }, title), extra === void 0 || extra === null ? null : h$1("span", { style: { marginLeft: "auto" } }, extra)), ...children);
		}
		function chip(text, color, filled = false) {
			return h$1("span", {
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: "4px",
					padding: "0 6px",
					height: "16px",
					borderRadius: "8px",
					fontSize: "10px",
					fontWeight: 600,
					lineHeight: "16px",
					whiteSpace: "nowrap",
					color: filled ? "#fff" : color,
					background: filled ? color : "transparent",
					border: "1px solid " + (filled ? color : color),
					opacity: filled ? 1 : .9
				},
				title: text
			}, text);
		}
		function seatRow(seat) {
			const color = seatColor(seat.role);
			const seatRowStyle = {
				display: "flex",
				alignItems: "center",
				flexWrap: "wrap",
				gap: "6px 8px",
				padding: "6px 8px",
				borderRadius: "6px",
				background: CARD,
				border: "1px solid var(--agy-border-card)",
				borderLeft: "3px solid " + color
			};
			return h$1("div", { style: seatRowStyle }, chip(label[seat.role], color, true), h$1("span", {
				style: {
					color: TEXT,
					fontSize: "12px",
					fontWeight: 600,
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap"
				},
				title: seat.model
			}, seat.short || seat.model || "—"), h$1("span", { style: {
				marginLeft: "auto",
				display: "flex",
				gap: "8px",
				fontSize: "11px",
				color: MUTED,
				whiteSpace: "nowrap"
			} }, h$1("span", { title: "calls this turn" }, String(seat.calls) + "×"), h$1("span", { title: "last prompt tokens (cache read)" }, formatTokens(seat.contextTokens) + (seat.cacheReadTokens !== void 0 ? " (" + formatTokens(seat.cacheReadTokens) + " cache)" : "")), h$1("span", { title: "本轮累计 token（输入 ↑ / 输出 ↓），不是当前上下文占用" }, "↑" + formatTokens(seat.inputTokens) + " ↓" + formatTokens(seat.outputTokens))));
		}
		function todoGlyph(state) {
			if (state === "done") return {
				glyph: "✓",
				color: EXECUTOR$1
			};
			if (state === "in_progress") return {
				glyph: "▶",
				color: PLANNER$1
			};
			return {
				glyph: "○",
				color: MUTED
			};
		}
		function todoRow(todo) {
			const { glyph, color } = todoGlyph(todo.state);
			return h$1("div", { style: {
				display: "flex",
				gap: "6px",
				fontSize: "12px",
				alignItems: "baseline",
				color: todo.state === "done" ? MUTED : TEXT
			} }, h$1("span", { style: {
				color,
				width: "12px",
				flex: "0 0 12px"
			} }, glyph), h$1("span", { style: {
				textDecoration: todo.state === "done" ? "line-through" : "none",
				minWidth: 0
			} }, renderInline(todo.text)));
		}
		function subagentRow(item, now) {
			const color = item.running ? EXECUTOR$1 : MUTED;
			return h$1("div", { style: {
				display: "flex",
				gap: "6px",
				fontSize: "12px",
				alignItems: "baseline",
				color: TEXT
			} }, h$1("span", {
				style: {
					color,
					width: "12px",
					flex: "0 0 12px"
				},
				title: item.running ? "running" : item.state ?? "done"
			}, item.running ? "●" : "○"), h$1("span", { style: { fontWeight: 600 } }, item.role || item.typeName || "subagent"), h$1("span", {
				style: {
					color: MUTED,
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
					flex: 1
				},
				title: item.lastAction
			}, item.lastAction), h$1("span", { style: {
				color: MUTED,
				whiteSpace: "nowrap",
				fontSize: "11px"
			} }, formatDuration$1(Math.max(0, (item.running ? now : item.lastAt) - item.startedAt))));
		}
		function stepRow(step, now, last) {
			const color = seatColor(step.seat);
			const active = step.state === "ACTIVE";
			const failed = step.state === "ERROR";
			const end = step.endedAt ?? (active ? now : void 0);
			return h$1("div", { style: {
				display: "flex",
				gap: "6px",
				alignItems: "baseline",
				fontSize: "12px",
				padding: "2px 0",
				borderBottom: last ? "none" : "1px dashed var(--agy-border-card)",
				opacity: step.state === "CANCELED" ? .5 : 1
			} }, h$1("span", {
				style: {
					color,
					width: "6px",
					flex: "0 0 6px"
				},
				title: label[step.seat] + (step.model !== void 0 ? " · " + step.model : "")
			}, active ? "◐" : failed ? "✕" : "•"), h$1("span", { style: {
				fontFamily: "ui-monospace, monospace",
				fontSize: "11px",
				color: failed ? "#ef4444" : TEXT,
				whiteSpace: "nowrap"
			} }, step.tool), h$1("span", {
				style: {
					color: MUTED,
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
					flex: 1
				},
				title: step.brief
			}, step.brief), end === void 0 ? null : h$1("span", { style: {
				color: MUTED,
				fontSize: "11px",
				whiteSpace: "nowrap"
			} }, formatDuration$1(end - step.startedAt)));
		}
		function backgroundRow(task) {
			const tail = task.lines.slice(-6);
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "2px",
				padding: "2px 0"
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "baseline",
				gap: "6px",
				fontSize: "12px"
			} }, h$1("span", { style: { color: MUTED } }, "⌁"), h$1("span", { style: {
				fontFamily: "ui-monospace, monospace",
				fontSize: "11px",
				color: TEXT
			} }, task.taskId), task.skipped > 0 ? h$1("span", { style: {
				fontSize: "10px",
				color: MUTED
			} }, "（跳过 " + task.skipped + " 行）") : null, h$1("span", { style: {
				marginLeft: "auto",
				fontSize: "10px",
				color: MUTED
			} }, task.lines.length + " 行")), h$1("div", { style: {
				fontFamily: "ui-monospace, monospace",
				fontSize: "11px",
				color: MUTED,
				whiteSpace: "pre",
				overflowX: "auto",
				lineHeight: 1.45,
				maxHeight: "132px"
			} }, tail.join("\n")));
		}
		function contextBar(context, seats) {
			const used = context.used;
			const size = context.size;
			const pct = contextPercent(used, size);
			const hot = pct !== void 0 && pct >= 80;
			const owner = context.seat === void 0 || context.seat === "unknown" ? "最近一次内部调用" : context.seat === "planner" ? "planner 最近一次调用" : "executor 最近一次调用";
			const rows = seats.filter((seat) => seat.contextTokens !== void 0 && seat.contextTokens > 0).map((seat) => h$1("div", { style: {
				display: "flex",
				alignItems: "baseline",
				gap: "6px",
				fontSize: "11px",
				color: MUTED
			} }, h$1("span", { style: {
				color: seatColor(seat.role),
				fontWeight: 600
			} }, label[seat.role]), h$1("span", null, formatTokens(seat.contextTokens) + (seat.cacheReadTokens !== void 0 && seat.cacheReadTokens > 0 ? "（命中 " + formatTokens(seat.cacheReadTokens) + "）" : "")), h$1("span", { style: { marginLeft: "auto" } }, seat.short)));
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "4px"
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "baseline",
				gap: "6px",
				fontSize: "12px",
				color: TEXT
			} }, h$1("span", null, formatTokens(used) + " / " + formatTokens(size)), pct === void 0 ? null : h$1("span", { style: { color: hot ? "#f59e0b" : MUTED } }, pct.toFixed(0) + "%"), h$1("span", { style: {
				marginLeft: "auto",
				fontSize: "11px",
				color: MUTED
			} }, "agy usage_update")), h$1("div", { style: {
				height: "4px",
				borderRadius: "2px",
				background: BORDER,
				overflow: "hidden"
			} }, h$1("div", { style: {
				width: (pct ?? 0) + "%",
				height: "100%",
				background: hot ? "#f59e0b" : EXECUTOR$1
			} })), h$1("div", { style: {
				fontSize: "11px",
				color: MUTED
			} }, owner), ...rows);
		}
		/**
		* The planner's own Markdown, clipped to a few lines until expanded.
		*
		* A real component because it owns hook state; the Markdown itself comes from
		* the shared renderer, so headings, lists and code fences read like the chat.
		*/
		function PlanText(props) {
			const plan = props.plan;
			const [open, setOpen] = useState$1(false);
			const lines = plan.split(/\r?\n/);
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "4px"
			} }, h$1("div", { style: {
				padding: "6px 8px",
				borderRadius: "6px",
				background: CARD,
				border: "1px solid var(--agy-border-card)",
				maxHeight: open ? "440px" : "72px",
				overflow: "auto"
			} }, renderMarkdown$1(plan)), lines.length > 3 ? h$1("button", {
				type: "button",
				onClick: () => setOpen((v) => !v),
				style: {
					alignSelf: "flex-start",
					border: "none",
					background: "transparent",
					color: MUTED,
					fontSize: "11px",
					cursor: "pointer",
					padding: 0
				}
			}, open ? "收起计划" : "展开完整计划（" + lines.length + " 行）") : null);
		}
		/** First-load failure: the host never answered the route, so say so instead of spinning. */
		function OrchestrationUnavailable(props = {}) {
			return h$1("div", { style: {
				color: MUTED,
				fontSize: "12px",
				padding: "16px 12px",
				lineHeight: 1.6
			} }, "读取编排状态失败：当前运行中的 DSH 宿主没有提供 /plugins/agy-link/orchestration 路由。", h$1("br"), "这通常是插件已更新但 DSH 宿主进程仍是旧版本（前端新、宿主旧）。请重启 DSH 或重新加载插件后再打开此页。", props.onRetry === void 0 ? null : h$1("div", { style: { marginTop: "10px" } }, h$1("button", {
				type: "button",
				className: "agy-btn",
				style: {
					fontSize: "11px",
					padding: "2px 10px",
					cursor: "pointer"
				},
				onClick: props.onRetry
			}, "重试")));
		}
		/** The panel body: one session's orchestration, live while a turn streams. */
		function OrchestrationPanel(props) {
			const { snapshot, loaded, unavailable, refresh } = useOrchestration(typeof props.sessionId === "string" ? props.sessionId : "");
			const [now, setNow] = useState$1(Date.now());
			const live = snapshot?.live === true;
			useEffect$1(() => {
				if (!live) return;
				const id = setInterval(() => setNow(Date.now()), 1e3);
				return () => clearInterval(id);
			}, [live]);
			const snap = snapshot;
			const steps = snap?.steps ?? [];
			const running = steps.filter((s) => s.state === "ACTIVE");
			const subagentsRunning = (snap?.subagents ?? []).filter((s) => s.running).length;
			const header = h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				flexWrap: "wrap",
				gap: "6px 8px",
				padding: "10px 12px",
				borderBottom: "1px solid var(--agy-border-card)"
			} }, h$1("span", {
				style: {
					color: live ? EXECUTOR$1 : MUTED,
					fontSize: "12px"
				},
				title: live ? "turn streaming" : "idle"
			}, live ? "●" : "○"), h$1("span", { style: {
				color: TEXT,
				fontSize: "13px",
				fontWeight: 600
			} }, "编排"), snap?.mode !== void 0 ? chip(snap.mode, PLANNER$1) : null, snap?.title !== void 0 ? h$1("span", { style: {
				color: MUTED,
				fontSize: "11px",
				overflow: "hidden",
				textOverflow: "ellipsis",
				whiteSpace: "nowrap"
			} }, snap.title) : null, h$1("span", { style: {
				marginLeft: "auto",
				color: MUTED,
				fontSize: "11px",
				display: "flex",
				gap: "8px"
			} }, running.length > 0 ? h$1("span", { style: { color: PLANNER$1 } }, running.length + " 运行中") : null, subagentsRunning > 0 ? h$1("span", null, subagentsRunning + " 子代理") : null));
			if (!loaded) {
				if (unavailable) return OrchestrationUnavailable({ onRetry: refresh });
				return h$1("div", { style: {
					color: MUTED,
					fontSize: "12px",
					padding: "16px 12px"
				} }, "正在读取编排状态…");
			}
			if (snap === null) return h$1("div", { style: {
				color: MUTED,
				fontSize: "12px",
				padding: "16px 12px",
				lineHeight: 1.6
			} }, "本轮还没有编排数据。", h$1("br"), "用 Antigravity 的 Orchestrator 模型发起一轮对话后，这里会显示规划者/执行者席位、计划、检查清单与步骤流。");
			const hasSeats = snap.seats.length > 0;
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				height: "100%",
				overflowY: "auto",
				fontFamily: "var(--agy-font-family, inherit)"
			} }, header, hasSeats ? section("席位", h$1("span", { style: { fontSize: "10px" } }, snap.seats.length + " 个"), snap.seats.map(seatRow)) : section("席位", void 0, [h$1("div", { style: {
				color: MUTED,
				fontSize: "12px",
				lineHeight: 1.6
			} }, "当前是单模型会话（未启用 Orchestrator），因此没有席位切换。")]), snap.plan !== void 0 ? section("计划", void 0, [h$1(PlanText, { plan: snap.plan.text })]) : null, snap.todos.length > 0 ? section("待办", h$1("span", { style: { fontSize: "10px" } }, snap.todos.filter((x) => x.state === "done").length + "/" + snap.todos.length), snap.todos.map(todoRow)) : null, snap.subagents.length > 0 ? section("子代理", h$1("span", { style: { fontSize: "10px" } }, String(snap.subagents.length)), snap.subagents.map((s) => subagentRow(s, now))) : null, snap.background.length > 0 ? section("后台任务", h$1("span", { style: { fontSize: "10px" } }, String(snap.background.length)), snap.background.map((b) => backgroundRow(b))) : null, steps.length > 0 ? section("步骤流", h$1("span", { style: { fontSize: "10px" } }, String(steps.length)), steps.map((s, i) => stepRow(s, now, i === steps.length - 1))) : null, section("本轮用量", void 0, [contextBar(snap.context, snap.seats)]));
		}
		/** The tab's title row (rendered by the Sidebar's tab strip). */
		function OrchestrationTabTitle() {
			return h$1("span", { style: {
				display: "inline-flex",
				alignItems: "center",
				gap: "6px"
			} }, h$1("span", { style: { color: PLANNER$1 } }, "◈"), h$1("span", null, "编排"));
		}
		//#endregion
		//#region src/client/orchestration/tab.ts
		/** The tab type's kind: what `openTab` names. */
		const ORCHESTRATION_TAB_KIND = "agy-orchestration";
		/** The type's own identity; also the key its body/title register under. */
		const ORCHESTRATION_TAB_ID = "agy-link-orchestration";
		/**
		* Register the orchestration page.
		* @param ctx - client root context.
		* @returns true when the host has a right Sidebar and the page was registered.
		*/
		function installOrchestrationTab(ctx) {
			const tabs = serviceOf(ctx, "sidebarRightTabs");
			if (tabs === void 0 || typeof tabs.register !== "function") {
				scheduleRetry(ctx);
				return false;
			}
			const host = ctx;
			host.effect(() => {
				let registered = false;
				let disposeTab = null;
				let disposePane = null;
				let disposeTitle = null;
				const teardown = () => {
					registered = false;
					disposeTab?.();
					disposeTab = null;
					disposePane?.();
					disposePane = null;
					disposeTitle?.();
					disposeTitle = null;
				};
				const sync = (visible) => {
					if (visible && !registered) {
						registered = true;
						disposeTab = tabs.register({
							id: ORCHESTRATION_TAB_ID,
							kind: ORCHESTRATION_TAB_KIND,
							title: () => "编排"
						});
						let innerPaneDispose = null;
						const offPane = host.slots.inject("sidebar.right.pane.tab", () => {
							innerPaneDispose = host.slots.register({
								name: "sidebar.right.pane.tab",
								key: ORCHESTRATION_TAB_ID,
								locale: NS,
								inject: (sessionId) => ({ sessionId })
							}, OrchestrationPanel);
							return () => {
								innerPaneDispose?.();
								innerPaneDispose = null;
							};
						});
						disposePane = typeof offPane === "function" ? offPane : () => {
							innerPaneDispose?.();
							innerPaneDispose = null;
						};
						let innerTitleDispose = null;
						const offTitle = host.slots.inject("sidebar.right.pane.tab.title", () => {
							innerTitleDispose = host.slots.register({
								name: "sidebar.right.pane.tab.title",
								key: ORCHESTRATION_TAB_ID,
								locale: NS
							}, OrchestrationTabTitle);
							return () => {
								innerTitleDispose?.();
								innerTitleDispose = null;
							};
						});
						disposeTitle = typeof offTitle === "function" ? offTitle : () => {
							innerTitleDispose?.();
							innerTitleDispose = null;
						};
					} else if (!visible && registered) teardown();
				};
				sync(isUiVisible(getStatusSnapshot(), "showOrchestration"));
				const unsub = subscribeStatusSnapshot((st) => sync(isUiVisible(st, "showOrchestration")));
				return () => {
					unsub();
					teardown();
				};
			}, "agy-link: orchestration tab type");
			installed = true;
			return true;
		}
		/** Registration outcomes worth retrying, and how long to keep trying. */
		const RETRY_DELAY_MS = 200;
		const MAX_RETRIES = 150;
		let installed = false;
		let retries = 0;
		let retryTimer = null;
		function scheduleRetry(ctx) {
			if (installed || retryTimer !== null || retries >= MAX_RETRIES) return;
			if (typeof setTimeout !== "function") return;
			retryTimer = setTimeout(() => {
				retryTimer = null;
				retries += 1;
				if (!installed) installOrchestrationTab(ctx);
			}, RETRY_DELAY_MS);
		}
		/**
		* Open (or focus) the orchestration page in the Sidebar.
		* @returns false when this host has no Sidebar to open it in.
		*/
		function openOrchestrationTab() {
			if (!canOpenOrchestrationTab()) return false;
			const ctx = servicesContext();
			const sidebar = serviceOf(ctx, "sidebarRight");
			if (sidebar === void 0) return false;
			try {
				sidebar.openTab?.(ORCHESTRATION_TAB_KIND);
				return typeof sidebar.openTab === "function";
			} catch {
				const session = currentSessionId$1(ctx);
				if (session !== "" && typeof sidebar.openTabIn === "function") {
					sidebar.openTabIn(session, ORCHESTRATION_TAB_KIND);
					return true;
				}
				return false;
			}
		}
		/** Whether this host can show the page at all (drives the header button). */
		function canOpenOrchestrationTab(status) {
			if (!isUiVisible(status ?? getStatusSnapshot(), "showOrchestration")) return false;
			return serviceOf(servicesContext(), "sidebarRight") !== void 0;
		}
		//#endregion
		//#region src/client/embed.ts
		const EMBED_CSS = `
.agy-embed-card {
	display: flex;
	flex-direction: column;
	margin: 8px 0;
	border-radius: 10px;
	overflow: hidden;
	border: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.28));
	background: var(--dsw-alias-markdown-code-block, rgba(127, 127, 127, 0.04));
}
.agy-embed-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	padding: 6px 10px;
	font-size: 11.5px;
	background: var(--dsw-alias-markdown-code-block-banner, rgba(127, 127, 127, 0.06));
	border-bottom: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.18));
}
.agy-embed-title {
	font-weight: 600;
	color: var(--dsw-alias-label-primary, #1e293b);
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.agy-embed-actions {
	display: flex;
	align-items: center;
	gap: 6px;
	flex-shrink: 0;
}
.agy-embed-btn {
	font-size: 11px;
	padding: 1px 7px;
	border-radius: 4px;
	border: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.25));
	background: transparent;
	color: var(--dsw-alias-label-secondary, #64748b);
	cursor: pointer;
}
.agy-embed-btn:hover {
	color: var(--dsw-alias-label-primary, #0f172a);
}
.agy-embed-frame {
	width: 100%;
	height: 220px;
	border: none;
	display: block;
	background: transparent;
}
`;
		function injectEmbedStyles() {
			if (typeof document === "undefined") return;
			const id = "dsh-agy-link-embed-css";
			if (document.getElementById(id) !== null) return;
			const st = document.createElement("style");
			st.id = id;
			st.textContent = EMBED_CSS;
			(document.head ?? document.documentElement)?.appendChild(st);
		}
		function readThemePayload() {
			const root = document.documentElement;
			const cs = typeof getComputedStyle === "function" ? getComputedStyle(root) : null;
			const pickVar = (names, fallback) => {
				for (const n of names) {
					const v = cs?.getPropertyValue(n)?.trim();
					if (v) return v;
				}
				return fallback;
			};
			const cls = (root.className || "").toLowerCase();
			const dt = (root.getAttribute("data-theme") || "").toLowerCase();
			const dark = cls.includes("dark") || dt === "dark" || !cls.includes("light") && dt !== "light" && typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)")?.matches === true;
			const bg = pickVar(["--dsw-alias-bg-base", "--background"], dark ? "#0f172a" : "#ffffff");
			const card = pickVar(["--dsw-alias-markdown-code-block", "--card"], dark ? "#1e293b" : "#f8fafc");
			const border = pickVar(["--dsw-alias-border-l2", "--border"], dark ? "#334155" : "#e2e8f0");
			const fg = pickVar(["--dsw-alias-label-primary", "--foreground"], dark ? "#f1f5f9" : "#0f172a");
			const muted = pickVar(["--dsw-alias-label-tertiary", "--muted-foreground"], dark ? "#94a3b8" : "#64748b");
			const primary = pickVar(["--dsw-alias-state-business-primary", "--primary"], "#2563eb");
			return {
				type: "agy-embed-theme",
				dark,
				vars: {
					"--background": bg,
					"--content": bg,
					"--card": card,
					"--sidebar": card,
					"--card-border": border,
					"--border": border,
					"--foreground": fg,
					"--muted-foreground": muted,
					"--placeholder": muted,
					"--code-foreground": fg,
					"--primary": primary,
					"--primary-foreground": "#ffffff",
					"--secondary": card,
					"--secondary-foreground": fg,
					"--accent": primary,
					"--link": primary,
					"--success": "#10b981",
					"--warning": "#f59e0b",
					"--error": "#ef4444",
					"--chart-1": "#3b82f6",
					"--chart-2": "#10b981",
					"--chart-3": "#f59e0b",
					"--chart-4": "#8b5cf6",
					"--chart-5": "#ec4899",
					"--chart-6": "#06b6d4"
				}
			};
		}
		let seq = 0;
		/** Ignore transient scroll/modal classes so scrolling never triggers getComputedStyle. */
		function themeAttrSignature(root) {
			return `${(typeof root.className === "string" ? root.className : "").split(/\s+/).filter((t) => t !== "" && t !== "agy-scrolling" && t !== "agy-modal-open").sort().join(" ")}\u0000${root.getAttribute?.("data-theme") ?? ""}\u0000${root.getAttribute?.("style") ?? ""}`;
		}
		function installAgentEmbedRenderer() {
			if (typeof window === "undefined" || typeof document === "undefined" || typeof window.addEventListener !== "function") return () => {};
			injectEmbedStyles();
			const frameMap = /* @__PURE__ */ new Map();
			let scanTimer = null;
			let themePostHandle = null;
			let lastThemeSig = document.documentElement ? themeAttrSignature(document.documentElement) : "";
			const pruneDisconnected = () => {
				for (const [id, frame] of frameMap) if (!frame.isConnected) frameMap.delete(id);
			};
			const cancelThemePost = () => {
				if (themePostHandle === null) return;
				if (themePostHandle.kind === "raf" && typeof cancelAnimationFrame === "function") cancelAnimationFrame(themePostHandle.id);
				else clearTimeout(themePostHandle.id);
				themePostHandle = null;
			};
			const postThemeToAll = () => {
				pruneDisconnected();
				if (frameMap.size === 0) return;
				const payload = readThemePayload();
				for (const frame of frameMap.values()) try {
					frame.contentWindow?.postMessage(payload, "*");
				} catch {}
			};
			const onThemeMutation = () => {
				pruneDisconnected();
				if (!document.documentElement) return;
				const nextSig = themeAttrSignature(document.documentElement);
				if (nextSig === lastThemeSig) return;
				lastThemeSig = nextSig;
				if (frameMap.size === 0) return;
				cancelThemePost();
				if (typeof requestAnimationFrame === "function") themePostHandle = {
					kind: "raf",
					id: requestAnimationFrame(() => {
						themePostHandle = null;
						postThemeToAll();
					})
				};
				else themePostHandle = {
					kind: "timer",
					id: setTimeout(() => {
						themePostHandle = null;
						postThemeToAll();
					}, 0)
				};
			};
			const scan = () => {
				if (isInteractionLocked()) return;
				pruneDisconnected();
				const links = document.querySelectorAll("a[href*=\"/plugins/agy-link/embed\"]:not([data-agy-embed-scanned])");
				const origin = getOrigin();
				for (let i = 0; i < links.length; i++) {
					const link = links[i];
					if (!link) continue;
					link.dataset.agyEmbedScanned = "true";
					const href = link.getAttribute("href") || link.href || "";
					let rawPath = "";
					try {
						rawPath = new URL(href, "http://localhost").searchParams.get("path") ?? "";
					} catch {
						continue;
					}
					if (!rawPath) continue;
					const embedId = `agy-embed-${++seq}`;
					const iframeSrc = `${origin}/plugins/agy-link/embed?path=${encodeURIComponent(rawPath)}&id=${encodeURIComponent(embedId)}`;
					const titleText = (link.textContent || "Widget").replace(/^Widget:\s*/i, "").trim() || "Widget";
					const card = document.createElement("div");
					card.className = "agy-embed-card";
					const header = document.createElement("div");
					header.className = "agy-embed-header";
					const title = document.createElement("span");
					title.className = "agy-embed-title";
					title.textContent = titleText;
					title.title = rawPath;
					const actions = document.createElement("div");
					actions.className = "agy-embed-actions";
					const iframe = document.createElement("iframe");
					iframe.className = "agy-embed-frame";
					iframe.setAttribute("sandbox", "allow-scripts");
					iframe.loading = "lazy";
					iframe.src = iframeSrc;
					frameMap.set(embedId, iframe);
					iframe.addEventListener("load", () => {
						try {
							iframe.contentWindow?.postMessage(readThemePayload(), "*");
						} catch {}
					});
					const toggleBtn = document.createElement("button");
					toggleBtn.type = "button";
					toggleBtn.className = "agy-embed-btn";
					toggleBtn.textContent = translateOr("embed.collapse", "Collapse");
					toggleBtn.onclick = () => {
						const collapsed = iframe.style.display === "none";
						iframe.style.display = collapsed ? "block" : "none";
						toggleBtn.textContent = collapsed ? translateOr("embed.collapse", "Collapse") : translateOr("embed.expand", "Expand");
					};
					const openBtn = document.createElement("button");
					openBtn.type = "button";
					openBtn.className = "agy-embed-btn";
					openBtn.textContent = translateOr("embed.source", "Source");
					openBtn.onclick = () => {
						if (openInRightSidebar(rawPath)) {
							showToast(translateOr("file.openedInSidebar", "Opened in the sidebar: {name}", { name: titleText }));
							return;
						}
						openInSystem(rawPath, false).then((r) => {
							if (!r.ok) showToast(translateOr("file.openFailed", "Could not open: {error}", { error: r.error || translateOr("file.notFound", "file not found") }));
						});
					};
					actions.appendChild(toggleBtn);
					actions.appendChild(openBtn);
					header.appendChild(title);
					header.appendChild(actions);
					card.appendChild(header);
					card.appendChild(iframe);
					link.style.display = "none";
					link.insertAdjacentElement("afterend", card);
				}
			};
			const onMessage = (ev) => {
				const data = ev.data;
				if (!data || data.type !== "agy-embed-resize" || typeof data.id !== "string") return;
				const frame = frameMap.get(data.id);
				if (!frame || !frame.isConnected) {
					frameMap.delete(data.id);
					return;
				}
				if (ev.source !== frame.contentWindow) return;
				const h = Number(data.height);
				if (Number.isFinite(h) && h > 0) frame.style.height = `${Math.max(80, Math.min(800, Math.ceil(h)))}px`;
			};
			const scheduleScan = (delayMs = 100) => {
				if (isInteractionLocked() || scanTimer !== null) return;
				scanTimer = setTimeout(() => {
					scanTimer = null;
					scan();
				}, delayMs);
			};
			const themeObserver = typeof MutationObserver === "function" ? new MutationObserver(() => onThemeMutation()) : null;
			const unbindBody = observeBodyMutations(() => scheduleScan(100), () => scan(), { deferWhileLoading: false });
			const unbindSettle = onScrollSettle(() => scheduleScan(130));
			window.addEventListener("message", onMessage);
			if (document.documentElement) themeObserver?.observe(document.documentElement, {
				attributes: true,
				attributeFilter: [
					"class",
					"data-theme",
					"style"
				]
			});
			return () => {
				window.removeEventListener?.("message", onMessage);
				unbindBody();
				themeObserver?.disconnect();
				unbindSettle();
				cancelThemePost();
				if (scanTimer !== null) clearTimeout(scanTimer);
				frameMap.clear();
			};
		}
		const { createElement: h, useState, useEffect } = require("react");
		const win = globalThis;
		const base = win.location?.origin ?? "";
		const STYLE_ID = "dsh-agy-link-tsl-css-v2";
		const TRANSLATION_KIND = "agy-translation";
		function service(ctx, name) {
			try {
				const fromGet = ctx.get?.(name);
				if (fromGet !== void 0 && fromGet !== null) return fromGet;
			} catch {}
			try {
				const direct = ctx[name];
				return direct === void 0 || direct === null ? void 0 : direct;
			} catch {
				return;
			}
		}
		/**
		* Register conversation Definitions once `uiConversation` exists, and again
		* whenever it is provided anew.
		*
		* The client boot entry only waits for `slots` and `locale`, so this plugin can
		* apply before dsh-client-ui-conversation has provided the service. A one-shot
		* lookup then registers nothing for the whole page lifetime: the persisted
		* records stay in the session but no card is ever projected. `ctx.inject` is
		* the host's own pattern for this; a composition without it (tests, older
		* hosts) keeps the immediate lookup.
		*/
		function registerConversationDefinitions(ctx, label, definitions) {
			const registerAll = (scope) => {
				const events = service(scope, "uiConversation")?.events;
				if (typeof events?.register !== "function") return () => {};
				const disposers = [];
				for (const definition of definitions()) try {
					const dispose = events.register(definition);
					if (typeof dispose === "function") disposers.push(dispose);
				} catch (e) {
					console.warn(`[dsh-agy-link] ${label} definition registration failed:`, e);
				}
				return () => {
					for (const dispose of disposers) try {
						dispose();
					} catch {}
				};
			};
			const inject = ctx["inject"];
			if (typeof inject !== "function") return registerAll(ctx);
			const fiber = inject.call(ctx, ["uiConversation"], (scope) => {
				if (typeof scope.effect !== "function") return registerAll(scope);
				scope.effect(() => registerAll(scope), `agy-link: ${label} definitions`);
			});
			return () => {
				try {
					fiber?.dispose?.();
				} catch {}
			};
		}
		/** The session the visible conversation belongs to. */
		function currentSessionId(ctx) {
			const value = service(ctx, "uiSession")?.current?.value;
			if (value !== void 0 && value !== null) for (const key of [
				"key",
				"sessionId",
				"id"
			]) {
				const id = value[key];
				if (typeof id === "string" && id !== "") return id;
			}
			const byId = service(ctx, "sessions")?.list?.getSnapshot?.()?.byId;
			if (byId !== void 0 && byId !== null) {
				const ids = Object.keys(byId);
				if (ids.length === 1 && ids[0] !== void 0) return ids[0];
			}
			return "";
		}
		//#endregion
		//#region src/client/brand-icons.ts
		const BRAND_PATHS = {
			gemini: "M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81",
			claude: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z",
			openai: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
			chrome: "M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.73c-.911-3.794-4.321-6.545-8.384-6.545zM1.986 6.368A11.95 11.95 0 0 0 0 12c0 6.096 4.542 11.134 10.428 11.89l3.953-6.848a5.454 5.454 0 0 1-5.836-2.585L1.986 6.368zm14.569 5.632a5.454 5.454 0 0 1-1.127 3.327l-5.365 9.293C10.784 24.873 11.385 25 12 25c6.627 0 12-5.373 12-12 0-.341-.014-.679-.042-1.013H12v.013h4.555z",
			edge: "M23.95 13.91c-.13-1.68-.78-3.23-1.83-4.47-.98-1.16-2.29-1.99-3.76-2.4-.64-.18-1.3-.28-1.97-.29-2.09-.03-4.08.74-5.63 2.16-1.57 1.44-2.48 3.44-2.55 5.56.08 1.47.66 2.87 1.66 3.96.99 1.09 2.37 1.76 3.86 1.88 1.34.1 2.69-.26 3.82-1.02.44-.3.84-.66 1.18-1.07l2.87 2.87c-1.35 1.44-3.04 2.51-4.92 3.12-1.89.6-3.9.7-5.84.28-2.67-.58-5.06-2.06-6.75-4.17-1.68-2.12-2.59-4.78-2.57-7.51.02-2.85 1.04-5.6 2.89-7.77C6.88 4.31 9.53 2.85 12.44 2.38c2.19-.35 4.43-.2 6.55.45 2.13.65 4.04 1.83 5.58 3.44l-2.9 2.9c-1.12-1.19-2.52-2.06-4.07-2.54-1.55-.47-3.19-.57-4.78-.3-2.14.36-4.08 1.45-5.46 3.06-1.38 1.62-2.13 3.69-2.13 5.84 0 2.05.69 4.04 1.98 5.62 1.28 1.58 3.1 2.64 5.12 3.01 1.47.27 2.99.17 4.42-.31 1.43-.48 2.7-1.33 3.69-2.46l-4.13-4.13c-.37.28-.8.48-1.26.58-.46.1-.94.09-1.4-.02-.57-.14-1.08-.47-1.46-.93-.38-.46-.59-1.04-.59-1.64.03-.84.4-1.63 1.03-2.2.63-.57 1.45-.88 2.3-.87.87.01 1.7.35 2.32.95.62.61.98 1.43 1 2.3h4.67z"
		};
		const BRAND_COLORS = {
			gemini: "#8E75B2",
			claude: "#D97757",
			openai: "#10a37f",
			chrome: "#4285F4",
			edge: "#0078D7"
		};
		const UI_PATHS = {
			trash: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6",
			plus: "M12 5v14M5 12h14",
			refresh: "M21.5 2v6h-6M2.5 22v-6h6M2.5 11.5a10 10 0 0 1 17.5-4.5l1.5 2M21.5 12.5a10 10 0 0 1-17.5 4.5l-1.5-2",
			star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
			mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
			globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
			zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
			chevronDown: "M6 9l6 6 6-6",
			chevronUp: "M18 15l-6-6-6 6",
			check: "M20 6L9 17l-5-5",
			x: "M18 6L6 18M6 6l12 12",
			externalLink: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3",
			alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
			move: "M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01",
			arrowUp: "M12 19V5M5 12l7-7 7 7",
			arrowDown: "M12 5v14M19 12l-7 7-7-7",
			power: "M18.36 6.64a9 9 0 1 1-12.73 0M12 2v10",
			flame: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"
		};
		//#endregion
		//#region src/client/translate-card.ts
		const CSS = `
/* Card surface. It has to read as a HOST component, not a plugin banner: the
   recipe is DSH's own tool card (the console's agy-tv-card) — a hairline l1
   stroke, the markdown code-block fill, a 12px radius and a banner header.
   Nothing here is brand-themed. The only Gemini signal is one monochrome spark
   plus the "Gemini 译文" label; every colour is a DSH token, so light and dark
   come from the host theme instead of from this sheet. */
.agy-tsl-card {
  --agy-tsl-hairline: var(--dsw-alias-border-l1, rgba(127,127,127,.2));
  --agy-tsl-surface: var(--dsw-alias-markdown-code-block, rgba(127,127,127,.06));
  --agy-tsl-banner: var(--dsw-alias-markdown-code-block-banner, rgba(127,127,127,.04));
  margin: 12px 0 4px 0;
  border: 0.5px solid var(--agy-tsl-hairline);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--agy-tsl-surface);
  overflow: hidden;
}
/* Explicit dark-theme fallbacks: DSH already flips every token, these only keep
   the card legible if a token is ever renamed or missing. */
body[data-ds-dark-theme] .agy-tsl-card,
body.dark .agy-tsl-card,
[data-theme="dark"] .agy-tsl-card {
  --agy-tsl-hairline: var(--dsw-alias-border-l1, rgba(255,255,255,.10));
  --agy-tsl-surface: var(--dsw-alias-markdown-code-block, rgba(255,255,255,.04));
  --agy-tsl-banner: var(--dsw-alias-markdown-code-block-banner, rgba(255,255,255,.03));
}
.agy-tsl-head {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  min-height: 32px; padding: 4px 8px 4px 12px;
  background: var(--agy-tsl-banner);
  border-bottom: 0.5px solid var(--agy-tsl-hairline);
  font-size: 12px; line-height: 20px;
  color: var(--dsw-alias-label-tertiary, #8a8f98);
}
.agy-tsl-badge { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
/* Monochrome spark: identity by shape, accent by token — no gradient <defs>. */
.agy-tsl-mark { display: block; width: 14px; height: 14px; flex: 0 0 auto; color: inherit; }
.agy-tsl-badge > .agy-tsl-mark { color: var(--dsw-alias-state-business-primary, #4176e6); }
.agy-tsl-label {
  font-size: 12px; font-weight: 500; white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #4a4c55);
}
.agy-tsl-meta {
  flex: 1 1 auto; min-width: 0; font-size: 11.5px; font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-caption, #8a8f98);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
/* Actions wrap as ONE unit, so a narrow panel truncates the meta instead of
   splitting "copy" from "collapse" across two lines. */
.agy-tsl-actions {
  display: inline-flex; align-items: center; gap: 2px;
  flex: 0 0 auto; margin-left: auto;
}
/* Flat text buttons, same treatment as the console/tool-card copy button. */
.agy-tsl-btn {
  display: inline-flex; align-items: center; gap: 4px;
  margin: 0; padding: 2px 6px; border: 0; border-radius: var(--dsw-radius-xs, 4px);
  background: transparent; color: var(--dsw-alias-label-tertiary, #8a8f98);
  font: inherit; font-size: 11.5px; line-height: 16px; cursor: pointer;
  transition: background-color .1s ease, color .1s ease;
}
.agy-tsl-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.12));
  color: var(--dsw-alias-label-primary, #1a1c21);
}
.agy-tsl-btn[data-active="true"] { color: var(--dsw-alias-label-primary, #1a1c21); }
.agy-tsl-body {
  padding: 10px 14px 12px 14px;
  font-size: var(--dsw-font-markdown-base-font-size, 14px);
  line-height: var(--dsw-font-markdown-base-line-height, 24px);
  color: var(--dsw-alias-label-primary, #1a1c21);
  overflow-wrap: break-word;
}
.agy-tsl-body p { margin: 0 0 8px 0; }
.agy-tsl-body p:last-child { margin-bottom: 0; }
.agy-tsl-body ul, .agy-tsl-body ol { margin: 0 0 8px 0; padding-left: 22px; }
.agy-tsl-body li { margin: 2px 0; }
.agy-tsl-body h4, .agy-tsl-body h5 { margin: 12px 0 6px 0; font-size: 14px; line-height: 22px; }
.agy-tsl-body code {
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  font-size: .9em; padding: 1px 4px; border-radius: var(--dsw-radius-xs, 4px);
  background: var(--dsw-alias-markdown-inline-code, rgba(127,127,127,.16));
}
.agy-tsl-body pre {
  margin: 0 0 8px 0; padding: 10px 12px; overflow-x: auto;
  border: 0.5px solid var(--agy-tsl-hairline);
  border-radius: var(--dsw-radius-sm, 8px);
  background: var(--agy-tsl-banner);
}
.agy-tsl-body pre code { background: transparent; padding: 0; font-size: 12.5px; }
.agy-tsl-original {
  margin: 0; padding: 10px 14px;
  border-top: 0.5px dashed var(--dsw-alias-border-l2, rgba(127,127,127,.28));
  font-size: 12.5px; line-height: 1.6;
  color: var(--dsw-alias-label-secondary, #4a4c55);
  white-space: pre-wrap; max-height: 260px; overflow: auto;
}
/* Replace mode (translateDisplay = replace): the translation takes the reply's
   place. DSH seats the card right after the reply it translates (anchorSeq +
   0.1), so the reply seat is the card seat's previous sibling and :has() hides
   it declaratively — nothing in the DOM or the session is rewritten, and the
   rule survives every re-render. If DSH ever seats something in between, the
   rule simply stops matching and both texts show. */
[data-chat-flow-kind="assistant-step"]:has(+ [data-chat-flow-kind="agy-translation"] .agy-tsl-card[data-display="replace"][data-show-original="false"]) {
  display: none !important;
}
.agy-tsl-card[data-display="replace"] {
  margin: 0; border: 0; border-radius: 0; background: transparent; overflow: visible;
}
.agy-tsl-card[data-display="replace"] .agy-tsl-body { padding: 0; }
.agy-tsl-replace-bar {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 6px;
  font-size: 12px; line-height: 20px; color: var(--dsw-alias-label-tertiary, #8a8f98);
}
.agy-tsl-replace-bar .agy-tsl-actions { margin-left: 0; }
/* Icon-only action that sits in the same strip as copy / thumbs / link, with
   the same neutral tint so it reads as part of that group. */
.agy-tsl-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; padding: 0; border: 0; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-tertiary, #8a8f98);
  cursor: pointer; transition: background .15s ease, color .15s ease;
}
.agy-tsl-icon:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.14));
  color: var(--dsw-alias-label-primary, #1a1c21);
}
.agy-tsl-icon:disabled { cursor: default; }
.agy-tsl-icon[data-state="working"] { color: var(--dsw-alias-state-business-primary, #2563eb); cursor: wait; }
.agy-tsl-icon[data-state="done"] { color: var(--dsw-alias-state-success-primary, #22c55e); }
.agy-tsl-icon[data-state="error"] { color: var(--dsw-alias-state-error-primary, #ef4444); }
.agy-tsl-icon svg { width: 15px; height: 15px; display: block; }
@keyframes agy-tsl-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
/* Own tooltip: the native title bubble never showed inside the desktop shell,
   and DSH's Tooltip primitive is not exposed to plugin bundles. It mirrors that
   primitive: same tokens (--dsw-alias-tooltip-bg / --dsw-static-neutral-bluish-00
   / 13px-20px / 3px 7px / --dsw-radius-sm), no caret, BELOW the anchor, and — like
   the primitive's portal — a body-level fixed node, so the transcript
   scroller can neither clip it nor let the composer cover it. */
.agy-tsl-wrap { position: relative; display: inline-flex; align-items: center; }
.agy-tsl-tip {
  position: fixed; z-index: 1100;
  padding: 3px 7px; border-radius: var(--dsw-radius-sm, 8px);
  background: var(--dsw-alias-tooltip-bg, #1f2229);
  color: var(--dsw-static-neutral-bluish-00, #fff);
  font-size: 13px; line-height: 20px; font-weight: 400; letter-spacing: normal;
  white-space: pre-line; overflow-wrap: break-word; text-align: center;
  box-sizing: border-box; width: max-content;
  max-width: min(50vw, calc(100vw - 24px));
  pointer-events: none;
  animation: agy-tsl-tip-in .15s var(--ds-ease-in-out, ease-in-out);
}
@keyframes agy-tsl-tip-in { 0% { opacity: 0; } 100% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .agy-tsl-tip { animation: none; }
}
`;
		function injectStyles$2() {
			if (typeof document === "undefined") return;
			const doc = win.document;
			if (doc === null || doc === void 0) return;
			const existing = doc.getElementById(STYLE_ID);
			if (existing !== null && existing !== void 0) {
				if (existing.textContent !== CSS) existing.textContent = CSS;
				return;
			}
			const st = doc.createElement("style");
			st.id = STYLE_ID;
			st.textContent = CSS;
			const host = doc.head ?? doc.documentElement;
			if (host) host.appendChild(st);
		}
		function inline(text) {
			const out = [];
			const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
			let last = 0;
			let m;
			let i = 0;
			while ((m = re.exec(text)) !== null) {
				if (m.index > last) out.push(text.slice(last, m.index));
				const token = m[1] ?? "";
				if (token.startsWith("**")) out.push(h("strong", { key: "b" + i }, token.slice(2, -2)));
				else out.push(h("code", { key: "c" + i }, token.slice(1, -1)));
				last = m.index + token.length;
				i++;
			}
			if (last < text.length) out.push(text.slice(last));
			return out;
		}
		function renderMarkdown(text) {
			const lines = text.replace(/\r\n?/g, "\n").split("\n");
			const blocks = [];
			let i = 0;
			let key = 0;
			while (i < lines.length) {
				const line = lines[i] ?? "";
				if (line.trim() === "") {
					i++;
					continue;
				}
				if (/^```/.test(line.trim())) {
					const lang = line.trim().slice(3).trim();
					const body = [];
					i++;
					while (i < lines.length && !/^```/.test((lines[i] ?? "").trim())) {
						body.push(lines[i] ?? "");
						i++;
					}
					i++;
					blocks.push(h("pre", { key: "p" + key++ }, h("code", lang === "" ? null : { "data-lang": lang }, body.join("\n"))));
					continue;
				}
				if (/^#{1,4}\s+/.test(line)) {
					const label = line.replace(/^#{1,4}\s+/, "");
					blocks.push(h("h4", { key: "h" + key++ }, inline(label)));
					i++;
					continue;
				}
				if (/^\s*[-*]\s+/.test(line)) {
					const items = [];
					while (i < lines.length && /^\s*[-*]\s+/.test(lines[i] ?? "")) {
						items.push(h("li", { key: "l" + key++ }, inline((lines[i] ?? "").replace(/^\s*[-*]\s+/, ""))));
						i++;
					}
					blocks.push(h("ul", { key: "u" + key++ }, items));
					continue;
				}
				if (/^\s*\d+[.)]\s+/.test(line)) {
					const items = [];
					while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i] ?? "")) {
						items.push(h("li", { key: "n" + key++ }, inline((lines[i] ?? "").replace(/^\s*\d+[.)]\s+/, ""))));
						i++;
					}
					blocks.push(h("ol", { key: "o" + key++ }, items));
					continue;
				}
				const para = [];
				while (i < lines.length) {
					const cur = lines[i] ?? "";
					if (cur.trim() === "" || /^```/.test(cur.trim()) || /^#{1,4}\s+/.test(cur) || /^\s*[-*]\s+/.test(cur) || /^\s*\d+[.)]\s+/.test(cur)) break;
					para.push(cur);
					i++;
				}
				blocks.push(h("p", { key: "t" + key++ }, inline(para.join("\n"))));
			}
			return h("div", null, blocks);
		}
		/**
		* The Gemini four-point spark. Drawn monochrome (`currentColor`) on purpose:
		* the card belongs to DSH's design system, so the brand shows up as one tinted
		* glyph in the header instead of a gradient-filled widget. Without <defs> there
		* is no per-render gradient id either, so several cards can coexist untouched.
		*/
		function geminiMark() {
			return h("svg", {
				viewBox: "0 0 24 24",
				className: "agy-tsl-mark",
				"aria-hidden": "true",
				focusable: "false"
			}, h("path", {
				d: BRAND_PATHS.gemini,
				fill: "currentColor"
			}));
		}
		/**
		* One native-looking card: banner header (spark + "Gemini 译文", model/effort as
		* caption meta, and the three flat actions) over DSH-markdown body text. Every
		* colour is a DSH token — the host theme decides light or dark.
		*/
		const TranslationCard = (props) => {
			const data = (props?.node ?? {}).data ?? {};
			const t = (key, fallback) => {
				const fn = props?.t;
				if (typeof fn !== "function") return fallback ?? key;
				try {
					const value = fn(key);
					return value === key && fallback !== void 0 ? fallback : value;
				} catch {
					return fallback ?? key;
				}
			};
			const [open, setOpen] = useState(true);
			const [showOriginal, setShowOriginal] = useState(false);
			const [copied, setCopied] = useState(false);
			const replace = useStatusSelector((s) => s?.translateDisplay === "replace");
			const text = typeof data.text === "string" ? data.text : "";
			const original = typeof data.original === "string" ? data.original : "";
			if (text.trim() === "") return null;
			const meta = [];
			if (typeof data.model === "string" && data.model !== "") meta.push(data.model);
			if (typeof data.effort === "string" && data.effort !== "") meta.push(data.effort);
			if (typeof data.accountId === "string" && data.accountId !== "") meta.push(data.accountId);
			const copy = () => {
				win.navigator?.clipboard?.writeText(text).then(() => {
					setCopied(true);
					setTimeout(() => setCopied(false), 1500);
				}).catch(() => void 0);
			};
			const action = (key, label, onClick, active) => h("button", {
				key,
				type: "button",
				className: "agy-tsl-btn",
				...active === void 0 ? null : { "data-active": active ? "true" : "false" },
				onClick
			}, label);
			const badge = t("tsl.badge", "Gemini translation");
			if (replace) return h("div", {
				className: "agy-tsl-card",
				"data-agy-translation": "gemini",
				"data-display": "replace",
				"data-show-original": showOriginal ? "true" : "false",
				"aria-label": badge
			}, showOriginal ? null : h("div", { className: "agy-tsl-body" }, renderMarkdown(text)), h("div", { className: "agy-tsl-replace-bar" }, h("span", { className: "agy-tsl-badge" }, geminiMark(), h("span", { className: "agy-tsl-label" }, badge)), h("span", { className: "agy-tsl-actions" }, action("original", showOriginal ? t("tsl.showTranslation", "Show translation") : t("tsl.showOriginal", "Show original"), () => setShowOriginal(!showOriginal), showOriginal), showOriginal ? null : action("copy", copied ? t("tsl.copied", "Copied") : t("tsl.copy", "Copy"), copy))));
			return h("div", {
				className: "agy-tsl-card",
				"data-agy-translation": "gemini",
				"aria-label": badge
			}, h("div", { className: "agy-tsl-head" }, h("span", { className: "agy-tsl-badge" }, geminiMark(), h("span", { className: "agy-tsl-label" }, badge)), meta.length === 0 ? null : h("span", {
				className: "agy-tsl-meta",
				title: meta.join(" · ")
			}, meta.join(" · ")), h("span", { className: "agy-tsl-actions" }, original === "" ? null : action("original", showOriginal ? t("tsl.hideOriginal", "Hide original") : t("tsl.showOriginal", "Show original"), () => setShowOriginal(!showOriginal), showOriginal), action("copy", copied ? t("tsl.copied", "Copied") : t("tsl.copy", "Copy"), copy), action("collapse", open ? t("tsl.collapse", "Collapse") : t("tsl.expand", "Expand"), () => setOpen(!open)))), open ? h("div", { className: "agy-tsl-body" }, renderMarkdown(text)) : null, showOriginal && original !== "" ? h("pre", { className: "agy-tsl-original" }, original) : null);
		};
		//#endregion
		//#region src/client/translate-state.ts
		const TRANSLATE_REQUEST_TIMEOUT_MS = 18e4;
		/** Re-probe interval while the host reports a reply busy (auto-translate in flight). */
		const BUSY_POLL_MS = 3e3;
		async function postTranslate(body) {
			try {
				const signal = timedSignal(TRANSLATE_REQUEST_TIMEOUT_MS);
				const res = await win.fetch?.(base + "/plugins/agy-link/translate", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(body),
					...signal !== void 0 ? { signal } : {}
				});
				if (!res) return null;
				return await res.json();
			} catch {
				return null;
			}
		}
		/** Ask the host whether this reply already owns a durable translation. */
		async function getMessageState(sessionId, messageId) {
			try {
				const url = base + "/plugins/agy-link/translate/state?session=" + encodeURIComponent(sessionId) + "&message=" + encodeURIComponent(messageId);
				const signal = timedSignal(STATUS_TIMEOUT_MS);
				const res = await win.fetch?.(url, signal !== void 0 ? { signal } : void 0);
				if (!res) return null;
				return await res.json();
			} catch {
				return null;
			}
		}
		function geminiGlyph() {
			return geminiMark();
		}
		function spinnerGlyph() {
			return h("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				className: "agy-tsl-spinner",
				"aria-hidden": "true",
				style: {
					width: "15px",
					height: "15px",
					display: "block",
					animation: "agy-tsl-spin 0.85s linear infinite",
					transformOrigin: "center center"
				}
			}, h("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				stroke: "currentColor",
				strokeWidth: "2.5",
				strokeDasharray: "38 18",
				strokeLinecap: "round",
				opacity: "0.85"
			}));
		}
		function checkGlyph() {
			return h("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.5",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				style: {
					width: "15px",
					height: "15px",
					display: "block"
				}
			}, h("polyline", { points: "20 6 9 17 4 12" }));
		}
		function errorGlyph() {
			return h("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				style: {
					width: "15px",
					height: "15px",
					display: "block"
				}
			}, h("circle", {
				cx: "12",
				cy: "12",
				r: "10"
			}), h("line", {
				x1: "12",
				y1: "8",
				x2: "12",
				y2: "12"
			}), h("line", {
				x1: "12",
				y1: "16",
				x2: "12.01",
				y2: "16"
			}));
		}
		/**
		* The hint lives in one body-level node, like DSH's own tooltip portal.
		*
		* Two reasons it is not a pseudo-element on the row any more:
		*   1. the transcript scroller clips its children, so a bubble anchored below the
		*      LAST reply (the row right above the composer) was cut off, and anchoring
		*      it above instead broke alignment with every other tooltip in the strip;
		*   2. `position: fixed` on the row cannot escape a transformed ancestor, so the
		*      node is appended to <body> where nothing can clip it.
		* Inline styles keep it hidden and positioned even if our stylesheet is missing,
		* so a stale sheet can never leak the label into the action row.
		*/
		const TIP_ID = "dsh-agy-link-tsl-tip";
		const TIP_GAP_PX = 6;
		const TIP_MARGIN_PX = 8;
		const TIP_MAX_WIDTH_VW = .5;
		/** Viewport size, guarded for a headless/test document. */
		function viewport() {
			const w = win;
			return {
				width: typeof w.innerWidth === "number" ? w.innerWidth : 0,
				height: typeof w.innerHeight === "number" ? w.innerHeight : 0
			};
		}
		/** Hidden by default through INLINE styles — not through the stylesheet. */
		function tipNode() {
			if (typeof document === "undefined") return null;
			const doc = win.document;
			if (doc === null || doc === void 0 || typeof doc.createElement !== "function") return null;
			const found = typeof doc.getElementById === "function" ? doc.getElementById(TIP_ID) : null;
			if (found !== null && found !== void 0 && found.isConnected !== false) return found;
			const created = doc.createElement("div");
			created?.setAttribute?.("id", TIP_ID);
			created?.setAttribute?.("role", "tooltip");
			created?.setAttribute?.("class", "agy-tsl-tip");
			if (created !== void 0 && created !== null) {
				created.style.cssText = "position:fixed;display:none;pointer-events:none;z-index:1100";
				created.isConnected = true;
			}
			doc.body?.appendChild?.(created);
			return created ?? null;
		}
		/**
		* Anchor box of the element the pointer is on (or `null` when it cannot be read).
		*/
		function anchorBox(el) {
			const rect = el?.getBoundingClientRect?.();
			if (rect === void 0 || rect === null || typeof rect.top !== "number" || typeof rect.left !== "number") return null;
			return {
				left: rect.left,
				width: typeof rect.width === "number" ? rect.width : 0,
				top: rect.top,
				bottom: typeof rect.bottom === "number" ? rect.bottom : rect.top
			};
		}
		/** Show the shared bubble under `el`, clamped to the viewport. */
		function showTip(el, text) {
			const node = tipNode();
			const box = anchorBox(el);
			if (node === null || node === void 0 || box === null) return;
			node.textContent = text;
			node.setAttribute?.("class", "agy-tsl-tip");
			node.style.position = "fixed";
			node.style.display = "inline-flex";
			const size = node.getBoundingClientRect?.() ?? {
				width: 0,
				height: 26
			};
			const vp = viewport();
			const maxWidth = vp.width > 0 ? Math.max(80, vp.width * TIP_MAX_WIDTH_VW) : 0;
			const width = maxWidth > 0 ? Math.min(size.width, maxWidth) : size.width;
			let left = box.left + box.width / 2 - width / 2;
			if (vp.width > 0) left = Math.min(Math.max(TIP_MARGIN_PX, left), Math.max(TIP_MARGIN_PX, vp.width - width - TIP_MARGIN_PX));
			const below = box.bottom + TIP_GAP_PX;
			const above = box.top - size.height - TIP_GAP_PX;
			const top = vp.height > 0 && below + size.height > vp.height - TIP_MARGIN_PX ? Math.max(TIP_MARGIN_PX, above) : below;
			node.style.left = Math.round(left) + "px";
			node.style.top = Math.round(top) + "px";
		}
		/** Hide the shared bubble (leave/scroll/click). */
		function hideTip() {
			const node = tipNode();
			if (node !== null && node !== void 0) node.style.display = "none";
		}
		function tooltipText(props, key, fallback) {
			const fn = props?.t;
			if (typeof fn !== "function") return fallback;
			try {
				const value = fn(key);
				return value === key ? fallback : value;
			} catch {
				return fallback;
			}
		}
		/**
		* Per-reply action state, kept outside React so it survives a remount: the chat
		* timeline virtualises nodes, and DSH re-creates the whole panel whenever a new
		* card lands in the transcript. The map is the in-page truth; the host's durable
		* record is the truth across page loads.
		*
		* The bug this shape fixes: a remount that happens *while* a translation is in
		* flight re-initialises to `working`, and the promise that finishes belongs to
		* the unmounted instance — whose `setState` is a no-op. The spinner then never
		* stopped even though the card had rendered. Publishing to every mounted
		* instance is what lets the survivor settle to `done`.
		*/
		const ACTION_STATE = /* @__PURE__ */ new Map();
		const ACTION_INFLIGHT = /* @__PURE__ */ new Set();
		const ACTION_LISTENERS = /* @__PURE__ */ new Map();
		const MAX_PROBED_CACHE = 512;
		const PROBE_CACHE_TTL_MS = 6e4;
		const PROBED_AT = /* @__PURE__ */ new Map();
		function markProbed(key) {
			PROBED_AT.delete(key);
			PROBED_AT.set(key, Date.now());
			while (PROBED_AT.size > MAX_PROBED_CACHE) {
				const oldest = PROBED_AT.keys().next().value;
				if (oldest === void 0) break;
				PROBED_AT.delete(oldest);
			}
		}
		function actionKey(sessionId, messageId) {
			return sessionId + "\0" + messageId;
		}
		/** Current state of one action; `working` whenever a request is in flight. */
		function actionStateOf(key) {
			return ACTION_INFLIGHT.has(key) ? "working" : ACTION_STATE.get(key) ?? "idle";
		}
		/** Publish a state to every mounted instance of this action. */
		function setActionState(key, next) {
			ACTION_STATE.set(key, next);
			if (next === "working") ACTION_INFLIGHT.add(key);
			else ACTION_INFLIGHT.delete(key);
			if (next === "done") markProbed(key);
			else if (next === "idle") PROBED_AT.delete(key);
			const listeners = ACTION_LISTENERS.get(key);
			if (listeners === void 0) return;
			for (const listener of [...listeners]) try {
				listener(next);
			} catch {}
		}
		/** Subscribe one mounted action instance; the returned function unsubscribes. */
		function subscribeActionState(key, listener) {
			const listeners = ACTION_LISTENERS.get(key) ?? /* @__PURE__ */ new Set();
			listeners.add(listener);
			ACTION_LISTENERS.set(key, listeners);
			return () => {
				listeners.delete(listener);
				if (listeners.size === 0) ACTION_LISTENERS.delete(key);
			};
		}
		/** Strip-icon button look, tinted by the action state (same values as the CSS). */
		function iconButtonStyle(state) {
			return {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				width: "24px",
				height: "24px",
				padding: "0",
				border: "none",
				borderRadius: "6px",
				background: "transparent",
				color: state === "working" ? "var(--dsw-alias-state-business-primary, #2563eb)" : state === "done" ? "var(--dsw-alias-state-success-primary, #22c55e)" : state === "error" ? "var(--dsw-alias-state-error-primary, #ef4444)" : "var(--dsw-alias-label-tertiary, #8a8f98)",
				cursor: state === "working" ? "wait" : "pointer"
			};
		}
		/**
		* Icon-only "translate with Gemini" action rendered into the assistant action
		* strip (`conversation.chat.assistant-actions`), so it lines up with copy,
		* thumbs, link and usage. The label lives in the hover tooltip only.
		*/
		const TranslateAction = (props) => {
			const messageId = typeof props?.messageId === "string" ? props.messageId : "";
			const injectedSession = typeof props?.sessionId === "string" ? props.sessionId : "";
			const ctx = props?.ctx;
			const sessionId = injectedSession !== "" ? injectedSession : ctx === void 0 ? "" : currentSessionId(ctx);
			const key = actionKey(sessionId, messageId);
			const visible = useStatusSelector((s) => isUiVisible(s, "showTranslateAction"));
			const [state, setState] = useState(() => actionStateOf(key));
			useEffect(() => subscribeActionState(key, (next) => setState(next)), [key]);
			useEffect(() => {
				if (!visible || messageId === "" || sessionId === "") return;
				if (ACTION_INFLIGHT.has(key)) return;
				const cachedAt = PROBED_AT.get(key);
				if (cachedAt !== void 0 && Date.now() - cachedAt < PROBE_CACHE_TTL_MS) return;
				let alive = true;
				let sawBusy = false;
				let timer;
				let cancelScroll = null;
				const probe = () => {
					getMessageState(sessionId, messageId).then((res) => {
						if (!alive) return;
						if (res === null) {
							if (sawBusy) timer = setTimeout(probe, BUSY_POLL_MS);
							return;
						}
						if (res.state === "ready") setActionState(key, "done");
						else if (res.state === "busy") {
							sawBusy = true;
							setActionState(key, "working");
							timer = setTimeout(probe, BUSY_POLL_MS);
						} else if (sawBusy) setActionState(key, "idle");
						else markProbed(key);
					});
				};
				if (isScrollActive()) cancelScroll = onScrollIdle(() => {
					const unbind = cancelScroll;
					cancelScroll = null;
					unbind?.();
					if (alive) probe();
				});
				else probe();
				return () => {
					alive = false;
					if (timer !== void 0) clearTimeout(timer);
					if (cancelScroll !== null) {
						cancelScroll();
						cancelScroll = null;
					}
				};
			}, [
				key,
				messageId,
				sessionId,
				visible
			]);
			if (!visible) return null;
			if (messageId === "" || sessionId === "") return null;
			const apply = (next) => {
				setActionState(key, next);
			};
			const run = (e) => {
				e?.stopPropagation?.();
				e?.preventDefault?.();
				hideTip();
				if (state === "working") return;
				apply("working");
				postTranslate({
					sessionId,
					messageId,
					persist: true
				}).then((res) => {
					if (res?.ok === true) {
						apply("done");
						return;
					}
					apply("error");
					setTimeout(() => {
						if (!ACTION_INFLIGHT.has(key)) apply("idle");
					}, 3e3);
				}).catch(() => {
					apply("error");
					setTimeout(() => {
						if (!ACTION_INFLIGHT.has(key)) apply("idle");
					}, 3e3);
				});
			};
			const title = state === "working" ? tooltipText(props, "tsl.translating", "翻译中…") : state === "error" ? tooltipText(props, "tsl.retry", "重试") : state === "done" ? tooltipText(props, "tsl.done", "已生成译文") : tooltipText(props, "tsl.actionTip", "用 Gemini 把这条回复译成人话");
			const glyph = state === "working" ? spinnerGlyph() : state === "done" ? checkGlyph() : state === "error" ? errorGlyph() : geminiGlyph();
			return h("span", {
				className: "agy-tsl-wrap",
				onMouseEnter: (e) => showTip(e?.currentTarget, title),
				onFocus: (e) => showTip(e?.currentTarget, title),
				onMouseLeave: () => hideTip(),
				onBlur: () => hideTip()
			}, h("button", {
				type: "button",
				className: "agy-tsl-icon",
				"data-state": state,
				disabled: state === "working",
				onClick: run,
				"aria-label": title,
				style: iconButtonStyle(state)
			}, glyph));
		};
		//#endregion
		//#region src/client/translate-record.ts
		function stateOf(ev) {
			const data = ev.data ?? {};
			return {
				seq: typeof ev.seq === "number" ? ev.seq : 0,
				turn: typeof data.sourceTurn === "number" ? data.sourceTurn : typeof data.turn === "number" ? data.turn : 0,
				anchorSeq: typeof data.anchorSeq === "number" ? data.anchorSeq : typeof ev.seq === "number" ? ev.seq : 0,
				text: typeof data.text === "string" ? data.text : "",
				original: typeof data.original === "string" ? data.original : "",
				model: typeof data.model === "string" ? data.model : "",
				effort: typeof data.effort === "string" ? data.effort : "",
				accountId: typeof data.accountId === "string" ? data.accountId : "",
				createdAt: typeof data.createdAt === "number" ? data.createdAt : 0
			};
		}
		function translationDefinition() {
			return {
				kind: TRANSLATION_KIND,
				target: "chat",
				match: (event) => {
					if (event === null || event.type !== "plugin:agy-link/translation") return null;
					const messageId = event.data?.messageId;
					return {
						id: typeof messageId === "string" && messageId !== "" ? "msg:" + messageId : String(event.seq ?? 0),
						role: "start"
					};
				},
				start: (_context, match) => stateOf(match.event ?? {}),
				update: (context, match) => {
					const next = stateOf(match.event ?? {});
					return next.text.trim() === "" ? context.state : next;
				},
				buildViewNode: (context) => {
					const state = context.state;
					if (state === void 0 || typeof state.text !== "string" || state.text.trim() === "") return null;
					const anchorSeq = typeof state.anchorSeq === "number" ? state.anchorSeq : 0;
					return {
						key: context.key,
						kind: TRANSLATION_KIND,
						id: context.id,
						target: "chat",
						anchorSeq: anchorSeq + .1,
						location: { kind: "session" },
						groupTree: "turn",
						visibility: "visible",
						data: state
					};
				}
			};
		}
		//#endregion
		//#region src/client/translate.ts
		function installTranslationUi(ctx, localeNs) {
			injectStyles$2();
			const disposers = [registerConversationDefinitions(ctx, "translation", () => [translationDefinition()])];
			try {
				ctx.slots.inject("conversation.chat.node", () => ctx.slots.register({
					name: "conversation.chat.node",
					key: TRANSLATION_KIND,
					locale: localeNs
				}, TranslationCard));
				ctx.slots.inject("conversation.chat.assistant-actions", () => ctx.slots.register({
					name: "conversation.chat.assistant-actions",
					id: "agy-tsl-message",
					order: 20,
					locale: localeNs,
					inject: (sessionId) => ({ sessionId })
				}, ((props) => TranslateAction({
					...props ?? {},
					ctx
				}))));
			} catch (e) {
				console.warn("[dsh-agy-link] translation slots unavailable:", e);
			}
			return () => {
				for (const dispose of disposers) try {
					dispose();
				} catch {}
				try {
					const doc = win.document;
					doc?.getElementById?.(TIP_ID)?.remove?.();
					doc?.getElementById?.(STYLE_ID)?.remove?.();
				} catch {}
			};
		}
		//#endregion
		//#region src/client/acp-notice.ts
		const ACP_REPORT_KIND = "agy-acp-report";
		const ACP_NOTICE_KIND = "agy-acp-notice";
		const CARD_STYLE_ID = "dsh-agy-link-acp-css-v1";
		function nodeOf(context, kind, data) {
			if (data === void 0) return null;
			const seq = typeof data.seq === "number" ? data.seq : 0;
			return {
				key: context.key,
				kind,
				id: context.id,
				target: "chat",
				anchorSeq: seq,
				location: context.start?.location ?? { kind: "unresolved" },
				visibility: "visible",
				data
			};
		}
		function acpReportDefinition() {
			return {
				kind: ACP_REPORT_KIND,
				target: "chat",
				match: (event) => event !== null && event.type === "plugin:agy-link/acp-report" ? {
					id: String(event.seq ?? 0),
					role: "start"
				} : null,
				start: (_context, match) => {
					const ev = match.event ?? {};
					const data = ev.data ?? {};
					return {
						seq: typeof ev.seq === "number" ? ev.seq : 0,
						text: typeof data.text === "string" ? data.text : "",
						at: typeof data.at === "number" ? data.at : 0
					};
				},
				update: (context) => context.state,
				buildViewNode: (context) => {
					const state = context.state;
					if (state === void 0 || typeof state.text !== "string" || state.text.trim() === "") return null;
					return nodeOf(context, ACP_REPORT_KIND, state);
				}
			};
		}
		function acpNoticeDefinition() {
			return {
				kind: ACP_NOTICE_KIND,
				target: "chat",
				match: (event) => event !== null && event.type === "plugin:agy-link/acp-notice" ? {
					id: String(event.seq ?? 0),
					role: "start"
				} : null,
				start: (_context, match) => {
					const ev = match.event ?? {};
					const data = ev.data ?? {};
					return {
						seq: typeof ev.seq === "number" ? ev.seq : 0,
						kind: typeof data.kind === "string" ? data.kind : "",
						text: typeof data.text === "string" ? data.text : "",
						at: typeof data.at === "number" ? data.at : 0
					};
				},
				update: (context) => context.state,
				buildViewNode: (context) => {
					const state = context.state;
					if (state === void 0 || typeof state.text !== "string" || state.text.trim() === "") return null;
					return nodeOf(context, ACP_NOTICE_KIND, state);
				}
			};
		}
		function textBlock(text, className) {
			const lines = text.split("\n");
			return h("div", { className }, ...lines.map((line, i) => line === "" ? h("div", {
				key: String(i),
				className: "agy-acp-gap"
			}) : h("div", { key: String(i) }, line)));
		}
		function shell(badge, body, hint) {
			return h("div", { className: "agy-acp-card" }, h("div", { className: "agy-acp-head" }, h("span", { className: "agy-acp-badge" }, badge), h("span", { className: "agy-acp-hint" }, hint)), body);
		}
		/** The ACP turn's own post-turn narration (background task / subagent progress). */
		function AcpReportCard(props) {
			const data = props?.node?.data ?? {};
			const text = typeof data.text === "string" ? data.text.trim() : "";
			if (text === "") return null;
			return shell(translateOr("acp.reportBadge", "agy background report"), textBlock(text, "agy-acp-body"), translateOr("acp.reportHint", "Pushed by agy · no extra turn spent"));
		}
		/** A channel-level notice: session rebuilt from history, or a task cut by an account switch. */
		function AcpNoticeCard(props) {
			const data = props?.node?.data ?? {};
			const text = typeof data.text === "string" ? data.text.trim() : "";
			if (text === "") return null;
			const drain = (typeof data.kind === "string" ? data.kind : "") === "acp-drain-aborted";
			return shell(drain ? translateOr("acp.drainBadge", "agy background task stopped") : translateOr("acp.resetBadge", "agy session rebuilt"), textBlock(drain ? translateOr("acp.drainText", text) : translateOr("acp.resetText", text), "agy-acp-body"), translateOr("acp.noticeHint", "agy channel notice"));
		}
		const ACP_CSS = `
.agy-acp-card {
	margin: 8px 0;
	padding: 10px 12px;
	border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.24));
	border-radius: var(--dsw-alias-radius-md, 8px);
	background: transparent;
	font-size: 13px;
	line-height: 1.6;
}
.agy-acp-head {
	display: flex;
	align-items: center;
	gap: 8px;
	margin-bottom: 6px;
}
.agy-acp-badge {
	font-size: 11px;
	font-weight: 600;
	letter-spacing: 0.02em;
	color: var(--dsw-alias-label-secondary, #666);
	text-transform: none;
}
.agy-acp-hint {
	font-size: 11px;
	color: var(--dsw-alias-label-tertiary, #888);
}
.agy-acp-body {
	white-space: pre-wrap;
	word-break: break-word;
	color: var(--dsw-alias-label-primary, inherit);
}
.agy-acp-gap {
	height: 6px;
}
`;
		function injectStyles$1() {
			try {
				const doc = win.document;
				if (!doc || doc.getElementById(CARD_STYLE_ID) !== null) return;
				const el = doc.createElement("style");
				el.id = CARD_STYLE_ID;
				el.textContent = ACP_CSS;
				(doc.head ?? doc.documentElement)?.appendChild(el);
			} catch {}
		}
		function installAcpCards(ctx, localeNs) {
			injectStyles$1();
			const teardowns = [];
			teardowns.push(registerConversationDefinitions(ctx, "acp", () => [acpReportDefinition(), acpNoticeDefinition()]));
			try {
				teardowns.push(ctx.slots.inject("conversation.chat.node", () => ctx.slots.register({
					name: "conversation.chat.node",
					key: "agy-acp-report",
					locale: localeNs
				}, AcpReportCard)) ?? (() => {}));
				teardowns.push(ctx.slots.inject("conversation.chat.node", () => ctx.slots.register({
					name: "conversation.chat.node",
					key: "agy-acp-notice",
					locale: localeNs
				}, AcpNoticeCard)) ?? (() => {}));
			} catch {}
			return () => {
				for (const off of teardowns) try {
					off();
				} catch {}
				try {
					(win.document?.getElementById(CARD_STYLE_ID))?.remove?.();
				} catch {}
			};
		}
		//#endregion
		//#region src/client/btw-styles.ts
		const BTW_STYLE_ID = "dsh-agy-link-btw-css-v1";
		const BTW_CSS = `
.agy-btw-dock {
  box-sizing: border-box;
  width: calc(
    100% -
    var(--dsh-composer-side-clearance, 0px) -
    var(--dsh-composer-side-clearance, 0px) -
    var(--dsh-composer-dock-inset, 0px) -
    var(--dsh-composer-dock-inset, 0px) -
    var(--dsh-composer-dock-inset, 0px) -
    var(--dsh-composer-dock-inset, 0px)
  );
  max-width: calc(var(--dsh-composer-card-max-width, 760px) - 4 * var(--dsh-composer-dock-inset, 0px));
  margin: 0 auto 6px auto;
}
.agy-btw-card {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, .24));
  border-radius: var(--dsw-radius-md, 12px);
  box-shadow: var(--dsw-elevation-panel, 0 8px 24px rgba(0, 0, 0, .12));
  background: var(--dsw-specific-menu, var(--dsw-alias-markdown-code-block, #f7f8fa));
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(12px));
  overflow: hidden;
  font-size: 13px;
  color: var(--dsw-alias-label-primary, #1a1c21);
}
body[data-ds-dark-theme] .agy-btw-card,
body.dark .agy-btw-card,
[data-theme="dark"] .agy-btw-card {
  background: var(--dsw-specific-menu, var(--dsw-alias-markdown-code-block, #1f2229));
  border-color: var(--dsw-alias-border-l1, rgba(255, 255, 255, .12));
  color: var(--dsw-alias-label-primary, #eceef2);
}
.agy-btw-head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 4px 8px 4px 12px;
  background: var(--dsw-alias-markdown-code-block-banner, rgba(127, 127, 127, .05));
  border-bottom: 0.5px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, .2));
}
.agy-btw-card[data-collapsed="true"] .agy-btw-head { border-bottom: 0; }
.agy-btw-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #4a4c55);
}
.agy-btw-mark {
  display: block;
  width: 13px;
  height: 13px;
  color: var(--dsw-alias-state-business-primary, #4176e6);
}
.agy-btw-question {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
  color: var(--dsw-alias-label-primary-dimmed, var(--dsw-alias-label-secondary, #5c606b));
}
.agy-btw-status {
  flex: none;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary, #8a8f98);
  white-space: nowrap;
}
.agy-btw-status[data-running="true"] {
  color: var(--dsw-alias-state-business-primary, #4176e6);
}
.agy-btw-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
  margin-left: 4px;
}
.agy-btw-pager {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary, #8a8f98);
  margin-right: 2px;
}
.agy-btw-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin: 0;
  padding: 2px 6px;
  border: 0;
  border-radius: var(--dsw-radius-xs, 4px);
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8a8f98);
  font: inherit;
  font-size: 11.5px;
  line-height: 18px;
  cursor: pointer;
}
.agy-btw-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .12));
  color: var(--dsw-alias-label-primary, #1a1c21);
}
.agy-btw-btn:disabled { opacity: .4; cursor: default; }
.agy-btw-btn[data-active="true"] {
  color: var(--dsw-alias-state-business-primary, #4176e6);
}
.agy-btw-btn-danger:hover:not(:disabled) {
  color: var(--dsw-alias-state-error-primary, #ef4444);
}
.agy-btw-tools {
  padding: 3px 0;
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary, #8a8f98);
}
.agy-btw-tools-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.agy-btw-tools-toggle:hover { color: var(--dsw-alias-label-primary, inherit); }
.agy-btw-tools-list {
  margin: 4px 0 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.agy-btw-tool-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  font-size: 11px;
}
.agy-btw-tool-state[data-state="running"] { color: var(--dsw-alias-state-business-primary, #4176e6); }
.agy-btw-tool-state[data-state="done"] { color: var(--dsw-alias-state-success-primary, #22c55e); }
.agy-btw-tool-state[data-state="error"] { color: var(--dsw-alias-state-error-primary, #ef4444); }
.agy-btw-body {
  max-height: min(44vh, 380px);
  overflow-y: auto;
  padding: 10px 14px;
  font-size: var(--dsw-font-markdown-base-font-size, 13.5px);
  line-height: var(--dsw-font-markdown-base-line-height, 22px);
  overflow-wrap: break-word;
}
.agy-btw-turns {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.agy-btw-turn {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.agy-btw-turn + .agy-btw-turn {
  padding-top: 10px;
  border-top: 0.5px dashed var(--dsw-alias-border-l1, rgba(127, 127, 127, .18));
}
.agy-btw-user-row {
  display: flex;
  justify-content: flex-end;
}
.agy-btw-user-bubble {
  max-width: 86%;
  padding: 6px 10px;
  border-radius: var(--dsw-radius-md, 10px);
  border: 0.5px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, .22));
  background: var(--dsw-alias-markdown-code-block-banner, rgba(127, 127, 127, .09));
  font-size: 12.5px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
}
.agy-btw-body p { margin: 0 0 8px 0; }
.agy-btw-body p:last-child { margin-bottom: 0; }
.agy-btw-body ul, .agy-btw-body ol { margin: 0 0 8px 0; padding-left: 20px; }
.agy-btw-body pre {
  margin: 0 0 8px 0;
  padding: 8px 10px;
  overflow-x: auto;
  border: 0.5px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, .2));
  border-radius: var(--dsw-radius-sm, 8px);
  background: var(--dsw-alias-markdown-code-block-banner, rgba(127, 127, 127, .06));
}
.agy-btw-body code {
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  font-size: .9em;
  padding: 1px 4px;
  border-radius: var(--dsw-radius-xs, 4px);
  background: var(--dsw-alias-markdown-inline-code, rgba(127, 127, 127, .14));
}
.agy-btw-body pre code { background: transparent; padding: 0; }
.agy-btw-empty, .agy-btw-thinking {
  font-size: 12.5px;
  color: var(--dsw-alias-label-tertiary, #8a8f98);
}
.agy-btw-error {
  margin-top: 4px;
  font-size: 12px;
  color: var(--dsw-alias-state-error-primary, #ef4444);
}
.agy-btw-followup {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-top: 0.5px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, .18));
  background: var(--dsw-alias-markdown-code-block-banner, rgba(127, 127, 127, .03));
}
.agy-btw-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 26px;
  padding: 0 8px;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .26));
  border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-specific-input-major, transparent);
  color: inherit;
  font: inherit;
  font-size: 12.5px;
  outline: none;
}
.agy-btw-input:focus {
  border-color: var(--dsw-alias-state-business-primary, #4176e6);
}
.agy-btw-send {
  height: 26px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-alias-button-info-fill, #3964fe);
  color: var(--dsw-alias-label-on-color, #fff);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}
.agy-btw-send:disabled { opacity: .45; cursor: default; }
`;
		function injectBtwStyles() {
			try {
				const doc = win$1.document;
				if (!doc || typeof doc.getElementById !== "function" || typeof doc.createElement !== "function") return;
				const existing = doc.getElementById(BTW_STYLE_ID);
				if (existing !== null && existing !== void 0) {
					if (existing.textContent !== BTW_CSS) existing.textContent = BTW_CSS;
					return;
				}
				const el = doc.createElement("style");
				el.id = BTW_STYLE_ID;
				el.textContent = BTW_CSS;
				(doc.head ?? doc.documentElement)?.appendChild(el);
			} catch {}
		}
		//#endregion
		//#region src/client/btw-card.ts
		function tr(propsT, key, fallback, params) {
			if (typeof propsT === "function") try {
				const val = propsT(key, params);
				if (typeof val === "string" && val !== "" && val !== key) return val;
			} catch {}
			return translateOr(key, fallback, params);
		}
		function formatDuration(ms) {
			if (ms <= 0) return "";
			return (Math.round(ms / 100) / 10).toFixed(1) + "s";
		}
		function toolGlyph(state) {
			if (state === "done") return "✓";
			if (state === "error") return "✕";
			return "⋯";
		}
		function resolveThreads(view) {
			if (Array.isArray(view.threads) && view.threads.length > 0) return view.threads;
			if (Array.isArray(view.entries) && view.entries.length > 0) {
				const first = view.entries[0];
				const last = view.entries[view.entries.length - 1];
				return [{
					id: first.id || "thread-0",
					title: first.question,
					conversationId: last.conversationId ?? null,
					entries: view.entries
				}];
			}
			return [];
		}
		function renderToolsStrip(entry, toolsOpen, onToggle, t) {
			if (entry.tools.length === 0) return null;
			const summary = entry.tools.filter((x) => x.state === "running").length > 0 ? tr(t, "btw.toolsRunning", "Running tools ({count})", { count: entry.tools.length }) : tr(t, "btw.toolsCalled", "Called {count} tool(s)", { count: entry.tools.length });
			return h$1("div", {
				className: "agy-btw-tools",
				"data-btw-tools": ""
			}, h$1("button", {
				type: "button",
				className: "agy-btw-tools-toggle",
				onClick: onToggle
			}, h$1("span", null, toolsOpen ? "▾" : "▸"), h$1("span", null, summary)), !toolsOpen ? null : h$1("ul", { className: "agy-btw-tools-list" }, ...entry.tools.map((tool) => h$1("li", {
				key: tool.stepKey,
				className: "agy-btw-tool-row"
			}, h$1("span", {
				className: "agy-btw-tool-state",
				"data-state": tool.state
			}, toolGlyph(tool.state)), h$1("span", null, tool.target ? `${tool.name}(${tool.target})` : tool.name)))));
		}
		function renderTurn(entry, toolsOpen, onToggleTools, t) {
			const running = entry.status === "running";
			return h$1("div", {
				key: entry.id,
				className: "agy-btw-turn",
				"data-btw-turn": entry.id
			}, h$1("div", { className: "agy-btw-user-row" }, h$1("div", { className: "agy-btw-user-bubble" }, entry.question)), renderToolsStrip(entry, toolsOpen, onToggleTools, t), entry.answer.trim() !== "" ? renderMarkdown(entry.answer) : running ? h$1("div", { className: "agy-btw-thinking" }, entry.thinking.trim() || tr(t, "btw.thinking", "Thinking…")) : entry.status === "aborted" ? h$1("div", { className: "agy-btw-thinking" }, tr(t, "btw.aborted", "Stopped")) : null, entry.status === "error" ? h$1("div", {
				className: "agy-btw-error",
				role: "alert"
			}, `${tr(t, "btw.failed", "Side question failed")}: ${entry.error ?? ""}`) : null);
		}
		function BtwCard(props) {
			const { view, t, onAsk, onCancel, onDismiss, onNavigate } = props;
			const [collapsed, setCollapsed] = useState$1(false);
			const [openTools, setOpenTools] = useState$1({});
			const [copied, setCopied] = useState$1(false);
			const [draft, setDraft] = useState$1("");
			const [draftNew, setDraftNew] = useState$1({
				active: false,
				atRev: 0,
				atEpoch: void 0
			});
			const bodyRef = useRef(null);
			const threads = resolveThreads(view);
			const activeIdx = Math.max(0, Math.min(view.activeIndex, Math.max(0, threads.length - 1)));
			const activeThread = threads[activeIdx];
			const isDraftNew = draftNew.active && draftNew.atRev === view.revision && draftNew.atEpoch === view.epoch;
			const visibleThread = isDraftNew ? void 0 : activeThread;
			const entries = visibleThread?.entries ?? [];
			const lastEntry = entries[entries.length - 1];
			const isRunning = lastEntry?.status === "running";
			useEffect$1(() => {
				const el = bodyRef.current;
				if (el && typeof el.scrollHeight === "number") el.scrollTop = el.scrollHeight;
			}, [
				view.open,
				isDraftNew,
				activeIdx,
				entries.length,
				lastEntry?.answer.length,
				lastEntry?.thinking.length
			]);
			if (!view.open) return null;
			const badge = tr(t, "btw.badge", "/atw Side Question");
			const latestWithAnswer = [...entries].reverse().find((e) => e.answer.trim() !== "");
			const statusText = (() => {
				if (!lastEntry) return "";
				if (lastEntry.status === "running") return lastEntry.answer.trim() === "" ? `${tr(t, "btw.thinking", "Thinking…")} · ${tr(t, "btw.escCancel", "Esc to cancel")}` : `${tr(t, "btw.streaming", "Streaming…")} · ${tr(t, "btw.escCancel", "Esc to cancel")}`;
				const parts = [];
				if (lastEntry.model) parts.push(lastEntry.model);
				const dur = formatDuration(lastEntry.durationMs);
				if (dur) parts.push(dur);
				if (lastEntry.status === "aborted") parts.push(tr(t, "btw.aborted", "Stopped"));
				return parts.join(" · ");
			})();
			const copyAnswer = () => {
				if (!latestWithAnswer) return;
				win$1.navigator?.clipboard?.writeText(latestWithAnswer.answer).then(() => {
					setCopied(true);
					setTimeout(() => setCopied(false), 1500);
				}).catch(() => void 0);
			};
			const exitDraftNew = () => setDraftNew({
				active: false,
				atRev: 0,
				atEpoch: void 0
			});
			const submitFollowUp = () => {
				const q = draft.trim();
				if (q === "" || isRunning) return;
				const wantNew = isDraftNew || !visibleThread;
				setDraft("");
				exitDraftNew();
				onAsk(q, wantNew ? {
					followUp: false,
					newThread: true
				} : {
					followUp: true,
					newThread: false,
					threadId: visibleThread.id
				});
			};
			const headerTitle = isDraftNew ? tr(t, "btw.newThreadTitle", "New side thread") : visibleThread?.title ?? "";
			const spark = h$1("svg", {
				viewBox: "0 0 24 24",
				className: "agy-btw-mark",
				"aria-hidden": "true",
				focusable: "false"
			}, h$1("path", {
				d: BRAND_PATHS.gemini,
				fill: "currentColor"
			}));
			return h$1("div", {
				className: "agy-btw-dock",
				"data-btw-dock": view.sessionId
			}, h$1("div", {
				className: "agy-btw-card",
				"data-collapsed": collapsed ? "true" : "false",
				role: "region",
				"aria-label": badge
			}, h$1("div", { className: "agy-btw-head" }, h$1("span", { className: "agy-btw-badge" }, spark, h$1("span", null, badge)), h$1("span", {
				className: "agy-btw-question",
				...headerTitle ? { title: headerTitle } : {}
			}, headerTitle), statusText ? h$1("span", {
				className: "agy-btw-status",
				"data-running": isRunning ? "true" : "false"
			}, statusText) : null, h$1("span", { className: "agy-btw-actions" }, isDraftNew && threads.length > 0 ? h$1("button", {
				type: "button",
				className: "agy-btw-btn",
				onClick: () => {
					exitDraftNew();
					setCollapsed(false);
				}
			}, tr(t, "btw.backToThreads", "Back")) : null, !isDraftNew && threads.length > 1 ? h$1("span", { className: "agy-btw-pager" }, h$1("button", {
				type: "button",
				className: "agy-btw-btn",
				disabled: activeIdx <= 0,
				"aria-label": tr(t, "btw.prev", "Previous"),
				onClick: () => onNavigate(activeIdx - 1)
			}, "‹"), h$1("span", null, `${activeIdx + 1}/${threads.length}`), h$1("button", {
				type: "button",
				className: "agy-btw-btn",
				disabled: activeIdx >= threads.length - 1,
				"aria-label": tr(t, "btw.next", "Next"),
				onClick: () => onNavigate(activeIdx + 1)
			}, "›")) : null, threads.length > 0 && !isRunning ? h$1("button", {
				type: "button",
				className: "agy-btw-btn",
				"data-active": isDraftNew ? "true" : "false",
				title: tr(t, "btw.newThreadActive", "Start a new side thread"),
				onClick: () => {
					if (isDraftNew) exitDraftNew();
					else setDraftNew({
						active: true,
						atRev: view.revision,
						atEpoch: view.epoch
					});
					if (collapsed) setCollapsed(false);
				}
			}, "+ " + tr(t, "btw.newThread", "New")) : null, latestWithAnswer && !isDraftNew ? h$1("button", {
				type: "button",
				className: "agy-btw-btn",
				onClick: copyAnswer
			}, copied ? tr(t, "btw.copied", "Copied") : tr(t, "btw.copy", "Copy")) : null, visibleThread ? h$1("button", {
				type: "button",
				className: "agy-btw-btn",
				onClick: () => setCollapsed(!collapsed)
			}, collapsed ? tr(t, "btw.expand", "Expand") : tr(t, "btw.collapse", "Collapse")) : null, isRunning ? h$1("button", {
				type: "button",
				className: "agy-btw-btn agy-btw-btn-danger",
				onClick: onCancel
			}, tr(t, "btw.stop", "Stop")) : h$1("button", {
				type: "button",
				className: "agy-btw-btn",
				title: tr(t, "btw.dismiss", "Dismiss (Esc)"),
				"aria-label": tr(t, "btw.dismiss", "Dismiss (Esc)"),
				onClick: onDismiss
			}, "×"))), collapsed ? null : h$1("div", {
				className: "agy-btw-body",
				ref: bodyRef
			}, !visibleThread || entries.length === 0 ? h$1("div", { className: "agy-btw-empty" }, tr(t, "btw.emptyHint", "Ask a quick read-only side question without interrupting or altering the main conversation.")) : h$1("div", { className: "agy-btw-turns" }, ...entries.map((entry) => renderTurn(entry, Boolean(openTools[entry.id]), () => setOpenTools((prev) => ({
				...prev,
				[entry.id]: !prev[entry.id]
			})), t)))), collapsed || isRunning ? null : h$1("div", { className: "agy-btw-followup" }, h$1("input", {
				type: "text",
				className: "agy-btw-input",
				value: draft,
				placeholder: isDraftNew || !visibleThread ? tr(t, "btw.newPlaceholder", "Ask a new side question…") : tr(t, "btw.followUpPlaceholder", "Ask a follow-up in this side thread…"),
				onChange: (e) => setDraft(e?.target?.value ?? ""),
				onKeyDown: (e) => {
					if (e.key === "Enter" && !e.isComposing) {
						e.preventDefault?.();
						e.stopPropagation?.();
						submitFollowUp();
					} else if (e.key === "Escape") {
						e.preventDefault?.();
						e.stopPropagation?.();
						onDismiss();
					}
				}
			}), h$1("button", {
				type: "button",
				className: "agy-btw-send",
				disabled: draft.trim() === "",
				onClick: submitFollowUp
			}, tr(t, "btw.send", "Send")))));
		}
		//#endregion
		//#region src/client/icons.ts
		/** Inline brand logo (Gemini / Claude / OpenAI) as a crisp SVG mark. */
		function brandIcon(key, size = 13) {
			return h$1("svg", {
				viewBox: "0 0 24 24",
				width: size,
				height: size,
				"aria-hidden": true,
				style: {
					display: "inline-block",
					verticalAlign: "-2px",
					flexShrink: 0
				}
			}, h$1("path", {
				d: BRAND_PATHS[key],
				fill: BRAND_COLORS[key]
			}));
		}
		/** Clean outline/filled SVG icon (Lucide-style), zero emoji dependency. */
		function uiIcon(key, size = 12, color = "currentColor") {
			const p = UI_PATHS[key];
			const isFilled = key === "star";
			return h$1("svg", {
				viewBox: "0 0 24 24",
				width: size,
				height: size,
				"aria-hidden": true,
				style: {
					display: "inline-block",
					verticalAlign: "-1.5px",
					flexShrink: 0
				}
			}, h$1("path", {
				d: p,
				fill: isFilled ? color : "none",
				stroke: isFilled ? "none" : color,
				"stroke-width": isFilled ? void 0 : 2,
				"stroke-linecap": isFilled ? void 0 : "round",
				"stroke-linejoin": isFilled ? void 0 : "round"
			}));
		}
		const FAMILY_BRAND = {
			google: "gemini",
			argon: "gemini",
			anthropic: "claude",
			openai: "openai"
		};
		/**
		* Antigravity logo mark: 3D orbit sphere with specular highlight, luminous front/back rings
		* and twin satellite nodes matching the official assets/icon.svg.
		*/
		function agyIcon(size = 16) {
			const uid = "agy-logo-" + size;
			return h$1("svg", {
				viewBox: "0 0 36 36",
				width: size,
				height: size,
				fill: "none",
				"aria-hidden": true,
				style: {
					display: "inline-block",
					verticalAlign: "-2.5px",
					flexShrink: 0
				}
			}, h$1("defs", null, h$1("linearGradient", {
				id: `${uid}-orb`,
				x1: "12",
				y1: "11",
				x2: "25",
				y2: "25",
				gradientUnits: "userSpaceOnUse"
			}, h$1("stop", {
				offset: "0%",
				"stop-color": "#38BDF8"
			}), h$1("stop", {
				offset: "45%",
				"stop-color": "#6366F1"
			}), h$1("stop", {
				offset: "85%",
				"stop-color": "#9333EA"
			}), h$1("stop", {
				offset: "100%",
				"stop-color": "#C026D3"
			})), h$1("linearGradient", {
				id: `${uid}-rf`,
				x1: "6",
				y1: "24",
				x2: "31",
				y2: "12",
				gradientUnits: "userSpaceOnUse"
			}, h$1("stop", {
				offset: "0%",
				"stop-color": "#00D2FF"
			}), h$1("stop", {
				offset: "40%",
				"stop-color": "#38BDF8"
			}), h$1("stop", {
				offset: "70%",
				"stop-color": "#818CF8"
			}), h$1("stop", {
				offset: "100%",
				"stop-color": "#F43F5E"
			})), h$1("linearGradient", {
				id: `${uid}-rb`,
				x1: "7",
				y1: "12",
				x2: "29",
				y2: "24",
				gradientUnits: "userSpaceOnUse"
			}, h$1("stop", {
				offset: "0%",
				"stop-color": "#38BDF8",
				"stop-opacity": "0.4"
			}), h$1("stop", {
				offset: "100%",
				"stop-color": "#A855F7",
				"stop-opacity": "0.4"
			})), h$1("linearGradient", {
				id: `${uid}-hl`,
				x1: "14",
				y1: "12",
				x2: "19",
				y2: "18",
				gradientUnits: "userSpaceOnUse"
			}, h$1("stop", {
				offset: "0%",
				"stop-color": "#FFFFFF",
				"stop-opacity": "0.65"
			}), h$1("stop", {
				offset: "100%",
				"stop-color": "#FFFFFF",
				"stop-opacity": "0.05"
			}))), h$1("path", {
				d: "M 6.8 14.2 C 8.2 9.6 17.8 7.2 26.2 10.8 C 28.0 11.6 29.3 12.6 30.2 13.8",
				stroke: `url(#${uid}-rb)`,
				"stroke-width": "2.4",
				"stroke-linecap": "round"
			}), h$1("circle", {
				cx: 18,
				cy: 18,
				r: 7.5,
				fill: `url(#${uid}-orb)`
			}), h$1("path", {
				d: "M 13.2 15.2 A 5.5 5.5 0 0 1 21.0 13.0 A 6.2 6.2 0 0 0 14.0 18.0 Z",
				fill: `url(#${uid}-hl)`
			}), h$1("path", {
				d: "M 30.2 13.8 C 31.4 18.2 21.8 26.2 12.8 24.2 C 9.4 23.4 7.4 21.8 6.6 19.6",
				stroke: `url(#${uid}-rf)`,
				"stroke-width": "2.6",
				"stroke-linecap": "round"
			}), h$1("circle", {
				cx: 8.2,
				cy: 18.2,
				r: 2.2,
				fill: "#00D2FF"
			}), h$1("circle", {
				cx: 8.2,
				cy: 18.2,
				r: 1,
				fill: "#FFFFFF"
			}), h$1("circle", {
				cx: 28.4,
				cy: 20.4,
				r: 1.8,
				fill: "#F43F5E"
			}), h$1("circle", {
				cx: 28.4,
				cy: 20.4,
				r: .8,
				fill: "#FFFFFF"
			}));
		}
		/**
		* Settings dialog navigation icon replacement for Antigravity.
		* DSH settings shell projects nav glyphs from a closed list and falls back to a generic gear
		* for third-party sections. We dynamically inject a stylesheet matching Antigravity's section
		* row to display the custom Antigravity brand logo.
		*/
		const NAV_ICON_MARKER = "data-dsh-agy-nav-icon";
		const NAV_ROW_SELECTOR = "[role=\"dialog\"] nav button, [role=\"dialog\"] nav a, [role=\"dialog\"] aside button, .dsh-settings-nav button";
		const AGY_NAV_LOGO_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 36 36\" fill=\"none\"><defs><linearGradient id=\"an-orb\" x1=\"12\" y1=\"11\" x2=\"25\" y2=\"25\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0%\" stop-color=\"#38BDF8\"/><stop offset=\"45%\" stop-color=\"#6366F1\"/><stop offset=\"85%\" stop-color=\"#9333EA\"/><stop offset=\"100%\" stop-color=\"#C026D3\"/></linearGradient><linearGradient id=\"an-rf\" x1=\"6\" y1=\"24\" x2=\"31\" y2=\"12\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0%\" stop-color=\"#00D2FF\"/><stop offset=\"40%\" stop-color=\"#38BDF8\"/><stop offset=\"70%\" stop-color=\"#818CF8\"/><stop offset=\"100%\" stop-color=\"#F43F5E\"/></linearGradient><linearGradient id=\"an-rb\" x1=\"7\" y1=\"12\" x2=\"29\" y2=\"24\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0%\" stop-color=\"#38BDF8\" stop-opacity=\"0.4\"/><stop offset=\"100%\" stop-color=\"#A855F7\" stop-opacity=\"0.4\"/></linearGradient><linearGradient id=\"an-hl\" x1=\"14\" y1=\"12\" x2=\"19\" y2=\"18\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0%\" stop-color=\"#FFFFFF\" stop-opacity=\"0.65\"/><stop offset=\"100%\" stop-color=\"#FFFFFF\" stop-opacity=\"0.05\"/></linearGradient></defs><path d=\"M 6.8 14.2 C 8.2 9.6 17.8 7.2 26.2 10.8 C 28.0 11.6 29.3 12.6 30.2 13.8\" stroke=\"url(#an-rb)\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"18\" cy=\"18\" r=\"7.5\" fill=\"url(#an-orb)\"/><path d=\"M 13.2 15.2 A 5.5 5.5 0 0 1 21.0 13.0 A 6.2 6.2 0 0 0 14.0 18.0 Z\" fill=\"url(#an-hl)\"/><path d=\"M 30.2 13.8 C 31.4 18.2 21.8 26.2 12.8 24.2 C 9.4 23.4 7.4 21.8 6.6 19.6\" stroke=\"url(#an-rf)\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"8.2\" cy=\"18.2\" r=\"2.2\" fill=\"#00D2FF\"/><circle cx=\"8.2\" cy=\"18.2\" r=\"1.0\" fill=\"#FFFFFF\"/><circle cx=\"28.4\" cy=\"20.4\" r=\"1.8\" fill=\"#F43F5E\"/><circle cx=\"28.4\" cy=\"20.4\" r=\"0.8\" fill=\"#FFFFFF\"/></svg>";
		function agyNavLogoUrl() {
			return `data:image/svg+xml,${encodeURIComponent(AGY_NAV_LOGO_SVG)}`;
		}
		function isOwnNavRow(rowText, wantedLabel) {
			const wanted = String(wantedLabel ?? "").trim().toLowerCase();
			const text = String(rowText ?? "").trim().toLowerCase();
			if (!wanted && !text) return false;
			return text === wanted || text.includes("antigravity");
		}
		function navIconCss(logoUrl) {
			return [
				`[${NAV_ICON_MARKER}] svg { display: none !important; }`,
				`[${NAV_ICON_MARKER}]::before {`,
				`  content: '';`,
				`  flex: none;`,
				`  width: 16px;`,
				`  height: 16px;`,
				`  background-image: url("${logoUrl}");`,
				`  background-repeat: no-repeat;`,
				`  background-position: center;`,
				`  background-size: 16px 16px;`,
				`  opacity: 0.92;`,
				`  transition: opacity 0.15s ease, transform 0.15s ease;`,
				`}`,
				`[${NAV_ICON_MARKER}]:hover::before,`,
				`[${NAV_ICON_MARKER}][aria-selected="true"]::before,`,
				`[${NAV_ICON_MARKER}].active::before,`,
				`[${NAV_ICON_MARKER}][data-state="active"]::before {`,
				`  opacity: 1;`,
				`  transform: scale(1.08);`,
				`}`
			].join("\n");
		}
		const NAV_SYNC_DEBOUNCE_MS = 150;
		function isOnlyConversationMutation(mutations) {
			if (mutations.length === 0) return false;
			for (let i = 0; i < mutations.length; i++) {
				const m = mutations[i];
				if (!m) continue;
				const t = m.target;
				const el = t && t.nodeType === 1 ? t : t?.parentElement ?? null;
				if (!el || typeof el.closest !== "function" || el.closest("[data-conversation-scroll]") === null) return false;
			}
			return true;
		}
		function installSettingsNavIcon(_ctx, resolveLabel) {
			if (typeof document === "undefined") return () => {};
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-agy-link";
			tag.dataset.pluginCss = "dsh-agy-link/settings-nav-icon";
			tag.textContent = navIconCss(agyNavLogoUrl());
			const head = document.head ?? document.documentElement;
			if (head) head.appendChild(tag);
			let disposed = false;
			let syncTimer = null;
			let unbindScrollIdle = null;
			const sync = () => {
				syncTimer = null;
				if (disposed || isScrollActive()) return;
				const wanted = resolveLabel();
				for (const row of Array.from(document.querySelectorAll(NAV_ROW_SELECTOR))) {
					const shouldMark = isOwnNavRow(row.textContent, wanted);
					if (shouldMark === row.hasAttribute(NAV_ICON_MARKER)) continue;
					if (shouldMark) row.setAttribute(NAV_ICON_MARKER, "");
					else row.removeAttribute(NAV_ICON_MARKER);
				}
			};
			const schedule = (mutations) => {
				if (disposed) return;
				if (mutations && isOnlyConversationMutation(mutations)) return;
				if (isScrollActive()) {
					if (unbindScrollIdle === null) unbindScrollIdle = onScrollIdle(() => {
						const unbind = unbindScrollIdle;
						unbindScrollIdle = null;
						unbind?.();
						if (!disposed) schedule();
					});
					return;
				}
				if (syncTimer !== null) return;
				syncTimer = setTimeout(sync, NAV_SYNC_DEBOUNCE_MS);
			};
			sync();
			let observer = null;
			const setupObserver = () => {
				if (disposed || !document.body) return;
				try {
					observer = new MutationObserver((mutations) => schedule(mutations));
					observer.observe(document.body, {
						childList: true,
						subtree: true,
						attributeFilter: [NAV_ICON_MARKER]
					});
				} catch (err) {
					console.warn("[dsh-agy-link] nav icon observer setup failed:", err);
				}
			};
			if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", setupObserver, { once: true });
			else setupObserver();
			return () => {
				disposed = true;
				if (syncTimer !== null) {
					clearTimeout(syncTimer);
					syncTimer = null;
				}
				if (unbindScrollIdle !== null) {
					unbindScrollIdle();
					unbindScrollIdle = null;
				}
				window.removeEventListener("DOMContentLoaded", setupObserver);
				if (observer !== null) {
					observer.disconnect();
					observer = null;
				}
				for (const row of Array.from(document.querySelectorAll(`[${NAV_ICON_MARKER}]`))) row.removeAttribute(NAV_ICON_MARKER);
				tag.remove();
			};
		}
		//#endregion
		//#region src/client/ui/Modal.ts
		const portalToBody = (node) => {
			const body = win$1.document?.body ?? (typeof document !== "undefined" ? document.body : null);
			if (body && reactDom && typeof reactDom.createPortal === "function") return reactDom.createPortal(node, body);
			return node;
		};
		/** Global modal state for opening the Antigravity console dialog from the footer shortcut or header status. */
		const agyModalStore = {
			open: false,
			listeners: /* @__PURE__ */ new Set(),
			setOpen(v) {
				if (agyModalStore.open === v) return;
				agyModalStore.open = v;
				setOverlaySuspended(v);
				if (typeof document !== "undefined" && document.documentElement) document.documentElement.classList.toggle("agy-modal-open", v);
				agyModalStore.listeners.forEach((fn) => fn());
			},
			subscribe(fn) {
				agyModalStore.listeners.add(fn);
				return () => {
					agyModalStore.listeners.delete(fn);
				};
			}
		};
		/**
		* Global modal host manager: ensures exactly one mounted session header hosts
		* the modal dialog portal reactively. The most recently focused or mounted
		* header is prioritized immediately to prevent host handoff flicker when
		* opened. If the primary header unmounts, the next available header is
		* seamlessly notified.
		*/
		const modalHostManager = {
			listeners: /* @__PURE__ */ new Map(),
			activeId: null,
			register(id, onChange) {
				modalHostManager.listeners.set(id, onChange);
				if (modalHostManager.activeId === null) modalHostManager.activeId = id;
				onChange(modalHostManager.activeId === id);
				return () => {
					modalHostManager.listeners.delete(id);
					if (modalHostManager.activeId === id) {
						const next = modalHostManager.listeners.keys().next().value ?? null;
						modalHostManager.activeId = next;
						if (next) try {
							modalHostManager.listeners.get(next)?.(true);
						} catch {}
					}
				};
			},
			claim(id) {
				if (modalHostManager.activeId !== id) {
					const prev = modalHostManager.activeId;
					modalHostManager.activeId = id;
					if (prev && prev !== id) try {
						modalHostManager.listeners.get(prev)?.(false);
					} catch {}
					try {
						modalHostManager.listeners.get(id)?.(true);
					} catch {}
				}
			}
		};
		function attachWheelBlock(el) {
			if (!el || typeof el.addEventListener !== "function") return () => {};
			const block = (e) => {
				e?.preventDefault?.();
			};
			el.addEventListener("wheel", block, { passive: false });
			el.addEventListener("touchmove", block, { passive: false });
			return () => {
				el.removeEventListener?.("wheel", block);
				el.removeEventListener?.("touchmove", block);
			};
		}
		const escapeHandlers = [];
		/** Register a higher-priority Escape consumer (e.g. an open dropdown inside the modal). */
		function registerEscapeHandler(close) {
			escapeHandlers.push(close);
			return () => {
				const idx = escapeHandlers.lastIndexOf(close);
				if (idx >= 0) escapeHandlers.splice(idx, 1);
			};
		}
		/** Generic full-screen console overlay: scrim + panel + header + scroll body. */
		function Modal({ heading, closeLabel, onClose, ariaLabelledby, children }) {
			const scrimRef = useRef(null);
			const headRef = useRef(null);
			useEffect$1(() => {
				const onKey = (e) => {
					if (e.key === "Escape") {
						if (e.defaultPrevented) return;
						e.preventDefault?.();
						e.stopPropagation();
						const top = escapeHandlers[escapeHandlers.length - 1];
						if (top) {
							top();
							return;
						}
						onClose();
					}
				};
				win$1.addEventListener?.("keydown", onKey, true);
				return () => win$1.removeEventListener?.("keydown", onKey, true);
			}, []);
			useEffect$1(() => {
				const offScrim = attachWheelBlock(scrimRef.current);
				const offHead = attachWheelBlock(headRef.current);
				return () => {
					offScrim();
					offHead();
				};
			}, []);
			return h$1("div", {
				className: "agy-modal-backdrop",
				onClick: (e) => {
					if (e.target === e.currentTarget) onClose();
				}
			}, h$1("div", {
				className: "agy-modal-scrim",
				"aria-hidden": true,
				ref: (el) => {
					scrimRef.current = el;
				},
				onClick: onClose
			}), h$1("div", {
				className: "agy-modal-panel",
				role: "dialog",
				"aria-modal": true,
				...ariaLabelledby ? { "aria-labelledby": ariaLabelledby } : {}
			}, h$1("div", {
				className: "agy-modal-head",
				ref: (el) => {
					headRef.current = el;
				},
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					padding: "14px 18px",
					boxSizing: "border-box",
					borderBottom: "1px solid var(--agy-border-card)",
					background: "var(--agy-bg-header)",
					color: "var(--agy-text-primary)"
				}
			}, heading, h$1("button", {
				type: "button",
				title: closeLabel,
				"aria-label": closeLabel,
				style: {
					background: "var(--agy-bg-btn)",
					border: "1px solid var(--agy-border-btn)",
					color: "var(--agy-text-btn)",
					cursor: "pointer",
					padding: "4px 8px",
					borderRadius: "6px",
					display: "inline-flex",
					alignItems: "center"
				},
				onClick: onClose
			}, uiIcon("x", 14, "var(--agy-text-btn)"))), h$1("div", {
				className: "agy-modal-body",
				style: {
					overflowY: "auto",
					overscrollBehavior: "contain",
					overflowAnchor: "none",
					padding: "0 14px 18px 14px",
					boxSizing: "border-box",
					flex: "1",
					minHeight: 0,
					background: "var(--agy-bg-panel)"
				}
			}, ...Array.isArray(children) ? children : [children])));
		}
		//#endregion
		//#region src/client/btw.ts
		const PLUGIN_BTW = "/plugins/agy-link/btw";
		const sessionStore = /* @__PURE__ */ new Map();
		function emptyView(sessionId) {
			return {
				sessionId,
				open: false,
				activeIndex: 0,
				threads: [],
				entries: [],
				revision: 0
			};
		}
		function getRecord(sessionId) {
			let rec = sessionStore.get(sessionId);
			if (!rec) {
				rec = {
					view: emptyView(sessionId),
					listeners: /* @__PURE__ */ new Set(),
					es: null,
					pollTimer: null,
					reconnectTimer: null,
					sseFailures: 0,
					retiredEpochs: /* @__PURE__ */ new Set(),
					dismissedAt: null
				};
				sessionStore.set(sessionId, rec);
			}
			return rec;
		}
		function btwStateOf(sessionId) {
			return sessionStore.get(sessionId)?.view ?? emptyView(sessionId);
		}
		function emitRecord(rec) {
			for (const fn of [...rec.listeners]) try {
				fn(rec.view);
			} catch {}
		}
		function publishBtwView(view) {
			const rec = getRecord(view.sessionId);
			if (view.epoch !== void 0 && rec.retiredEpochs.has(view.epoch)) return;
			if (rec.view.epoch !== void 0 && view.epoch !== void 0 && view.epoch !== rec.view.epoch) {
				rec.retiredEpochs.add(rec.view.epoch);
				rec.dismissedAt = null;
				rec.sseFailures = 0;
				closeTransport(rec);
			} else {
				if (rec.view.epoch === view.epoch && view.revision < rec.view.revision) return;
				if (rec.dismissedAt !== null && rec.dismissedAt.epoch === view.epoch) {
					if (view.revision <= rec.dismissedAt.revision && view.open) return;
					if (view.revision > rec.dismissedAt.revision || !view.open) rec.dismissedAt = null;
				}
			}
			rec.view = view;
			emitRecord(rec);
			syncConnection(view.sessionId, rec);
		}
		function closeTransport(rec) {
			if (rec.es) {
				try {
					rec.es.close();
				} catch {}
				rec.es = null;
			}
			if (rec.pollTimer !== null) {
				clearInterval(rec.pollTimer);
				rec.pollTimer = null;
			}
			if (rec.reconnectTimer !== null) {
				clearTimeout(rec.reconnectTimer);
				rec.reconnectTimer = null;
			}
		}
		const MAX_SSE_RECONNECTS = 3;
		const SSE_RECONNECT_MS = 15e3;
		function syncConnection(sessionId, rec) {
			const hasRunning = (rec.view.threads ?? []).some((th) => th.entries.some((e) => e.status === "running")) || rec.view.entries.some((e) => e.status === "running");
			if (!(rec.listeners.size > 0 && (rec.view.open || hasRunning))) {
				closeTransport(rec);
				return;
			}
			if (rec.es !== null && rec.es.readyState === 2) closeTransport(rec);
			if (rec.es !== null || rec.pollTimer !== null) return;
			const EventSourceCtor = globalThis.EventSource;
			if (typeof EventSourceCtor === "function") try {
				const es = new EventSourceCtor(`${base$1}${PLUGIN_BTW}/stream?session=${encodeURIComponent(sessionId)}`);
				es.addEventListener("state", (ev) => {
					rec.sseFailures = 0;
					if (typeof ev.data !== "string") return;
					try {
						const next = JSON.parse(ev.data);
						if (next && typeof next.sessionId === "string") publishBtwView(next);
					} catch {}
				});
				es.onerror = () => {
					closeTransport(rec);
					startPollFallback(sessionId, rec);
					if (rec.sseFailures < MAX_SSE_RECONNECTS && rec.listeners.size > 0) {
						rec.sseFailures += 1;
						rec.reconnectTimer = setTimeout(() => {
							rec.reconnectTimer = null;
							if (rec.listeners.size === 0) return;
							closeTransport(rec);
							syncConnection(sessionId, rec);
						}, SSE_RECONNECT_MS);
						rec.reconnectTimer.unref?.();
					}
				};
				rec.es = es;
				return;
			} catch {}
			startPollFallback(sessionId, rec);
		}
		function startPollFallback(sessionId, rec) {
			if (rec.pollTimer !== null || rec.listeners.size === 0) return;
			rec.pollTimer = setInterval(() => {
				refreshBtwState(sessionId);
			}, 600);
			rec.pollTimer.unref?.();
		}
		async function refreshBtwState(sessionId) {
			if (sessionId === "") return null;
			const res = await getJson(`${PLUGIN_BTW}/state?session=${encodeURIComponent(sessionId)}`);
			if (res?.ok && res.state) {
				publishBtwView(res.state);
				return res.state;
			}
			return null;
		}
		async function wakeBtwSession(sessionId) {
			if (sessionId === "") return;
			const rec = getRecord(sessionId);
			rec.dismissedAt = null;
			await refreshBtwState(sessionId);
		}
		async function dismissBtw(sessionId) {
			if (sessionId === "") return;
			const rec = getRecord(sessionId);
			rec.dismissedAt = {
				epoch: rec.view.epoch,
				revision: rec.view.revision
			};
			rec.view = {
				...rec.view,
				open: false
			};
			emitRecord(rec);
			closeTransport(rec);
			await postBtw("dismiss", {
				sessionId,
				open: false
			});
		}
		async function cancelBtw(sessionId) {
			if (sessionId === "") return;
			const rec = getRecord(sessionId);
			const res = await postJson(`${PLUGIN_BTW}/cancel`, { sessionId });
			if (res?.ok && res.state) {
				publishBtwView(res.state);
				return;
			}
			let changed = false;
			const abortRunning = (entry) => {
				if (entry.status !== "running") return entry;
				changed = true;
				return {
					...entry,
					status: "aborted"
				};
			};
			const entries = rec.view.entries.map(abortRunning);
			const threads = (rec.view.threads ?? []).map((th) => ({
				...th,
				entries: th.entries.map(abortRunning)
			}));
			if (changed) {
				rec.view = {
					...rec.view,
					threads,
					entries
				};
				emitRecord(rec);
				syncConnection(sessionId, rec);
			}
		}
		function subscribeBtwState(sessionId, listener) {
			const rec = getRecord(sessionId);
			rec.listeners.add(listener);
			syncConnection(sessionId, rec);
			return () => {
				rec.listeners.delete(listener);
				if (rec.listeners.size === 0) closeTransport(rec);
			};
		}
		function resetBtwStoreForTest() {
			for (const rec of sessionStore.values()) closeTransport(rec);
			sessionStore.clear();
		}
		async function postBtw(action, body) {
			const res = await postJson(`${PLUGIN_BTW}/${action}`, body);
			if (res?.ok && res.state) publishBtwView(res.state);
		}
		function resolvePropSessionId(props) {
			const direct = props?.sessionId;
			if (typeof direct === "string" && direct !== "") return direct;
			const sess = props?.session;
			if (typeof sess?.sessionId === "string" && sess.sessionId !== "") return sess.sessionId;
			if (typeof sess?.id === "string" && sess.id !== "") return sess.id;
			return "";
		}
		function BtwDock(props) {
			const sessionId = resolvePropSessionId(props);
			const t = props?.t;
			const [view, setView] = useState$1(() => btwStateOf(sessionId));
			useEffect$1(() => {
				if (sessionId === "") return;
				setView(btwStateOf(sessionId));
				const unsub = subscribeBtwState(sessionId, setView);
				refreshBtwState(sessionId);
				return unsub;
			}, [sessionId]);
			useEffect$1(() => {
				if (sessionId === "" || !view.open) return;
				const doc = win$1.document;
				if (!doc || typeof doc.addEventListener !== "function") return;
				const onKeyDown = (ev) => {
					if (ev.key !== "Escape" || ev.defaultPrevented) return;
					if (agyModalStore.open) return;
					if (doc.querySelector?.("[data-composer-overlay] > *")) return;
					const cur = btwStateOf(sessionId);
					if (!cur.open) return;
					const active = cur.entries[cur.activeIndex];
					ev.preventDefault?.();
					if (active?.status === "running") cancelBtw(sessionId);
					else dismissBtw(sessionId);
				};
				doc.addEventListener("keydown", onKeyDown);
				return () => {
					doc.removeEventListener?.("keydown", onKeyDown);
				};
			}, [sessionId, view.open]);
			if (sessionId === "" || !view.open) return null;
			return h$1(BtwCard, {
				view,
				...t !== void 0 ? { t } : {},
				onAsk: (question, opts) => {
					getRecord(sessionId).dismissedAt = null;
					postBtw("ask", {
						sessionId,
						question,
						followUp: opts.followUp,
						newThread: opts.newThread,
						...opts.threadId ? { threadId: opts.threadId } : {}
					});
				},
				onCancel: () => {
					cancelBtw(sessionId);
				},
				onDismiss: () => {
					dismissBtw(sessionId);
				},
				onNavigate: (index) => {
					getRecord(sessionId).dismissedAt = null;
					postBtw("dismiss", {
						sessionId,
						open: true,
						activeIndex: index
					});
				}
			});
		}
		/**
		* Suppress noisy GenericCommandCard rows for `/atw` in the main chat transcript:
		* the BtwDock card above the composer owns live streaming, tool steps, and
		* answers. Only surface an inline error line if a headless/sync run failed.
		*/
		function BtwCommandRow(props) {
			const outcome = props?.node?.outcome;
			if (outcome?.kind !== "error") return null;
			const text = typeof outcome.text === "string" && outcome.text !== "" ? outcome.text : translateOr("btw.failed", "Side question failed");
			return h$1("div", {
				className: "agy-btw-error",
				role: "alert"
			}, text);
		}
		function installBtwUi(ctx, localeNs) {
			injectBtwStyles();
			const disposers = [];
			try {
				const dockOff = ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
					name: "conversation.input.dock",
					id: "agy-btw",
					order: 15,
					locale: localeNs,
					inject: (sessionId) => ({ sessionId })
				}, BtwDock));
				if (typeof dockOff === "function") disposers.push(dockOff);
				const cmdViewOff = ctx.slots.inject("conversation.chat.commandview", () => ctx.slots.register({
					name: "conversation.chat.commandview",
					key: "atw",
					locale: localeNs
				}, BtwCommandRow));
				if (typeof cmdViewOff === "function") disposers.push(cmdViewOff);
			} catch (e) {
				console.warn("[dsh-agy-link] btw slots unavailable:", e);
			}
			try {
				const on = ctx.on;
				if (typeof on === "function") {
					const off = on.call(ctx, "command/executed", (sid, cmdName) => {
						if (cmdName === "atw" && typeof sid === "string" && sid !== "") wakeBtwSession(sid);
					});
					if (typeof off === "function") disposers.push(off);
				}
			} catch {}
			return () => {
				for (const off of disposers) try {
					off();
				} catch {}
				resetBtwStoreForTest();
				try {
					win$1.document?.getElementById?.(BTW_STYLE_ID)?.remove?.();
				} catch {}
			};
		}
		//#endregion
		//#region src/common/agy-slash-list.ts
		/** Top-level `a`-prefix commands that dispatch directly into the current DSH conversation. */
		const DIRECT_AGY_SLASH_COMMANDS = [
			"aplan",
			"agoal",
			"agrill",
			"aboost",
			"aswarm",
			"ateamwork",
			"aschedule",
			"abrowser",
			"acmd"
		];
		//#endregion
		//#region src/client/slash-commands.ts
		function AgySlashCommandRow(props) {
			const outcome = props?.node?.outcome;
			if (outcome?.kind === "error") {
				const text = typeof outcome.text === "string" && outcome.text !== "" ? outcome.text : translateOr("common.error", "Command failed");
				return h$1("div", {
					className: "agy-btw-error",
					role: "alert"
				}, text);
			}
			if (typeof outcome?.text === "string" && outcome.text.trim() !== "") return h$1("div", {
				className: "agy-slash-result",
				style: {
					whiteSpace: "pre-wrap",
					fontSize: "13px",
					lineHeight: 1.5
				}
			}, outcome.text);
			return null;
		}
		function installAgySlashUi(ctx, localeNs) {
			const disposers = [];
			for (const key of DIRECT_AGY_SLASH_COMMANDS) try {
				const off = ctx.slots.inject("conversation.chat.commandview", () => ctx.slots.register({
					name: "conversation.chat.commandview",
					key,
					locale: localeNs
				}, AgySlashCommandRow));
				if (typeof off === "function") disposers.push(off);
			} catch {}
			return () => {
				for (const off of disposers) try {
					off();
				} catch {}
			};
		}
		//#endregion
		//#region src/common/compaction.ts
		/** Format a raw token count into human-friendly string like 128.5k, 14.2k, 1.2M, 500. */
		function formatTokenCount(tokens) {
			if (typeof tokens !== "number" || !Number.isFinite(tokens) || tokens <= 0) return "0";
			if (tokens >= 1e6) return `${(tokens / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
			if (tokens >= 1e3) return `${(tokens / 1e3).toFixed(1).replace(/\.0$/, "")}k`;
			return String(Math.round(tokens));
		}
		/** Calculate percentage reduction, e.g. "-89%". */
		function calcTokenReduction(before, after) {
			if (before <= 0 || after >= before) return "-0%";
			return `-${Math.round((before - after) / before * 100)}%`;
		}
		/** Format the summary string, e.g. "128.5k → 14.2k tokens (-89%)". */
		function formatCompactionSummary(before, after) {
			return `${formatTokenCount(before)} → ${formatTokenCount(after)} tokens (${calcTokenReduction(before, after)})`;
		}
		//#endregion
		//#region src/client/compaction.ts
		const COMPACTION_CSS = `
.agy-compaction-row {
  --dsh-compaction-header-height: calc(24px + var(--dsh-content-font-delta, 0px));
  padding: 2px 0;
  margin: 6px 0;
  font-family: inherit;
}

.agy-compaction-button {
  width: 100%;
  height: var(--dsh-compaction-header-height);
  border-radius: var(--dsw-radius-sm, 4px);
  min-width: 0;
  color: var(--dsw-alias-label-tertiary, #888);
  font: inherit;
  font-size: var(--dsh-content-font-size-secondary, 12px);
  text-align: left;
  background: transparent;
  border: none;
  align-items: center;
  padding: 0 4px;
  transition: color 0.1s ease, background 0.1s ease;
  display: flex;
  cursor: pointer;
  box-sizing: border-box;
}

.agy-compaction-button:hover {
  color: var(--dsw-alias-label-secondary, #ccc);
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.08));
}

.agy-compaction-row[data-state="expanded"] .agy-compaction-button {
  position: sticky;
  top: 0;
  z-index: 7;
  background: var(--dsw-alias-bg-base, #1e1e1e);
  border-radius: 0;
}

.agy-compaction-leading {
  width: calc(16px + var(--dsh-content-font-delta, 0px));
  height: calc(16px + var(--dsh-content-font-delta, 0px));
  color: inherit;
  flex: none;
  place-items: center;
  margin-right: 6px;
  display: inline-grid;
}

.agy-compaction-leading svg {
  width: calc(14px + var(--dsh-content-font-delta, 0px));
  height: calc(14px + var(--dsh-content-font-delta, 0px));
}

.agy-compaction-icon-context,
.agy-compaction-icon-chevron {
  grid-area: 1/1;
  justify-content: center;
  align-items: center;
  display: inline-flex;
  transition: opacity 0.12s ease, transform 0.12s ease;
}

.agy-compaction-icon-chevron {
  opacity: 0;
}

.agy-compaction-button:hover .agy-compaction-icon-context {
  opacity: 0;
}

.agy-compaction-button:hover .agy-compaction-icon-chevron {
  opacity: 1;
}

.agy-compaction-row[data-state="expanded"] .agy-compaction-icon-context {
  opacity: 0;
}

.agy-compaction-row[data-state="expanded"] .agy-compaction-icon-chevron {
  opacity: 1;
  transform: rotate(90deg);
}

.agy-compaction-title {
  font-weight: 500;
  color: var(--dsw-alias-label-secondary, #aaa);
}

.agy-compaction-sep {
  margin: 0 6px;
  color: var(--dsw-alias-label-tertiary, #666);
}

.agy-compaction-summary {
  color: var(--dsw-alias-label-tertiary, #888);
  font-size: var(--dsh-content-font-size-secondary, 12px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.agy-compaction-body {
  padding: 10px 14px;
  margin-top: 4px;
  border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-alias-bg-l1, rgba(127, 127, 127, 0.05));
  border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.15));
  color: var(--dsw-alias-label-secondary, #ccc);
  font-size: 13px;
  line-height: 1.6;
}

.agy-compaction-metrics-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.15));
  font-size: 12px;
}

.agy-metric-item {
  color: var(--dsw-alias-label-secondary, #bbb);
}

.agy-metric-arrow {
  color: var(--dsw-alias-label-tertiary, #666);
  font-weight: 600;
}

.agy-metric-badge {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 11px;
}

.agy-compaction-summary-text {
  white-space: pre-wrap;
  word-break: break-word;
}
`;
		function injectStyles() {
			if (typeof document === "undefined") return;
			const styleId = "dsh-agy-link-compaction-css";
			if (document.getElementById(styleId) === null) {
				const st = document.createElement("style");
				st.id = styleId;
				st.textContent = COMPACTION_CSS;
				const host = document.head ?? document.documentElement;
				if (host) host.appendChild(st);
			}
		}
		/**
		* Card title, from the plugin's locale binding.
		*
		* `document.documentElement.lang` used to be consulted here as a shortcut, but it
		* is DSH's page language rather than this plugin's locale, and it made the copy
		* disagree with every other surface when the two differed. The binding is the
		* authority; hosts without one get the English default (issue #153).
		*/
		function getCompactionTitle() {
			return translateOr("compaction.contextCompacted", "Context compacted");
		}
		function buildCompactionRow(notice) {
			const { beforeTokens, afterTokens, summary = "" } = notice;
			const summaryLabel = formatCompactionSummary(beforeTokens, afterTokens);
			const reductionLabel = calcTokenReduction(beforeTokens, afterTokens);
			const titleText = getCompactionTitle();
			const row = document.createElement("div");
			row.className = "agy-compaction-row";
			row.setAttribute("data-state", "collapsed");
			const button = document.createElement("button");
			button.type = "button";
			button.className = "agy-compaction-button";
			button.setAttribute("aria-expanded", "false");
			button.innerHTML = `
    <span class="agy-compaction-leading" aria-hidden="true">
      <svg class="agy-compaction-icon-context" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="4" width="18" height="16" rx="2"></rect>
        <line x1="7" y1="8" x2="17" y2="8"></line>
        <line x1="7" y1="12" x2="13" y2="12"></line>
        <line x1="7" y1="16" x2="11" y2="16"></line>
      </svg>
      <svg class="agy-compaction-icon-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 5l7 7-7 7"></path>
      </svg>
    </span>
    <span class="agy-compaction-title">${titleText}</span>
    <span class="agy-compaction-sep" aria-hidden="true">·</span>
    <span class="agy-compaction-summary">${summaryLabel}</span>
  `;
			const body = document.createElement("div");
			body.className = "agy-compaction-body";
			body.style.display = "none";
			const metricsBar = document.createElement("div");
			metricsBar.className = "agy-compaction-metrics-bar";
			metricsBar.innerHTML = `
    <span class="agy-metric-item"><strong>压缩前:</strong> ${formatTokenCount(beforeTokens)} tokens</span>
    <span class="agy-metric-arrow">→</span>
    <span class="agy-metric-item"><strong>压缩后:</strong> ${formatTokenCount(afterTokens)} tokens</span>
    <span class="agy-metric-badge">${reductionLabel}</span>
  `;
			body.appendChild(metricsBar);
			if (summary.trim() !== "") {
				const summaryContent = document.createElement("div");
				summaryContent.className = "agy-compaction-summary-text";
				summaryContent.textContent = summary;
				body.appendChild(summaryContent);
			}
			button.addEventListener("click", (e) => {
				e.stopPropagation();
				const isExpanded = row.getAttribute("data-state") === "expanded";
				const nextState = isExpanded ? "collapsed" : "expanded";
				row.setAttribute("data-state", nextState);
				button.setAttribute("aria-expanded", String(!isExpanded));
				body.style.display = isExpanded ? "none" : "block";
			});
			row.appendChild(button);
			row.appendChild(body);
			return row;
		}
		/**
		* Scan DOM for compaction markers and transform them into
		* the interactive DeepSeek-like Compaction Card.
		*/
		function scanAndEnhanceCompactionCards(root = document) {
			if (typeof document === "undefined") return;
			if (isInteractionLocked()) return;
			const anchors = root.querySelectorAll("a[href*=\"#agy-compaction\"]:not([data-agy-compaction-rendered=\"true\"])");
			for (const anchor of Array.from(anchors)) {
				anchor.setAttribute("data-agy-compaction-rendered", "true");
				const href = anchor.getAttribute("href") || "";
				const qIdx = href.indexOf("?");
				const queryStr = qIdx >= 0 ? href.slice(qIdx + 1) : "";
				const params = new URLSearchParams(queryStr);
				const beforeTokens = parseInt(params.get("before") || "0", 10);
				const afterTokens = parseInt(params.get("after") || "0", 10);
				const items = parseInt(params.get("items") || "0", 10);
				let summary = "";
				const rawSummary = params.get("summary");
				if (rawSummary) try {
					summary = decodeURIComponent(rawSummary);
				} catch {
					summary = "";
				}
				const container = document.createElement("div");
				container.className = "agy-compaction-card";
				container.setAttribute("data-agy-compaction-rendered", "true");
				const row = buildCompactionRow({
					beforeTokens,
					afterTokens,
					items,
					summary
				});
				container.appendChild(row);
				let targetNode = anchor;
				if (targetNode.parentElement && targetNode.parentElement.tagName.toLowerCase() === "p") targetNode = targetNode.parentElement;
				if (targetNode.parentElement && targetNode.parentElement.tagName.toLowerCase() === "blockquote") targetNode = targetNode.parentElement;
				if (typeof targetNode.replaceWith === "function") targetNode.replaceWith(container);
				else if (targetNode.parentNode) targetNode.parentNode.replaceChild(container, targetNode);
			}
			const cards = root.querySelectorAll(".agy-compaction-card:not([data-agy-compaction-rendered=\"true\"])");
			for (const card of Array.from(cards)) {
				card.setAttribute("data-agy-compaction-rendered", "true");
				const beforeTokens = parseInt(card.dataset.before || "0", 10);
				const afterTokens = parseInt(card.dataset.after || "0", 10);
				const items = parseInt(card.dataset.items || "0", 10);
				let summary = "";
				if (card.dataset.summary) try {
					summary = decodeURIComponent(card.dataset.summary);
				} catch {
					summary = "";
				}
				const row = buildCompactionRow({
					beforeTokens,
					afterTokens,
					items,
					summary
				});
				card.replaceChildren(row);
			}
			const paragraphs = root.querySelectorAll("p:not([data-agy-compaction-scanned=\"true\"]):not([data-agy-compaction-rendered=\"true\"])");
			for (const p of Array.from(paragraphs)) {
				if (typeof p.closest === "function" && p.closest(".agy-modal-backdrop, .agy-console, .agy-compaction-card") !== null) {
					p.setAttribute("data-agy-compaction-scanned", "true");
					continue;
				}
				const text = p.textContent || "";
				if (!text.includes("class=\"agy-compaction-card\"") && !text.includes("agy-compaction-card")) {
					p.setAttribute("data-agy-compaction-scanned", "true");
					continue;
				}
				p.setAttribute("data-agy-compaction-rendered", "true");
				const beforeMatch = /data-before="(\d+)"/.exec(text);
				const afterMatch = /data-after="(\d+)"/.exec(text);
				const itemsMatch = /data-items="(\d+)"/.exec(text);
				const summaryMatch = /data-summary="([^"]*)"/.exec(text);
				const beforeTokens = beforeMatch ? parseInt(beforeMatch[1] || "0", 10) : 0;
				const afterTokens = afterMatch ? parseInt(afterMatch[1] || "0", 10) : 0;
				const items = itemsMatch ? parseInt(itemsMatch[1] || "0", 10) : 0;
				let summary = "";
				if (summaryMatch && summaryMatch[1]) try {
					summary = decodeURIComponent(summaryMatch[1]);
				} catch {
					summary = "";
				}
				const container = document.createElement("div");
				container.className = "agy-compaction-card";
				container.setAttribute("data-agy-compaction-rendered", "true");
				const row = buildCompactionRow({
					beforeTokens,
					afterTokens,
					items,
					summary
				});
				container.appendChild(row);
				let next = p.nextElementSibling;
				while (next) {
					const sib = next;
					const sibTag = sib.tagName ? sib.tagName.toLowerCase() : "";
					const sibText = (sib.textContent || "").trim();
					if (sibTag === "blockquote" || sibTag === "p" && (sibText === "</div>" || sibText === "")) {
						next = sib.nextElementSibling;
						if (typeof sib.remove === "function") sib.remove();
						else if (sib.parentNode) sib.parentNode.removeChild(sib);
					} else break;
				}
				if (typeof p.replaceWith === "function") p.replaceWith(container);
				else if (p.parentNode) p.parentNode.replaceChild(container, p);
			}
		}
		let compactionDispose = null;
		let compactionScanTimer = null;
		let unbindCompactionSettle = null;
		function scheduleCompactionScan(delayMs = 100) {
			if (isInteractionLocked()) return;
			if (compactionScanTimer !== null) return;
			compactionScanTimer = setTimeout(() => {
				compactionScanTimer = null;
				if (isInteractionLocked()) return;
				scanAndEnhanceCompactionCards();
			}, delayMs);
		}
		function installCompactionCard() {
			if (typeof window === "undefined" || typeof document === "undefined") return () => {};
			compactionDispose?.();
			injectStyles();
			const unbindBody = observeBodyMutations(() => scheduleCompactionScan(100), () => scanAndEnhanceCompactionCards());
			unbindCompactionSettle = onScrollSettle(() => {
				scheduleCompactionScan(240);
			});
			const dispose = () => {
				unbindBody();
				if (compactionScanTimer !== null) {
					clearTimeout(compactionScanTimer);
					compactionScanTimer = null;
				}
				unbindCompactionSettle?.();
				unbindCompactionSettle = null;
				if (compactionDispose === dispose) compactionDispose = null;
			};
			compactionDispose = dispose;
			return dispose;
		}
		//#endregion
		//#region src/client/global-css.ts
		const GLOBAL_CSS = `
.agy-modal-backdrop {
	position: fixed;
	inset: 0;
	z-index: 9999;
	background: var(--agy-modal-backdrop);
	/* NO full-screen backdrop blur here. Filtering the whole viewport forces
	   Chromium/Electron to re-sample the page every frame while anything behind
	   it moves (scroll, streaming, animations) — the recurring "打开控制台后滚动
	   闪屏" root cause. The rgba dim below is stable and flicker-free. */
	overscroll-behavior: contain;
	display: flex;
	align-items: flex-start;
	justify-content: center;
	padding: clamp(20px, 6vh, 48px) 16px 20px;
	box-sizing: border-box;
}
/* Full-bleed sibling scrim behind .agy-modal-panel so non-passive wheel/touch
   isolation lives off any ancestor of .agy-modal-body, keeping GPU compositor
   scrolling active inside the console list. */
.agy-modal-scrim {
	position: absolute;
	inset: 0;
	z-index: 0;
}
/* While the console is open, freeze the conversation scroller behind it so
   nothing moves/reflows under the fixed overlay. scrollbar-gutter:stable on the
   host scroller keeps the width from jumping when overflow flips to hidden. */
html.agy-modal-open [data-conversation-scroll] {
	overflow: hidden !important;
	overscroll-behavior: contain;
}
/* Belt for the shell itself: if the host page (or a shell wrapper) is the thing
   that scrolls, locking only the conversation scroller leaves a scroller free
   behind the overlay. The wheel/touch blocker on the scrim + header handles the
   pointer; this makes the intent explicit for any element following document. */
html.agy-modal-open,
html.agy-modal-open body {
	overflow: hidden !important;
	overscroll-behavior: none;
}
.agy-modal-panel {
	position: relative;
	z-index: 1;
	width: 100%;
	max-width: 640px;
	max-height: min(820px, calc(100vh - 68px));
	box-sizing: border-box;
	background: var(--agy-bg-panel);
	border: 1px solid var(--agy-border-card);
	border-radius: 14px;
	box-shadow: var(--agy-shadow-modal);
	display: flex;
	flex-direction: column;
	overflow: hidden;
	color: var(--agy-text-primary);
	font-family: var(--agy-font-family);
	/* NO compositing hints here (2026-11-04, "滚动还是频繁闪屏"):
	   contain: content implies PAINT containment, and paint containment on an
	   ancestor of a scrolling subtree is the classic Chromium flicker trap — the
	   backing layer is dropped and rebuilt while the body scrolls, so the panel
	   blinks over the translucent backdrop. A forced translateZ(0) layer makes
	   it worse (big fixed layer + shadow re-composited per frame). A 640px panel
	   needs neither hint; plain overflow: hidden already clips it. */
}
.agy-modal-body { scrollbar-gutter: stable both-edges; overflow-anchor: none; box-sizing: border-box; }
/* While a scroll gesture is in flight (scroll-guard toggles html.agy-scrolling
   only when a console/overlay is open), pause every animated/transitioned class
   inside the console panel/body WITHOUT a universal '*' selector, avoiding
   whole-subtree style invalidation on every scroll start/pause. */
html.agy-scrolling :is(.agy-modal-panel, .agy-console) :is(.agy-spinner, .agy-shimmer-track::after, .agy-progress-fill, .agy-card-hover, .agy-btn, .agy-toggle, .agy-pulse-dot) {
	animation-play-state: paused !important;
	transition: none !important;
}


@keyframes agy-spin {
	0% { transform: rotate(0deg); }
	100% { transform: rotate(360deg); }
}

:root, body {
	--agy-font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif);
	--agy-bg-panel: var(--dsw-alias-bg-layer-2, #ffffff);
	--agy-bg-card: var(--dsw-alias-bg-layer-2, #ffffff);
	--agy-bg-card-primary: #f0f7ff;
	--agy-bg-header: var(--dsw-alias-bg-layer-1, #f8fafc);
	--agy-bg-box: var(--dsw-alias-bg-layer-1, #f8fafc);
	--agy-bg-subbox: var(--dsw-alias-bg-layer-3, #f1f5f9);
	--agy-bg-input: var(--dsw-alias-bg-layer-1, #ffffff);
	--agy-bg-btn: var(--dsw-alias-bg-layer-3, #f1f5f9);
	--agy-bg-btn-hover: var(--dsw-alias-interactive-bg-hover, #e2e8f0);
	--agy-bg-btn-primary: var(--dsw-alias-state-business-primary, #2563eb);
	--agy-bg-progress-track: #e2e8f0;

	--agy-border-card: var(--dsw-alias-border-l2, #e2e8f0);
	--agy-border-card-primary: #3b82f6;
	--agy-border-box: var(--dsw-alias-border-l1, #e2e8f0);
	--agy-border-subbox: var(--dsw-alias-border-l2, #cbd5e1);
	--agy-border-input: var(--dsw-alias-border-l2, #cbd5e1);
	--agy-border-input-focus: var(--dsw-alias-state-business-primary, #2563eb);
	--agy-border-btn: var(--dsw-alias-border-l2, #cbd5e1);
	--agy-border-btn-primary: #2563eb;
	--agy-border-divider: var(--dsw-alias-border-l2, #e2e8f0);

	--agy-text-primary: var(--dsw-alias-label-primary, #0f172a);
	--agy-text-secondary: var(--dsw-alias-label-secondary, #334155);
	--agy-text-tertiary: var(--dsw-alias-label-tertiary, #64748b);
	--agy-text-muted: var(--dsw-alias-label-caption, #94a3b8);
	--agy-text-btn: var(--dsw-alias-label-primary, #0f172a);
	--agy-text-btn-primary: #ffffff;
	--agy-text-window-label: #2563eb;

	/* Account & indicator status tokens */
	--agy-status-ok: #10b981;
	--agy-status-warn: #f59e0b;
	--agy-status-err: #ef4444;
	--agy-status-muted: #64748b;
	--agy-status-warm: #f97316;
	--agy-auth-review-text: #b45309;
	--agy-auth-review-border: #fcd34d;
	--agy-auth-review-bg: rgba(245, 158, 11, 0.14);
	--agy-auth-err-border: #fca5a5;

	--agy-shadow-card: 0 1px 3px rgba(0, 0, 0, 0.05);
	--agy-shadow-card-hover: 0 4px 12px rgba(0, 0, 0, 0.08);
	--agy-shadow-card-primary: inset 0 0 0 1px #3b82f6, 0 4px 12px rgba(37, 99, 235, 0.12);
	--agy-shadow-modal: 0 20px 50px rgba(0, 0, 0, 0.18);
	--agy-modal-backdrop: rgba(15, 23, 42, 0.5);

	/* Badges */
	--agy-badge-primary-bg: #dbeafe;
	--agy-badge-primary-text: #1e40af;
	--agy-badge-primary-border: #60a5fa;

	--agy-badge-tag-bg: #f1f5f9;
	--agy-badge-tag-text: #334155;
	--agy-badge-tag-border: #cbd5e1;

	--agy-badge-email-bg: #eff6ff;
	--agy-badge-email-text: #1d4ed8;
	--agy-badge-email-border: #bfdbfe;

	--agy-badge-proxy-bg: #ecfdf5;
	--agy-badge-proxy-text: #047857;
	--agy-badge-proxy-border: #a7f3d0;

	--agy-badge-ready-bg: #ecfdf5;
	--agy-badge-ready-text: #047857;
	--agy-badge-ready-border: #a7f3d0;

	--agy-badge-unready-bg: #eff6ff;
	--agy-badge-unready-text: #1d4ed8;
	--agy-badge-unready-border: #bfdbfe;

	/* Quota status pills */
	--agy-quota-high-bg: #ecfdf5;
	--agy-quota-high-text: #047857;
	--agy-quota-high-border: #a7f3d0;
	--agy-quota-med-bg: #fffbeb;
	--agy-quota-med-text: #b45309;
	--agy-quota-med-border: #fde68a;
	--agy-quota-low-bg: #fef2f2;
	--agy-quota-low-text: #b91c1c;
	--agy-quota-low-border: #fecaca;
	--agy-quota-none-bg: #f1f5f9;
	--agy-quota-none-text: #64748b;
	--agy-quota-none-border: #cbd5e1;

	/* Danger button */
	--agy-danger-bg: #fef2f2;
	--agy-danger-text: #b91c1c;
	--agy-danger-border: #fecaca;
	--agy-danger-hover-bg: #fee2e2;

	/* Warning banner */
	--agy-warn-bg: #fffbeb;
	--agy-warn-text: #92400e;
	--agy-warn-border: #fcd34d;
	--agy-warn-btn-bg: #fef3c7;
	--agy-warn-btn-text: #92400e;
	--agy-warn-btn-border: #f59e0b;

	/* Toast notices */
	--agy-toast-success-bg: #ecfdf5;
	--agy-toast-success-text: #065f46;
	--agy-toast-success-border: #6ee7b7;
	--agy-toast-info-bg: #eff6ff;
	--agy-toast-info-text: #1e40af;
	--agy-toast-info-border: #93c5fd;
	--agy-toast-warn-bg: #fffbeb;
	--agy-toast-warn-text: #92400e;
	--agy-toast-warn-border: #fcd34d;
	--agy-toast-error-bg: #fef2f2;
	--agy-toast-error-text: #991b1b;
	--agy-toast-error-border: #fca5a5;

	/* Auth Modal / Box */
	--agy-auth-box-bg: #f0f7ff;
	--agy-auth-box-border: #3b82f6;

	/* Segment control */
	--agy-seg-group-bg: #e2e8f0;
	--agy-seg-group-border: #cbd5e1;
	--agy-seg-btn-text: #475569;
	--agy-seg-btn-active-bg: var(--dsw-alias-state-business-primary, #2563eb);
	--agy-seg-btn-active-text: #ffffff;
	--agy-seg-danger-bg: #dc2626;
	--agy-seg-danger-text: #ffffff;
	--agy-seg-danger-border: #b91c1c;
}

body[data-ds-dark-theme],
body.dark,
[data-theme="dark"] {
	--agy-bg-panel: var(--dsw-alias-bg-layer-2, #0f172a);
	--agy-bg-card: var(--dsw-alias-bg-layer-2, #1e293b);
	--agy-bg-card-primary: #111d33;
	--agy-bg-header: var(--dsw-alias-bg-layer-1, #1e293b);
	--agy-bg-box: var(--dsw-alias-bg-layer-1, #0f172a);
	--agy-bg-subbox: var(--dsw-alias-bg-layer-3, #090d16);
	--agy-bg-input: var(--dsw-alias-bg-layer-3, #090d16);
	--agy-bg-btn: var(--dsw-alias-bg-layer-3, #334155);
	--agy-bg-btn-hover: var(--dsw-alias-interactive-bg-hover, #475569);
	--agy-bg-btn-primary: var(--dsw-alias-state-business-primary, #2563eb);
	--agy-bg-progress-track: #1e293b;

	--agy-border-card: var(--dsw-alias-border-l2, #334155);
	--agy-border-card-primary: #3b82f6;
	--agy-border-box: var(--dsw-alias-border-l1, #1e293b);
	--agy-border-subbox: var(--dsw-alias-border-l2, #334155);
	--agy-border-input: var(--dsw-alias-border-l2, #334155);
	--agy-border-input-focus: #3b82f6;
	--agy-border-btn: var(--dsw-alias-border-l2, #475569);
	--agy-border-btn-primary: #3b82f6;
	--agy-border-divider: var(--dsw-alias-border-l2, #334155);

	--agy-text-primary: var(--dsw-alias-label-primary, #f8fafc);
	--agy-text-secondary: var(--dsw-alias-label-secondary, #cbd5e1);
	--agy-text-tertiary: var(--dsw-alias-label-tertiary, #94a3b8);
	--agy-text-muted: var(--dsw-alias-label-caption, #64748b);
	--agy-text-btn: var(--dsw-alias-label-primary, #ffffff);
	--agy-text-btn-primary: #ffffff;
	--agy-text-window-label: #93c5fd;

	/* Account & indicator status tokens */
	--agy-status-ok: #34d399;
	--agy-status-warn: #fbbf24;
	--agy-status-err: #f87171;
	--agy-status-muted: #94a3b8;
	--agy-status-warm: #fb923c;
	--agy-auth-review-text: #fde68a;
	--agy-auth-review-border: #d97706;
	--agy-auth-review-bg: rgba(245, 158, 11, 0.18);
	--agy-auth-err-border: #ef4444;

	--agy-shadow-card: 0 2px 8px rgba(0, 0, 0, 0.3);
	--agy-shadow-card-hover: 0 6px 16px rgba(0, 0, 0, 0.4);
	--agy-shadow-card-primary: inset 0 0 0 1px #3b82f6, 0 0 14px rgba(59, 130, 246, 0.24);
	--agy-shadow-modal: 0 25px 60px rgba(0, 0, 0, 0.8);
	--agy-modal-backdrop: rgba(0, 0, 0, 0.75);

	/* Badges */
	--agy-badge-primary-bg: #1e3a8a;
	--agy-badge-primary-text: #93c5fd;
	--agy-badge-primary-border: #3b82f6;

	--agy-badge-tag-bg: #0f172a;
	--agy-badge-tag-text: #cbd5e1;
	--agy-badge-tag-border: #334155;

	--agy-badge-email-bg: #1e293b;
	--agy-badge-email-text: #93c5fd;
	--agy-badge-email-border: #3b82f6;

	--agy-badge-proxy-bg: #064e3b;
	--agy-badge-proxy-text: #6ee7b7;
	--agy-badge-proxy-border: #059669;

	--agy-badge-ready-bg: rgba(16, 185, 129, 0.15);
	--agy-badge-ready-text: #34d399;
	--agy-badge-ready-border: rgba(16, 185, 129, 0.35);

	--agy-badge-unready-bg: rgba(59, 130, 246, 0.15);
	--agy-badge-unready-text: #93c5fd;
	--agy-badge-unready-border: rgba(59, 130, 246, 0.35);

	/* Quota status pills */
	--agy-quota-high-bg: #064e3b;
	--agy-quota-high-text: #6ee7b7;
	--agy-quota-high-border: #059669;
	--agy-quota-med-bg: #451a03;
	--agy-quota-med-text: #fde68a;
	--agy-quota-med-border: #d97706;
	--agy-quota-low-bg: #450a0a;
	--agy-quota-low-text: #fca5a5;
	--agy-quota-low-border: #dc2626;
	--agy-quota-none-bg: #1e293b;
	--agy-quota-none-text: #94a3b8;
	--agy-quota-none-border: #475569;

	/* Danger button */
	--agy-danger-bg: #450a0a;
	--agy-danger-text: #fca5a5;
	--agy-danger-border: #ef4444;
	--agy-danger-hover-bg: #5f1313;

	/* Warning banner */
	--agy-warn-bg: #451a03;
	--agy-warn-text: #fde68a;
	--agy-warn-border: #d97706;
	--agy-warn-btn-bg: #78350f;
	--agy-warn-btn-text: #fde68a;
	--agy-warn-btn-border: #d97706;

	/* Toast notices */
	--agy-toast-success-bg: #064e3b;
	--agy-toast-success-text: #6ee7b7;
	--agy-toast-success-border: #059669;
	--agy-toast-info-bg: #1e3a8a;
	--agy-toast-info-text: #93c5fd;
	--agy-toast-info-border: #3b82f6;
	--agy-toast-warn-bg: #451a03;
	--agy-toast-warn-text: #fde68a;
	--agy-toast-warn-border: #d97706;
	--agy-toast-error-bg: #450a0a;
	--agy-toast-error-text: #fca5a5;
	--agy-toast-error-border: #dc2626;

	/* Auth Modal / Box */
	--agy-auth-box-bg: #0f223a;
	--agy-auth-box-border: #3b82f6;

	/* Segment control */
	--agy-seg-group-bg: #090d16;
	--agy-seg-group-border: #334155;
	--agy-seg-btn-text: #94a3b8;
	--agy-seg-btn-active-bg: var(--dsw-alias-state-business-primary, #2563eb);
	--agy-seg-btn-active-text: #ffffff;
	--agy-seg-danger-bg: #7f1d1d;
	--agy-seg-danger-text: #fca5a5;
	--agy-seg-danger-border: #ef4444;
}

.agy-spinner {
	display: inline-block;
	width: 11px;
	height: 11px;
	border: 1.5px solid currentColor;
	border-top-color: transparent;
	border-radius: 50%;
	animation: agy-spin 0.75s linear infinite;
	vertical-align: middle;
	margin-right: 4px;
	flex-shrink: 0;
	box-sizing: border-box;
}
.agy-btn > .agy-spinner {
	margin-right: 0;
}
.agy-pulse-dot {
	display: inline-block;
	width: 8px;
	height: 8px;
	border-radius: 50%;
}
.agy-card-hover {
	contain: layout style;
	transition: border-color 0.12s ease;
}
html:not(.agy-scrolling) .agy-card-hover:hover {
	border-color: var(--agy-border-card-primary, #3b82f6) !important;
}

.agy-btn {
	transition: background 0.12s ease, border-color 0.12s ease, color 0.12s ease, opacity 0.12s ease;
	user-select: none;
}
.agy-btn:hover:not(:disabled) {
	opacity: 0.9;
}
.agy-btn:active:not(:disabled) {
	opacity: 0.78;
}

.agy-progress-fill {
	transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes agy-shimmer {
	0% { background-position: 200% 0; }
	100% { background-position: -200% 0; }
}
.agy-shimmer-track {
	position: relative;
	overflow: hidden;
	/* No contain: paint / transform: translateZ(0) / isolation: isolate here:
	   forcing GPU layer promotion on quota tracks inside a scrolling settings
	   menu/modal triggers Chromium/Electron backing-layer drop flicker. */
}
.agy-shimmer-track::after {
	content: '';
	position: absolute;
	top: 0; left: 0; right: 0; bottom: 0;
	background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.22) 50%, transparent 100%);
	background-size: 200% 100%;
	/* Paint-only background-position sweep avoids per-bar GPU transform layer
	   promotion/teardown during quota refreshes and page scrolls; also no
	   will-change: transform so no idle compositor layer is pinned. */
	animation: agy-shimmer 1.8s infinite ease-in-out;
	pointer-events: none;
}
.agy-console {
	max-width: 100%;
	box-sizing: border-box;
	overflow-x: clip;
	overflow-clip-margin: 10px;
	overflow-anchor: none;
	padding: 0 4px 4px 4px;
}
.agy-console *, .agy-console *::before, .agy-console *::after {
	box-sizing: border-box;
}
/* Settings row: label absorbs squeeze with ellipsis; right controls wrap before overflowing. */
.agy-row { min-width: 0; }
.agy-row > :first-child { min-width: 0; overflow: hidden; }
.agy-row > :last-child { max-width: 100%; }

.agy-submodel-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 4px 8px;
	font-size: 11px;
	border-radius: 5px;
	background: var(--agy-bg-subbox);
	border: 1px solid var(--agy-border-box);
	margin: 2px 0;
	color: var(--agy-text-primary);
}

/* Native dropdowns: the closed control carries inline colours, but the popup
   list follows color-scheme, so mirror the shell theme here too. */
select.agy-select { color-scheme: light; }
body[data-ds-dark-theme] select.agy-select { color-scheme: dark; }


.agy-account-grid {
	display: grid;
	grid-template-columns: 1fr;
	gap: 8px;
	width: 100%;
	min-width: 0;
	box-sizing: border-box;
}
.agy-account-grid > .agy-card-hover {
	margin-bottom: 0 !important;
	width: 100%;
	min-width: 0;
	box-sizing: border-box;
}
.agy-card-hover:has(.agy-overflow-menu) {
	position: relative;
	z-index: 25;
	contain: style;
}
.agy-console-tabs-wrap {
	position: sticky;
	top: 0;
	z-index: 15;
	background: var(--agy-bg-panel);
	padding: 12px 0 10px 0;
	margin: 0 0 6px 0;
}
.agy-console-tabs {
	position: sticky;
	top: 0;
	z-index: 6;
}
.agy-toolbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	flex-wrap: wrap;
	min-width: 0;
}
.agy-card-email {
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.agy-overflow-wrap {
	position: relative;
	display: inline-flex;
	flex-shrink: 0;
}
.agy-overflow-menu {
	position: absolute;
	right: 0;
	top: calc(100% + 4px);
	z-index: 30;
	min-width: 172px;
	max-width: calc(100vw - 24px);
	background: var(--agy-bg-panel);
	border: 1px solid var(--agy-border-card);
	border-radius: 8px;
	box-shadow: var(--agy-shadow-modal);
	padding: 4px;
	display: flex;
	flex-direction: column;
	gap: 2px;
}
.agy-overflow-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	width: 100%;
	border: none;
	background: transparent;
	color: var(--agy-text-primary);
	font-size: 12px;
	font-weight: 500;
	text-align: left;
	padding: 6px 8px;
	border-radius: 5px;
	cursor: pointer;
	font-family: inherit;
}
.agy-overflow-item:disabled {
	opacity: 0.45;
	cursor: default;
}
.agy-overflow-item[data-danger="true"] {
	color: var(--agy-danger-text);
}
.agy-overflow-sep {
	height: 1px;
	background: var(--agy-border-divider);
	margin: 2px 4px;
}
.agy-disclosure-btn {
	display: inline-flex;
	align-items: center;
	gap: 5px;
	border: none;
	background: transparent;
	color: var(--agy-text-secondary);
	font-size: 11.5px;
	font-weight: 600;
	cursor: pointer;
	padding: 2px 0;
	font-family: inherit;
}

@media (hover: hover) {
	.agy-overflow-item:hover:not(:disabled) {
		background: var(--agy-bg-btn-hover);
	}
	.agy-disclosure-btn:hover {
		color: var(--agy-text-primary);
	}
}

/* Z Fold unfolded inner display & small tablets: 2-column account grid */
@media (min-width: 720px) {
	.agy-account-grid {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
		align-items: start;
	}
	.agy-modal-panel {
		max-width: min(94vw, 840px);
	}
	.agy-account-grid .agy-quota-line > span:first-child {
		width: 56px !important;
	}
	.agy-account-grid .agy-quota-line > div:nth-child(2) {
		min-width: 44px;
		margin: 0 6px !important;
	}
	.agy-account-grid .agy-quota-line > div:nth-child(4) {
		width: 132px !important;
		min-width: 132px !important;
		max-width: 132px !important;
	}
}

@media (min-width: 960px) {
	.agy-modal-panel {
		max-width: min(92vw, 900px);
	}
	.agy-account-grid .agy-quota-line > div:nth-child(4) {
		width: 146px !important;
		min-width: 146px !important;
		max-width: 146px !important;
	}
}

/* Z Fold unfolded landscape & short viewports */
@media (max-height: 720px) and (min-width: 521px) {
	.agy-modal-backdrop {
		padding: 8px 12px !important;
	}
	.agy-modal-panel {
		max-height: calc(100dvh - 16px) !important;
	}
	.agy-modal-head {
		padding: 8px 14px !important;
	}
	.agy-modal-body {
		padding: 0 12px 14px 12px !important;
	}
	.agy-console-tabs-wrap {
		padding: 8px 0 8px 0;
		margin-bottom: 4px;
	}
}

/* Compact viewports & phone headers (keeps Z Fold cover full-height sheet) */
@media (max-width: 680px) {
	.agy-session-status-label {
		display: none !important;
	}
	.agy-session-status-btn {
		padding: 4px 6px !important;
		min-width: 0 !important;
	}
	.agy-modal-backdrop {
		padding: 0 !important;
		align-items: stretch !important;
		justify-content: stretch !important;
	}
	.agy-modal-panel {
		width: 100% !important;
		max-width: none !important;
		height: 100dvh !important;
		max-height: 100dvh !important;
		border: 0 !important;
		border-radius: 0 !important;
	}
	.agy-modal-head {
		padding: 12px 14px !important;
		padding-top: max(12px, env(safe-area-inset-top)) !important;
	}
	.agy-modal-body {
		scrollbar-gutter: auto;
		padding: 0 10px calc(18px + env(safe-area-inset-bottom)) 10px !important;
		-webkit-overflow-scrolling: touch;
	}
}

/* Cover display / mobile layout (Z Fold cover 320-375px .. 520px) */
@media (max-width: 520px) {
	.agy-row {
		flex-wrap: wrap !important;
		flex-direction: column !important;
		align-items: stretch !important;
		gap: 8px !important;
	}
	.agy-row > * {
		min-width: 0 !important;
	}
	.agy-seg-group {
		display: flex !important;
		width: 100% !important;
		box-sizing: border-box !important;
	}
	.agy-seg-group > button {
		flex: 1 1 0 !important;
		min-width: 0 !important;
		padding-left: 6px !important;
		padding-right: 6px !important;
	}
	.agy-seg-group[data-count="4"],
	.agy-seg-group[data-count="5"],
	.agy-seg-group[data-count="6"] {
		display: grid !important;
		grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
		gap: 3px !important;
	}
	:is(.agy-console, .agy-modal-panel) input {
		min-width: 0 !important;
		flex: 1 1 140px !important;
	}
	:is(.agy-console, .agy-modal-panel) .agy-select {
		flex: 1 1 0 !important;
		min-width: 0 !important;
		max-width: none !important;
		height: 34px !important;
	}
	:is(.agy-console, .agy-modal-panel) .agy-btn {
		min-height: 32px;
	}
	.agy-submodel-row {
		flex-wrap: wrap;
		gap: 4px 8px;
	}
	.agy-quota-line {
		display: grid !important;
		grid-template-columns: auto 1fr auto auto !important;
		grid-template-areas:
			"label . pct reset"
			"bar bar bar bar" !important;
		align-items: center !important;
		gap: 4px 6px !important;
	}
	.agy-quota-line > span:first-child {
		grid-area: label;
		width: auto !important;
		white-space: nowrap !important;
	}
	.agy-quota-line > div:nth-child(2) {
		grid-area: bar;
		margin: 0 !important;
		width: 100% !important;
	}
	.agy-quota-line > span:nth-child(3) {
		grid-area: pct;
	}
	.agy-quota-line > div:nth-child(4) {
		grid-area: reset;
		width: auto !important;
		min-width: 0 !important;
		margin-left: 0 !important;
	}
	.agy-card-email {
		max-width: 170px;
	}
	.agy-toolbar {
		flex-direction: column !important;
		align-items: stretch !important;
	}
	.agy-header-actions {
		display: grid !important;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
		width: 100%;
	}
	.agy-header-actions > button:first-child {
		grid-column: 1 / -1;
	}
	.agy-header-actions > button {
		width: 100%;
		justify-content: center;
	}
	.agy-card-actions {
		display: inline-flex !important;
		flex-wrap: nowrap !important;
		gap: 4px !important;
	}
	.agy-card-actions .agy-btn {
		min-height: 26px !important;
		padding: 2px 6px !important;
		font-size: 11px !important;
	}
}

/* Ultra-compact Z Fold cover portrait (<= 380px) */
@media (max-width: 380px) {
	.agy-console {
		font-size: 12px;
		padding: 0 2px 4px 2px;
	}
	.agy-modal-head {
		padding: 8px 10px !important;
		padding-top: max(8px, env(safe-area-inset-top)) !important;
	}
	.agy-modal-body {
		padding: 0 6px calc(14px + env(safe-area-inset-bottom)) 6px !important;
	}
	.agy-card-email {
		max-width: 130px;
	}
	.agy-console-tabs > button {
		padding: 5px 6px !important;
		font-size: 11px !important;
		gap: 3px !important;
	}
	.agy-quota-line {
		gap: 3px 5px !important;
	}
}

`;
		//#endregion
		//#region src/client/styles.ts
		function injectGlobalStyles() {
			if (typeof document === "undefined") return;
			const styleId = "dsh-agy-link-global-css";
			const existing = document.getElementById(styleId);
			if (existing !== null) {
				if (existing.textContent !== GLOBAL_CSS) existing.textContent = GLOBAL_CSS;
				return;
			}
			const st = document.createElement("style");
			st.id = styleId;
			st.textContent = GLOBAL_CSS;
			const host = document.head ?? document.documentElement;
			if (host) host.appendChild(st);
		}
		const S = {
			container: {
				lineHeight: 1.5,
				fontSize: "13px",
				fontFamily: "var(--agy-font-family)",
				color: "var(--agy-text-primary)"
			},
			headerCard: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				flexWrap: "wrap",
				gap: "8px",
				padding: "10px 14px",
				boxSizing: "border-box",
				background: "var(--agy-bg-header)",
				border: "1px solid var(--agy-border-card)",
				borderRadius: "8px",
				marginBottom: "10px",
				color: "var(--agy-text-primary)",
				boxShadow: "var(--agy-shadow-card)"
			},
			badgePrimary: {
				display: "inline-flex",
				alignItems: "center",
				gap: "4px",
				background: "var(--agy-badge-primary-bg)",
				color: "var(--agy-badge-primary-text)",
				border: "1px solid var(--agy-badge-primary-border)",
				padding: "2px 8px",
				borderRadius: "5px",
				fontSize: "11px",
				fontWeight: 700
			},
			badgeTag: {
				display: "inline-flex",
				alignItems: "center",
				gap: "4px",
				background: "var(--agy-badge-tag-bg)",
				color: "var(--agy-badge-tag-text)",
				border: "1px solid var(--agy-badge-tag-border)",
				padding: "2px 7px",
				borderRadius: "5px",
				fontSize: "11px",
				fontWeight: 600
			},
			badgeReady: {
				display: "inline-flex",
				alignItems: "center",
				gap: "4px",
				background: "var(--agy-badge-ready-bg)",
				color: "var(--agy-badge-ready-text)",
				border: "1px solid var(--agy-badge-ready-border)",
				padding: "2px 8px",
				borderRadius: "5px",
				fontSize: "11px",
				fontWeight: 700
			},
			badgeUnready: {
				display: "inline-flex",
				alignItems: "center",
				gap: "4px",
				background: "var(--agy-badge-unready-bg)",
				color: "var(--agy-badge-unready-text)",
				border: "1px solid var(--agy-badge-unready-border)",
				padding: "2px 8px",
				borderRadius: "5px",
				fontSize: "11px",
				fontWeight: 700
			},
			card: {
				background: "var(--agy-bg-card)",
				border: "1px solid var(--agy-border-card)",
				borderRadius: "8px",
				padding: "10px 14px",
				marginBottom: "8px",
				boxSizing: "border-box",
				color: "var(--agy-text-primary)",
				boxShadow: "var(--agy-shadow-card)",
				transition: "border-color 0.12s ease"
			},
			cardPrimary: {
				background: "var(--agy-bg-card)",
				border: "1px solid var(--agy-border-card)",
				borderRadius: "8px",
				padding: "10px 14px",
				marginBottom: "8px",
				boxSizing: "border-box",
				color: "var(--agy-text-primary)",
				boxShadow: "var(--agy-shadow-card)",
				transition: "border-color 0.12s ease"
			},
			quotaBox: {
				borderTop: "1px solid var(--agy-border-divider)",
				paddingTop: "6px",
				marginTop: "6px"
			},
			progressBarBg: {
				flex: "1",
				height: "6px",
				borderRadius: "3px",
				background: "var(--agy-bg-progress-track)",
				border: "1px solid var(--agy-border-box)",
				overflow: "hidden",
				margin: "0 8px"
			},
			btn: {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "5px 12px",
				borderRadius: "6px",
				border: "1px solid var(--agy-border-btn)",
				background: "var(--agy-bg-btn)",
				color: "var(--agy-text-btn)",
				cursor: "pointer",
				fontSize: "12px",
				fontWeight: 600,
				whiteSpace: "nowrap",
				flexShrink: 0
			},
			btnPrimary: {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "5px 13px",
				borderRadius: "6px",
				border: "1px solid var(--agy-border-btn-primary)",
				background: "var(--agy-bg-btn-primary)",
				color: "var(--agy-text-btn-primary)",
				cursor: "pointer",
				fontSize: "12px",
				fontWeight: 700,
				boxShadow: "0 2px 6px rgba(37, 99, 235, 0.35)",
				whiteSpace: "nowrap",
				flexShrink: 0
			},
			btnDanger: {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "4px 9px",
				borderRadius: "6px",
				border: "1px solid var(--agy-danger-border)",
				background: "var(--agy-danger-bg)",
				color: "var(--agy-danger-text)",
				cursor: "pointer",
				fontSize: "11px",
				fontWeight: 600,
				whiteSpace: "nowrap",
				flexShrink: 0
			},
			btnSm: {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "4px 9px",
				borderRadius: "5px",
				border: "1px solid var(--agy-border-btn)",
				background: "var(--agy-bg-btn)",
				color: "var(--agy-text-btn)",
				cursor: "pointer",
				fontSize: "11.5px",
				fontWeight: 600,
				whiteSpace: "nowrap",
				flexShrink: 0
			},
			btnSmPrimary: {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "4px 9px",
				borderRadius: "5px",
				border: "1px solid var(--agy-border-btn-primary)",
				background: "var(--agy-bg-btn-primary)",
				color: "var(--agy-text-btn-primary)",
				cursor: "pointer",
				fontSize: "11.5px",
				fontWeight: 700,
				whiteSpace: "nowrap",
				flexShrink: 0
			},
			segGroup: {
				display: "inline-flex",
				flexWrap: "wrap",
				maxWidth: "100%",
				boxSizing: "border-box",
				background: "var(--agy-seg-group-bg)",
				borderRadius: "7px",
				padding: "3px",
				border: "1px solid var(--agy-seg-group-border)",
				flexShrink: 0,
				whiteSpace: "nowrap"
			},
			segBtn: {
				padding: "3px 9px",
				borderRadius: "4px",
				border: "none",
				background: "transparent",
				color: "var(--agy-seg-btn-text)",
				cursor: "pointer",
				fontSize: "11.5px",
				fontWeight: 600,
				whiteSpace: "nowrap",
				flexShrink: 0
			},
			segBtnActive: {
				padding: "3px 9px",
				borderRadius: "4px",
				border: "none",
				background: "var(--agy-seg-btn-active-bg)",
				color: "var(--agy-seg-btn-active-text)",
				cursor: "pointer",
				fontSize: "11.5px",
				fontWeight: 700,
				boxShadow: "0 2px 4px rgba(37, 99, 235, 0.4)",
				whiteSpace: "nowrap",
				flexShrink: 0
			},
			input: {
				flex: "1",
				padding: "7px 12px",
				boxSizing: "border-box",
				borderRadius: "6px",
				border: "1.5px solid var(--agy-border-input)",
				background: "var(--agy-bg-input)",
				color: "var(--agy-text-primary)",
				fontSize: "12.5px",
				outline: "none"
			},
			muted: {
				color: "var(--agy-text-tertiary)",
				fontSize: "11.5px"
			},
			mutedLine: {
				color: "var(--agy-text-tertiary)",
				fontSize: "11.5px",
				lineHeight: 1.4,
				display: "-webkit-box",
				WebkitLineClamp: 2,
				WebkitBoxOrient: "vertical",
				overflow: "hidden"
			},
			cfgRowRight: {
				display: "flex",
				alignItems: "center",
				justifyContent: "flex-end",
				flexWrap: "wrap",
				gap: "6px",
				minWidth: 0,
				flex: "0 0 auto"
			},
			select: {
				appearance: "none",
				WebkitAppearance: "none",
				height: "28px",
				padding: "0 22px 0 8px",
				boxSizing: "border-box",
				borderRadius: "6px",
				border: "1px solid var(--agy-border-btn)",
				backgroundColor: "var(--agy-bg-input)",
				color: "var(--agy-text-primary)",
				fontFamily: "inherit",
				fontSize: "11.5px",
				fontWeight: 600,
				cursor: "pointer",
				minWidth: "104px",
				maxWidth: "190px",
				textOverflow: "ellipsis",
				backgroundImage: "linear-gradient(45deg, transparent 50%, var(--agy-text-tertiary) 50%), linear-gradient(135deg, var(--agy-text-tertiary) 50%, transparent 50%)",
				backgroundPosition: "calc(100% - 13px) calc(50% + 1px), calc(100% - 9px) calc(50% + 1px)",
				backgroundSize: "4px 4px, 4px 4px",
				backgroundRepeat: "no-repeat"
			},
			noticeBanner: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				padding: "10px 14px",
				borderRadius: "8px",
				marginBottom: "12px",
				fontSize: "12.5px",
				fontWeight: 500
			},
			authModal: {
				background: "var(--agy-auth-box-bg)",
				border: "1.5px solid var(--agy-auth-box-border)",
				borderRadius: "10px",
				padding: "14px 16px",
				marginBottom: "14px",
				color: "var(--agy-text-primary)"
			},
			tabBar: {
				display: "flex",
				alignItems: "center",
				gap: "4px",
				padding: "4px",
				marginBottom: "0",
				boxSizing: "border-box",
				background: "var(--agy-seg-group-bg)",
				border: "1px solid var(--agy-seg-group-border)",
				borderRadius: "9px",
				flexWrap: "wrap"
			},
			tabBtn: {
				flex: "1 1 auto",
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				gap: "6px",
				padding: "6px 10px",
				borderRadius: "6px",
				border: "none",
				background: "transparent",
				color: "var(--agy-text-secondary)",
				cursor: "pointer",
				fontSize: "12px",
				fontWeight: 600,
				whiteSpace: "nowrap",
				transition: "background 0.14s ease, color 0.14s ease"
			},
			tabBtnActive: {
				flex: "1 1 auto",
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				gap: "6px",
				padding: "6px 10px",
				borderRadius: "6px",
				border: "none",
				background: "var(--agy-seg-btn-active-bg)",
				color: "var(--agy-seg-btn-active-text)",
				cursor: "pointer",
				fontSize: "12px",
				fontWeight: 700,
				boxShadow: "0 2px 5px rgba(37, 99, 235, 0.28)",
				whiteSpace: "nowrap",
				transition: "background 0.14s ease, color 0.14s ease"
			},
			tabCount: {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				minWidth: "17px",
				height: "16px",
				padding: "0 5px",
				borderRadius: "999px",
				fontSize: "10.5px",
				fontWeight: 700,
				background: "rgba(127, 127, 127, 0.18)",
				color: "inherit"
			},
			sectionCard: {
				background: "var(--agy-bg-card)",
				border: "1px solid var(--agy-border-card)",
				borderRadius: "9px",
				padding: "12px 14px",
				boxSizing: "border-box",
				boxShadow: "var(--agy-shadow-card)",
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			},
			sectionCardHead: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "8px",
				paddingBottom: "7px",
				borderBottom: "1px solid var(--agy-border-divider)"
			},
			sectionCardTitle: {
				fontSize: "12.5px",
				fontWeight: 700,
				color: "var(--agy-text-primary)",
				letterSpacing: "0.01em",
				whiteSpace: "nowrap"
			}
		};
		//#endregion
		//#region src/common/model-lineup.ts
		/** Models the plugin treats as the Gemini family for UI filtering. */
		function isGeminiFamilyModel(id) {
			return /gemini/i.test(typeof id === "string" ? id : "");
		}
		//#endregion
		//#region src/common/reasoning.ts
		/** Every effort id agy accepts, in ascending intensity order. */
		const REASONING_EFFORTS = [
			"low",
			"medium",
			"high",
			"xhigh",
			"max"
		];
		/**
		* Display names, matching agy's own model picker ("Extra" is `xhigh`, which is
		* how the GUI labels it while `agy --help` spells it `xhigh`).
		*/
		const EFFORT_LABELS = {
			low: "Low",
			medium: "Medium",
			high: "High",
			xhigh: "Extra",
			max: "Max"
		};
		/** Display name for an effort id; unknown ids are shown verbatim. */
		function effortLabel(id) {
			const key = typeof id === "string" ? id.trim().toLowerCase() : "";
			return EFFORT_LABELS[key] ?? (typeof id === "string" ? id.trim() : "");
		}
		/**
		* Effort suffixes ordered so a LONGER suffix always wins: `gemini-4-hydrogen-xhigh`
		* must fold as `gemini-4-hydrogen` + `xhigh`, never as `gemini-4-hydrogen-x` + `high`.
		*/
		const EFFORT_SUFFIXES = [...REASONING_EFFORTS].sort((a, b) => b.length - a.length || a.localeCompare(b));
		/** Single source of truth for stripping effort/tiered/thinking suffixes from model slugs. */
		const EFFORT_SUFFIX_RE = new RegExp(`-(?:tiered-)?(?:${EFFORT_SUFFIXES.join("|")}|tiered|thinking)$`, "i");
		new RegExp(`\\s*\\((?:${[.../* @__PURE__ */ new Set([...REASONING_EFFORTS, ...Object.values(EFFORT_LABELS)])].join("|")})\\)\\s*$`, "i");
		/**
		* Split a discovered agy slug into (base, effort).
		*
		* Returns `effort: undefined` when the slug carries no effort suffix. The
		* caller still decides whether the base is real — a lone `gemini-x-medium`
		* with no siblings must stay verbatim rather than inventing a base.
		*/
		function splitEffortSuffix(slug) {
			const id = typeof slug === "string" ? slug.trim() : "";
			for (const effort of EFFORT_SUFFIXES) {
				const suffix = "-" + effort;
				if (id.length > suffix.length && id.endsWith(suffix)) return {
					base: id.slice(0, -suffix.length),
					effort
				};
			}
			return { base: id };
		}
		/**
		* Canonical ordering + de-duplication of an effort set.
		*
		* Order is always `REASONING_EFFORTS`, so the picker and the settings
		* dropdowns can never disagree about the order of Low/Medium/High/Extra.
		*
		* Ids this build does not know yet (a newer agy level, or a hand-written
		* `fallbackModels` entry) are kept AFTER the known ones in first-seen order —
		* dropping them would silently delete a user's configuration.
		*/
		function normalizeEfforts(list) {
			if (list === void 0 || list === null) return [];
			const present = /* @__PURE__ */ new Set();
			const order = [];
			for (const raw of list) {
				if (typeof raw !== "string") continue;
				const id = raw.trim().toLowerCase();
				if (id === "" || present.has(id)) continue;
				present.add(id);
				order.push(id);
			}
			const known = REASONING_EFFORTS.filter((e) => present.has(e));
			const unknown = order.filter((e) => !REASONING_EFFORTS.includes(e));
			return [...known, ...unknown];
		}
		//#endregion
		//#region src/common/orchestrator.ts
		/**
		* Model ids agy accepts for each Orchestrator seat.
		*
		* Source of truth: the `orchestrator-model-roles` feature value embedded in the
		* agy 1.5.15 binary (verified 2026-11-25):
		*   orchestrators: gemini-4-neon, gemini-4-carbon, gemini-4-argon, claude-opus-5-5
		*   executors:     gemini-4-hydrogen, claude-sonnet-5-5
		*
		* agy silently ignores (or falls back from) anything outside its own list, so
		* the settings dropdown must not offer a model the CLI will never use.
		*/
		const ORCHESTRATOR_ROLE_MODELS = {
			planner: [
				"gemini-4-neon",
				"gemini-4-carbon",
				"gemini-4-argon",
				"claude-opus-5-5"
			],
			executor: ["gemini-4-hydrogen", "claude-sonnet-5-5"]
		};
		/** Base id of a role-model slug: drops `agy/`, a trailing `@default` and the effort suffix. */
		function normalizeOrchestratorRoleModelId(modelId) {
			const normalized = modelId.trim().toLowerCase().replace(/^agy\//, "").replace(/@default$/, "");
			if (normalized === "") return "";
			return splitEffortSuffix(normalized).base;
		}
		/** Whether `modelId` (with or without an effort suffix) is allowed in `role`'s seat. */
		function isOrchestratorRoleModel(role, modelId) {
			if (typeof modelId !== "string") return false;
			const base = normalizeOrchestratorRoleModelId(modelId);
			return base !== "" && ORCHESTRATOR_ROLE_MODELS[role].includes(base);
		}
		/** Whether `modelId` selects an Antigravity Orchestrator role model. */
		function isOrchestratorModel(modelId) {
			if (typeof modelId !== "string") return false;
			return modelId.trim().toLowerCase().replace(/^agy\//, "").startsWith("gemini-pro-orchestrator");
		}
		//#endregion
		//#region src/client/config-options.ts
		/** Effort ids carried by a catalog entry (order preserved, deduped). */
		function modelEfforts(model) {
			if (model === void 0 || model === null) return [];
			const raw = model.efforts;
			if (!Array.isArray(raw)) return [];
			const out = [];
			for (const item of raw) {
				if (typeof item !== "string") continue;
				const id = item.trim().toLowerCase();
				if (id !== "" && !out.includes(id)) out.push(id);
			}
			return out;
		}
		/** Effort ids supported anywhere in the catalog (fallback when no model is chosen). */
		function catalogEfforts(models) {
			const out = [];
			for (const model of models) for (const id of modelEfforts(model)) if (!out.includes(id)) out.push(id);
			return out;
		}
		function findCatalogModel(modelId, models) {
			const wanted = typeof modelId === "string" ? modelId.trim() : "";
			if (wanted === "") return void 0;
			return models.find((model) => typeof model?.id === "string" && model.id.trim() === wanted);
		}
		/**
		* Translation-model dropdown: `''` (host fallback chain: gemini-4-hydrogen →
		* conversation default → newest gemini-*-flash) plus every catalog model.
		*/
		function translateModelOptions(current, models, autoLabel) {
			const options = [{
				value: "",
				label: autoLabel
			}];
			const seen = /* @__PURE__ */ new Set([""]);
			for (const model of models) {
				const id = typeof model?.id === "string" ? model.id.trim() : "";
				if (id === "" || seen.has(id)) continue;
				seen.add(id);
				const name = typeof model?.name === "string" ? model.name.trim() : "";
				options.push({
					value: id,
					label: name === "" ? id : name
				});
			}
			const wanted = typeof current === "string" ? current.trim() : "";
			if (wanted !== "" && !seen.has(wanted)) options.push({
				value: wanted,
				label: wanted
			});
			return options;
		}
		/**
		* The dropdown offers the Gemini family only: the card is branded "Gemini 译文",
		* so picking e.g. Claude there would make the label a lie. A model configured by
		* hand is still appended by `translateModelOptions`, so the state stays honest.
		*/
		function geminiCatalogModels(models) {
			return models.filter((model) => typeof model?.id === "string" && isGeminiFamilyModel(model.id));
		}
		/** Models eligible as Orchestrator Planner or Executor (excludes orchestrator role slugs themselves). */
		function orchestratorRoleModels(models) {
			return models.filter((model) => typeof model?.id === "string" && !isOrchestratorModel(model.id));
		}
		/**
		* Models agy accepts for ONE Orchestrator seat (issue #204).
		*
		* agy has a fixed role whitelist (`orchestrator-model-roles`); a model outside
		* it is ignored upstream, so offering it here only produces a silently
		* ineffective setting. The Btw dropdown keeps using `orchestratorRoleModels`:
		* it runs a normal chat model, not an Orchestrator seat.
		*/
		function orchestratorRoleModelsFor(role, models) {
			return models.filter((model) => typeof model?.id === "string" && !isOrchestratorModel(model.id) && isOrchestratorRoleModel(role, model.id));
		}
		/**
		* Effort options for an Orchestrator Planner/Executor slot:
		* only `Auto` is valid until a concrete model is selected.
		*/
		function orchestratorEffortOptions(current, labels, modelId, models) {
			if (modelId.trim() === "") {
				const cur = current.trim().toLowerCase();
				const opts = [{
					value: "",
					label: labels.auto
				}];
				if (cur !== "") opts.push({
					value: cur,
					label: labels.level(cur)
				});
				return opts;
			}
			return translateEffortOptions(current, labels, modelId, models);
		}
		/**
		* Thinking-effort dropdown for a specific model: `''` (follow the model's
		* default) plus exactly the levels THAT model supports, in the catalog's own
		* order.
		*
		* Deriving from the catalog instead of a local low/medium/high list is what
		* keeps this control honest: a model with no `--effort` support gets no levels
		* at all, and a model with an extra level (agy 1.5.7's `xhigh` → "Extra") gets
		* it without any code change. An unrecognised configured level is still
		* appended verbatim so the select can display the real state.
		*/
		function translateEffortOptions(current, labels, modelId = "", models = []) {
			const options = [{
				value: "",
				label: labels.auto
			}];
			const chosen = findCatalogModel(modelId, models);
			const supported = chosen === void 0 ? catalogEfforts(models) : modelEfforts(chosen);
			for (const level of supported) options.push({
				value: level,
				label: labels.level(level)
			});
			const wanted = typeof current === "string" ? current.trim().toLowerCase() : "";
			if (wanted !== "" && !options.some((option) => option.value === wanted)) options.push({
				value: wanted,
				label: labels.level(wanted)
			});
			return options;
		}
		//#endregion
		//#region src/common/routing-types.ts
		/** Legacy virtual account id for single-key Gemini API Key mode (`GEMINI_API_KEY`). */
		const GEMINI_KEY_ACCOUNT_ID = "gemini_api_key";
		/** Account id prefix for multi-key Gemini API Key pool entries (`gemini_key:<keyId>`). */
		const GEMINI_KEY_ACCOUNT_PREFIX = "gemini_key:";
		function geminiKeyAccountId(keyId) {
			const clean = keyId.trim();
			if (clean === "" || clean === "gemini_api_key") return GEMINI_KEY_ACCOUNT_ID;
			if (clean.startsWith("gemini_key:")) return clean;
			return `${GEMINI_KEY_ACCOUNT_PREFIX}${clean}`;
		}
		function extractGeminiKeyId(accountId) {
			if (typeof accountId !== "string") return void 0;
			if (accountId === "gemini_api_key") return GEMINI_KEY_ACCOUNT_ID;
			if (accountId.startsWith("gemini_key:")) {
				const rest = accountId.slice(11).trim();
				return rest === "" ? void 0 : rest;
			}
		}
		function isGeminiKeyAccountId(id) {
			return typeof id === "string" && (id === "gemini_api_key" || id.startsWith("gemini_key:"));
		}
		//#endregion
		//#region src/common/pool-health.ts
		/** A terminal account ban (Google TOS_VIOLATION) is not a transient auth error. */
		function isTerminalAuthError(message) {
			return typeof message === "string" && /\bTOS_VIOLATION\b|violation of Terms of Service/i.test(message);
		}
		//#endregion
		//#region src/common/pool-types.ts
		/** Check if a model identifier belongs to the Gemini 4 Argon family. */
		function isArgonModel(modelId) {
			if (!modelId) return false;
			const lower = modelId.trim().toLowerCase();
			return lower.includes("argon") || lower === "gemini-pro-orchestrator-g1-pro";
		}
		/**
		* Map a model slug to its backend quota counter family.
		*
		* Gemini 4 Argon (Pro/Ultra-only) bills against Argon's pool (or the shared
		* Gemini pool when folded by agy 1.5.15+). Its ids look like `gemini-4-argon-*`
		* or `gemini-pro-orchestrator-argon` / `-g1-pro` and MUST be detected before
		* the generic `gemini-` prefix below.
		*/
		function modelFamilyOf(modelId) {
			if (!modelId) return "unknown";
			const id = modelId.toLowerCase();
			if (isArgonModel(id)) return "argon";
			if (id.startsWith("claude-") || id.includes("claude")) return "anthropic";
			if (id.startsWith("gemini-") || id.startsWith("gemma-") || id.includes("gemini")) return "google";
			if (id.startsWith("gpt-") || id.startsWith("openai/") || id.includes("gpt-oss")) return "openai";
			return "unknown";
		}
		/**
		* True when the backend's shared `Gemini Models` (`quotas.google`) group
		* description explicitly names Argon as a member (observed on all paid plans
		* since agy 1.5.12/1.5.15) — i.e. Argon is not a separate plan bucket but one
		* model family inside the Gemini pool.
		*
		* The group's own membership list is authoritative. An accompanying
		* `quotas.argon` row does NOT prove an independent ledger: since agy 1.5.15 the
		* backend reports the merged group under both keys, with the argon copy carrying
		* the same weekly window and no 5h row of its own (2026-11-25: the account card
		* grew a second, phantom "Argon 0%" bucket from exactly that shape). Accounts
		* whose Gemini group does not list Argon keep independent ledgers.
		*/
		function argonSharesGoogleGroup(acc) {
			return Boolean(acc && isArgonModel(acc.quotas?.google?.description));
		}
		/**
		* Peer quota family when Argon shares the Gemini Models bucket (`google` <-> `argon`).
		*/
		function sharedArgonPeerFamily(acc, family) {
			if (!argonSharesGoogleGroup(acc)) return void 0;
			if (family === "argon") return "google";
			if (family === "google") return "argon";
		}
		/**
		* Effective cooldown state for `family`, mirroring the peer bucket's cooldown
		* when Argon shares the Gemini Models group (`argonSharesGoogleGroup`).
		*/
		function effectiveFamilyCooldown(acc, family) {
			const direct = acc?.cooldowns?.[family];
			const peerFam = sharedArgonPeerFamily(acc, family);
			const peer = peerFam ? acc?.cooldowns?.[peerFam] : void 0;
			if (!direct) return peer;
			if (!peer) return direct;
			return peer.cooldownUntil > direct.cooldownUntil ? peer : direct;
		}
		/**
		* Effective quota snapshot for `family`, prioritizing `quotas.google` when
		* Argon is folded into the shared Gemini group (`argonSharesGoogleGroup`).
		*/
		function effectiveFamilyQuota(acc, family) {
			if (!acc) return void 0;
			if (family === "argon" && argonSharesGoogleGroup(acc)) return acc.quotas?.google ?? acc.quotas?.argon;
			return acc.quotas?.[family];
		}
		/**
		* Determine whether a managed account has confirmed access to the Gemini 4 Argon family.
		*
		* An account qualifies for Argon when:
		* 1. It carries an authoritative Argon quota bucket.
		* 2. It has a dedicated Argon group recorded by the pool.
		* 3. Its Google per-model quota breakdown includes an Argon model.
		* 4. Or its discovered catalog includes Argon (when no negative quota breakdown is present).
		*/
		function accountHasArgon(acc, pool, catalog) {
			if (!acc) return false;
			if (acc.quotas?.argon !== void 0) return true;
			if (pool && typeof pool.hasDedicatedGroup === "function" && pool.hasDedicatedGroup(acc.id, "argon")) return true;
			if (acc.quotas?.google?.models?.some((m) => isArgonModel(m.modelId))) return true;
			if (isArgonModel(acc.quotas?.google?.description)) return true;
			if (Array.isArray(acc.quotas?.google?.models)) return false;
			if (catalog && catalog.source === "discovered") return catalog.models?.some((m) => isArgonModel(m.id)) ?? false;
			return false;
		}
		/**
		* Return the un-tiered base model slug (e.g. claude-opus-4-6-thinking -> claude-opus-4-6,
		* claude-opus-5-5-high -> claude-opus-5-5, claude-opus-5-5-max -> claude-opus-5-5).
		*/
		function baseModelSlug(id) {
			const s = id.trim().toLowerCase().replace(/\./g, "-");
			if (s === "claude-opus-4-6" || s === "claude-opus-4-8" || s === "claude-opus-4-5") return "claude-opus-4-6";
			if (s === "claude-sonnet-4-5") return "claude-sonnet-4-6";
			return s.replace(EFFORT_SUFFIX_RE, "");
		}
		/**
		* Test whether a requested model matches a candidate model id (accounting for
		* aliases, effort variants, and base model families).
		*/
		function modelMatches(requestedModel, candidateModelId) {
			if (!requestedModel || !candidateModelId) return false;
			const r = requestedModel.trim().toLowerCase();
			const c = candidateModelId.trim().toLowerCase();
			if (r === c) return true;
			return baseModelSlug(r) === baseModelSlug(c);
		}
		//#endregion
		//#region src/common/types/failures.ts
		/**
		* Authoritative OAuth/token states that genuinely prove a login is dead.
		* A bare 400 (captive portal, proxy error page) or a body without an OAuth
		* error code must NOT flag an account — that used to produce "needs
		* re-login" false positives which a manual quota refresh immediately
		* disproved.
		*/
		function isAuthoritativeAuthError(message) {
			return /\b(?:invalid_grant|invalid_client|unauthorized_client|token_revoked|account_disabled|user_disabled|TOS_VIOLATION|VALIDATION_REQUIRED|revoked)\b|token has been expired or revoked|violation of Terms of Service|verify your account|account verification required/i.test(message);
		}
		//#endregion
		//#region src/common/types/diagnostics.ts
		/** Temporary Google account challenge (VALIDATION_REQUIRED) — recoverable via verification URL. */
		function looksLikeValidationRequired(text) {
			if (!text) return false;
			return /\bVALIDATION_REQUIRED\b|Verify your account to continue/i.test(text);
		}
		//#endregion
		//#region src/common/quota-bench.ts
		/** Proactive rotation thresholds: bench accounts at or below these remaining fractions until reset. */
		const LOW_QUOTA_5H = .1;
		const LOW_QUOTA_WEEKLY = .05;
		/** Ordered quota families tracked on an account card. */
		const QUOTA_FAMILIES$1 = [
			"google",
			"argon",
			"anthropic",
			"openai"
		];
		function isWindowBenched(fraction, resetTime, threshold, now) {
			if (typeof fraction !== "number" || fraction > threshold) return false;
			if (!resetTime) return true;
			const resetMs = Date.parse(resetTime);
			return Number.isNaN(resetMs) || resetMs > now;
		}
		/** True when a family's 5-hour quota window is at or below the proactive bench threshold and not yet reset. */
		function is5hQuotaBenched(quota, clearedAt, now) {
			if (!quota) return false;
			if (clearedAt !== void 0 && (quota.updatedAt ?? 0) <= clearedAt) return false;
			return isWindowBenched(quota.remainingFraction, quota.resetTime, LOW_QUOTA_5H, now);
		}
		/** True when a family's weekly quota window is at or below the proactive bench threshold and not yet reset. */
		function isWeeklyQuotaBenched(quota, clearedAt, now) {
			if (!quota) return false;
			if (clearedAt !== void 0 && (quota.updatedAt ?? 0) <= clearedAt) return false;
			return isWindowBenched(quota.weeklyFraction, quota.weeklyResetTime, LOW_QUOTA_WEEKLY, now);
		}
		/** Effective quota-bench override timestamp, shared across google <-> argon when folded. */
		function effectiveQuotaGateClearedAt(acc, family) {
			const direct = acc.quotaGateClearedAt?.[family];
			const peerFam = sharedArgonPeerFamily(acc, family);
			const peer = peerFam ? acc.quotaGateClearedAt?.[peerFam] : void 0;
			if (direct === void 0) return peer;
			if (peer === void 0) return direct;
			return Math.max(direct, peer);
		}
		/**
		* True when a family's cached quota snapshot benches the account.
		*
		* A user-visible `clearCooldown(..., includeQuotaBench = true)` records the
		* `updatedAt` of the snapshot it overrode; the gate stays off only while the
		* cached row is no newer than that stamp, so a fresh poll always re-arms it.
		*/
		function isQuotaBenched(acc, family, now, model) {
			const quota = effectiveFamilyQuota(acc, family);
			if (!quota) return false;
			const clearedAt = effectiveQuotaGateClearedAt(acc, family);
			if (is5hQuotaBenched(quota, clearedAt, now) || isWeeklyQuotaBenched(quota, clearedAt, now)) return true;
			if (!model || model.trim() === "" || !Array.isArray(quota.models)) return false;
			if (clearedAt !== void 0 && (quota.updatedAt ?? 0) <= clearedAt) return false;
			const matched = quota.models.filter((m) => modelMatches(model, m.modelId));
			if (matched.length === 0) return false;
			return matched.every((m) => isWindowBenched(m.remainingFraction, m.resetTime ?? quota.resetTime ?? quota.weeklyResetTime, LOW_QUOTA_WEEKLY, now));
		}
		/** True when any family on the account has an active local 429 cooldown timer. */
		function accountHasActiveCooldown(acc, now) {
			return Object.values(acc.cooldowns ?? {}).some((cd) => Boolean(cd && cd.cooldownUntil > now));
		}
		/** True when a family has an active local 429 cooldown timer on this account. */
		function isFamilyInCooldown(acc, family, now) {
			const cd = effectiveFamilyCooldown(acc, family);
			return Boolean(cd && cd.cooldownUntil > now);
		}
		/**
		* Single source of truth for whether one model family on an account is
		* currently cooling (either via an active 429 cooldown timer or proactive
		* low-quota benching).
		*/
		function isFamilyCooling(acc, family, now) {
			return isFamilyInCooldown(acc, family, now) || isQuotaBenched(acc, family, now);
		}
		/** Known quota families explicitly tracked on this account. */
		function accountKnownFamilies(acc) {
			return QUOTA_FAMILIES$1.filter((fam) => {
				if (fam === "argon") return !argonSharesGoogleGroup(acc) && accountHasArgon(acc);
				return acc.quotas?.[fam] !== void 0 || acc.cooldowns?.[fam] !== void 0;
			});
		}
		/**
		* True only when every known family on the account is cooling (drives the
		* account-level amber indicator dot without punishing healthy families).
		*/
		function isAccountFullyCooling(acc, now) {
			const known = accountKnownFamilies(acc);
			if (known.length === 0) return accountHasActiveCooldown(acc, now);
			return known.every((fam) => isFamilyCooling(acc, fam, now));
		}
		function accountAuthState(acc) {
			const reason = acc.quotaUnavailable?.reason;
			if (reason === "tos_violation") return "tos";
			if (reason === "validation_required") return "validation";
			if (acc.authRequired !== true) return "healthy";
			if (isTerminalAuthError(acc.authError)) return "tos";
			if (looksLikeValidationRequired(acc.authError)) return "validation";
			if (isAuthoritativeAuthError(acc.authError ?? "")) return "relogin";
			return "review";
		}
		/**
		* True when the account cannot operate due to auth expiration, web verification
		* (`VALIDATION_REQUIRED`), an unverified flag, or ToS suspension
		* (`TOS_VIOLATION`).
		*/
		function isAccountCriticalAuth(acc) {
			return accountAuthState(acc) !== "healthy";
		}
		//#endregion
		//#region src/client/health.ts
		function isKeyHealthy(key, now) {
			if (!key.enabled || key.authInvalid === true) return false;
			return !(typeof key.cooldownUntil === "number" && key.cooldownUntil > now);
		}
		function isAccountCreditsAvailable(acc, globalCredits, now) {
			if (!acc.enabled || isAccountCriticalAuth(acc)) return false;
			if (!(acc.useG1Credits !== void 0 ? acc.useG1Credits : globalCredits)) return false;
			if (typeof acc.aiCreditsBalance === "number" && acc.aiCreditsBalance <= 0) return false;
			const cdUntil = acc.creditsCooldown?.cooldownUntil;
			return !(typeof cdUntil === "number" && cdUntil > now);
		}
		function hasHealthyFallbackKey(status, now) {
			const keys = status.geminiKeyPool?.keys;
			if (keys && keys.length > 0) return keys.some((k) => isKeyHealthy(k, now));
			return status.geminiKeyPool === void 0 && Boolean(status.geminiApiKey?.configured);
		}
		function resolveConsoleHealth(status, now = Date.now()) {
			if (status === null) return {
				state: "loading",
				color: "#64748b",
				isReady: false
			};
			if (status.dormantReason) return {
				state: "warn",
				color: "#f59e0b",
				isReady: false
			};
			const keys = status.geminiKeyPool?.keys;
			if (status.authMode === "gemini_api_key") {
				if (keys && keys.length > 0) {
					if (keys.some((k) => isKeyHealthy(k, now))) return {
						state: "ready",
						color: "#10b981",
						isReady: true
					};
					const enabledKeys = keys.filter((k) => k.enabled);
					if (enabledKeys.length > 0 && enabledKeys.every((k) => k.authInvalid === true)) return {
						state: "error",
						color: "#ef4444",
						isReady: false
					};
					return {
						state: "warn",
						color: "#f59e0b",
						isReady: false
					};
				}
				if (status.geminiApiKey?.configured) return {
					state: "ready",
					color: "#10b981",
					isReady: true
				};
				return {
					state: "needsAuth",
					color: "#f59e0b",
					isReady: false
				};
			}
			const accounts = status.pool?.accounts ?? [];
			const enabled = accounts.filter((a) => a.enabled);
			if (enabled.filter((a) => !isAccountCriticalAuth(a) && !isAccountFullyCooling(a, now)).length > 0) return {
				state: "ready",
				color: "#10b981",
				isReady: true
			};
			const globalCredits = status.useG1Credits === true;
			if (enabled.some((a) => isAccountCreditsAvailable(a, globalCredits, now))) return {
				state: "ready",
				color: "#10b981",
				isReady: true
			};
			if (status.authMode === "pool_fallback" && hasHealthyFallbackKey(status, now)) return {
				state: "ready",
				color: "#10b981",
				isReady: true
			};
			if (accounts.length === 0 && status.auth?.phase === "ok") return {
				state: "ready",
				color: "#10b981",
				isReady: true
			};
			if (enabled.length > 0 && enabled.every((a) => isAccountCriticalAuth(a))) return {
				state: "error",
				color: "#ef4444",
				isReady: false
			};
			if (accounts.length > 0) return {
				state: "warn",
				color: "#f59e0b",
				isReady: false
			};
			if (status.authMode === "pool_fallback" && keys && keys.length > 0) {
				const enabledKeys = keys.filter((k) => k.enabled);
				if (enabledKeys.length > 0 && enabledKeys.every((k) => k.authInvalid === true)) return {
					state: "error",
					color: "#ef4444",
					isReady: false
				};
				return {
					state: "warn",
					color: "#f59e0b",
					isReady: false
				};
			}
			return {
				state: "needsAuth",
				color: "#f59e0b",
				isReady: false
			};
		}
		//#endregion
		//#region src/client/hooks/useTranslation.ts
		function useAgyTranslation(locale) {
			const [, rerender] = useState$1(0);
			useEffect$1(() => locale.subscribe(() => rerender((revision) => revision + 1)), []);
			return locale.bind(NS);
		}
		//#endregion
		//#region src/common/credential-order.ts
		/** Canonical unified-order token for a Gemini API Key pool entry. */
		function credentialTokenForKey(keyId) {
			return geminiKeyAccountId(keyId);
		}
		/**
		* Resolve an interleaved ordered list of OAuth accounts and Gemini API Keys.
		* Honors `savedOrder` while pruning deleted entries, deduplicating, and appending
		* newly added OAuth accounts followed by newly added Gemini keys.
		*/
		function resolveUnifiedCredentialOrder(oauthIds, keyIds, savedOrder) {
			const oauthSet = new Set(oauthIds);
			const keySet = new Set(keyIds);
			const seenTokens = /* @__PURE__ */ new Set();
			const out = [];
			for (const rawItem of savedOrder ?? []) {
				const raw = typeof rawItem === "string" ? rawItem.trim() : "";
				if (raw === "") continue;
				if (oauthSet.has(raw)) {
					if (!seenTokens.has(raw)) {
						seenTokens.add(raw);
						out.push({
							kind: "oauth",
							id: raw,
							token: raw
						});
					}
					continue;
				}
				const kid = isGeminiKeyAccountId(raw) ? extractGeminiKeyId(raw) : raw;
				if (kid && keySet.has(kid)) {
					const token = geminiKeyAccountId(kid);
					if (!seenTokens.has(token)) {
						seenTokens.add(token);
						out.push({
							kind: "gemini_key",
							id: kid,
							token
						});
					}
				}
			}
			for (const id of oauthIds) if (!seenTokens.has(id)) {
				seenTokens.add(id);
				out.push({
					kind: "oauth",
					id,
					token: id
				});
			}
			for (const id of keyIds) {
				const token = geminiKeyAccountId(id);
				if (!seenTokens.has(token)) {
					seenTokens.add(token);
					out.push({
						kind: "gemini_key",
						id,
						token
					});
				}
			}
			return out;
		}
		/** Move one credential token by `delta` positions, returning `null` if out of bounds. */
		function moveUnifiedCredential(tokens, token, delta) {
			const idx = tokens.indexOf(token);
			if (idx === -1) return null;
			const nextIdx = idx + delta;
			if (nextIdx < 0 || nextIdx >= tokens.length || nextIdx === idx) return null;
			const next = [...tokens];
			const [moved] = next.splice(idx, 1);
			if (moved === void 0) return null;
			next.splice(nextIdx, 0, moved);
			return next;
		}
		//#endregion
		//#region src/client/sections/account-alias.ts
		function accountDisplayAlias$1(t, acc, index) {
			if (acc === void 0) return "";
			if (!(acc.defaultAlias === true || acc.defaultAlias === void 0 && acc.systemHome === true)) return acc.alias ?? "";
			if (acc.systemHome === true) return t("account.defaultAlias");
			if (index < 0) return acc.alias ?? "";
			return t("account.aliasDefault", { number: index + 1 });
		}
		//#endregion
		//#region src/client/hooks/useAccounts.ts
		function useAccounts(deps) {
			const actionFailed = () => {
				deps.showToast(deps.t("api.genericError"), "error");
			};
			return {
				...reorderActions(deps, actionFailed),
				...lifecycleActions(deps, actionFailed),
				...quotaActions(deps, actionFailed),
				...extrasActions(deps, actionFailed)
			};
		}
		function reorderActions(deps, actionFailed) {
			const { status, refresh, showToast, setLoadingAction, t } = deps;
			const reorderAccounts = async (newIds) => {
				setLoadingAction("pool:reorder");
				const res = await postPool("reorder", { ids: newIds });
				setLoadingAction(null);
				if (res && res.ok) {
					await refresh();
					showToast(t("account.reordered"), "success");
				} else actionFailed();
			};
			const moveAccount = async (accId, delta) => {
				const ids = (status?.pool?.accounts ?? []).map((a) => a.id);
				const idx = ids.indexOf(accId);
				if (idx === -1) return;
				const newIdx = idx + delta;
				if (newIdx < 0 || newIdx >= ids.length) return;
				const [moved] = ids.splice(idx, 1);
				if (moved) ids.splice(newIdx, 0, moved);
				await reorderAccounts(ids);
			};
			const reorderCredentials = async (newTokens) => {
				setLoadingAction("pool:reorder");
				const res = await postJson("/plugins/agy-link/config", {
					key: "credentialOrder",
					value: newTokens
				});
				setLoadingAction(null);
				if (res && res.ok) {
					await refresh();
					showToast(t("account.reordered"), "success");
				} else actionFailed();
			};
			const moveCredential = async (token, delta) => {
				const next = moveUnifiedCredential(resolveUnifiedCredentialOrder((status?.pool?.accounts ?? []).map((a) => a.id), (status?.geminiKeyPool?.keys ?? []).map((k) => k.id), status?.credentialOrder).map((r) => r.token), token, delta);
				if (!next) return;
				await reorderCredentials(next);
			};
			return {
				reorderAccounts,
				moveAccount,
				reorderCredentials,
				moveCredential
			};
		}
		function lifecycleActions(deps, actionFailed) {
			const { refresh, showToast, setLoadingAction, t, setOptimisticActiveByFamily, aliasInputs, setEditingAliasId } = deps;
			const saveAlias = async (id) => {
				const alias = (aliasInputs[id] ?? "").trim();
				if (alias === "") {
					showToast(t("account.renameEmpty"), "error");
					return;
				}
				setLoadingAction(`alias:${id}`);
				try {
					const res = await postPool("alias", {
						id,
						alias
					});
					if (res === null || res?.ok === false) {
						actionFailed();
						return;
					}
					await refresh();
					setEditingAliasId(null);
					showToast(t("account.renamed"), "success");
				} finally {
					setLoadingAction(null);
				}
			};
			const setActiveAccount = async (id, family = "google") => {
				setOptimisticActiveByFamily((prev) => ({
					...prev,
					[family]: id
				}));
				setLoadingAction(`active:${id}:${family}`);
				const clearOpt = () => {
					setOptimisticActiveByFamily((prev) => {
						if (prev[family] !== id) return prev;
						const next = { ...prev };
						delete next[family];
						return next;
					});
				};
				try {
					const res = await postPool("set-active", {
						id,
						family
					});
					if (res && res.ok) {
						await refresh();
						showToast(t("account.activeSet"), "success");
					} else {
						clearOpt();
						showToast(res?.error || t("account.activeSetFailed"), "error");
					}
				} catch {
					clearOpt();
					showToast(t("account.activeSetFailed"), "error");
				} finally {
					clearOpt();
					setLoadingAction(null);
				}
			};
			const removeAccount = async (id, alias) => {
				setLoadingAction(`remove:${id}`);
				const res = await postPool("remove", { id });
				if (res === null || res?.ok === false) {
					setLoadingAction(null);
					actionFailed();
					return;
				}
				await refresh();
				setLoadingAction(null);
				showToast(t("account.removed", { alias }), "info");
			};
			const toggleAccountEnabled = async (acc) => {
				const nextState = !acc.enabled;
				setLoadingAction(`enable:${acc.id}`);
				const res = await postPool("enable", {
					id: acc.id,
					enabled: nextState
				});
				if (res === null || res?.ok === false) {
					setLoadingAction(null);
					actionFailed();
					return;
				}
				await refresh();
				setLoadingAction(null);
				const accounts = deps.status?.pool?.accounts ?? [];
				const displayAlias = accountDisplayAlias$1(deps.t, acc, accounts.indexOf(acc));
				showToast(t(nextState ? "account.enabledToast" : "account.disabledToast", { alias: displayAlias }), "success");
			};
			return {
				setActiveAccount,
				removeAccount,
				toggleAccountEnabled,
				saveAlias
			};
		}
		function quotaActions(deps, actionFailed) {
			const { refresh, showToast, setLoadingAction, t, proxyInputs, setEditingProxyId } = deps;
			const refreshQuota = async (id) => {
				setLoadingAction(id ? `refresh:${id}` : "refresh:all");
				try {
					const res = await postPool("refresh-quota", { id });
					if (res === null || res?.ok === false) {
						actionFailed();
						return;
					}
					await refresh();
					if (res?.alreadyRunning === true) {
						showToast(t("quota.refreshInProgress"), "info");
						return;
					}
					showToast(res?.pending === true ? t("quota.refreshStarted") : t("quota.refreshed"), res?.pending === true ? "info" : "success");
				} finally {
					setLoadingAction(null);
				}
			};
			const warmupAccount = async (id) => {
				setLoadingAction(id ? `warmup:${id}` : "warmup:all");
				try {
					const res = await postPool("warmup", {
						...id ? { id } : { all: true },
						force: false,
						ignoreFailureBackoff: true
					});
					if (res === null || res?.ok === false) {
						actionFailed();
						return;
					}
					await refresh();
					if (res?.alreadyRunning === true) {
						showToast(t("warmup.alreadyRunning"), "info");
						return;
					}
					showToast(t("warmup.started"), "info");
				} finally {
					setLoadingAction(null);
				}
			};
			const saveProxy = async (id) => {
				setLoadingAction(`proxy:${id}`);
				const proxyUrl = proxyInputs[id];
				const res = await postPool("proxy", {
					id,
					proxyUrl
				});
				if (res === null || res?.ok === false) {
					setLoadingAction(null);
					actionFailed();
					return;
				}
				setEditingProxyId(null);
				await refresh();
				setLoadingAction(null);
				showToast(t("proxy.saved"), "success");
			};
			const clearCooldown = async (id, family) => {
				setLoadingAction(`clearCooldown:${id ?? "all"}:${family ?? "all"}`);
				const res = await postPool("clear-cooldown", {
					...id ? { id } : {},
					...family ? { family } : {}
				});
				if (res === null || res?.ok === false) {
					setLoadingAction(null);
					actionFailed();
					return;
				}
				await refresh();
				setLoadingAction(null);
				showToast(t("account.clearCooldownDone"), "success");
			};
			return {
				refreshQuota,
				warmupAccount,
				saveProxy,
				clearCooldown
			};
		}
		function extrasActions(deps, actionFailed) {
			const { refresh, showToast, setLoadingAction, t } = deps;
			const claimResetCard = async (id, resetId) => {
				setLoadingAction(`claimReset:${id}:${resetId}`);
				try {
					const res = await postPool("claim-reset", {
						id,
						resetId
					});
					if (res === null || res?.ok === false) {
						showToast(typeof res?.error === "string" && res.error ? res.error : t("api.genericError"), "error");
						return;
					}
					await refresh();
					showToast(t("account.resetClaimed"), "success");
				} finally {
					setLoadingAction(null);
				}
			};
			const setAccountCreditsOverride = async (id, useG1Credits) => {
				setLoadingAction(`credits:${id}`);
				try {
					const res = await postPool("credits", {
						id,
						useG1Credits
					});
					if (res === null || res?.ok === false) {
						actionFailed();
						return;
					}
					await refresh();
					showToast(t("account.creditsSaved"), "success");
				} finally {
					setLoadingAction(null);
				}
			};
			const refreshAccountCredits = async (id) => {
				setLoadingAction(`creditsCheck:${id}`);
				try {
					const res = await postPool("credits", {
						id,
						refresh: true
					});
					if (res === null || res?.ok === false) {
						actionFailed();
						return;
					}
					await refresh();
					showToast(typeof res.balance === "number" ? t("account.creditsBalanceToast", { count: res.balance }) : t("account.creditsCheckUnavailable"), typeof res.balance === "number" ? "success" : "info");
				} finally {
					setLoadingAction(null);
				}
			};
			const saveGeminiKey = async (payload) => {
				setLoadingAction("config:geminiKey");
				try {
					const res = await postJson("/plugins/agy-link/config/gemini-key", payload);
					if (res === null || res?.ok === false) {
						showToast(typeof res?.error === "string" && res.error ? res.error : t("api.genericError"), "error");
						return false;
					}
					await refresh();
					const msg = payload.action === "add" ? t("geminiKey.keyAdded") : payload.action === "remove" ? t("geminiKey.keyRemoved") : payload.action === "clear-cooldown" ? t("geminiKey.cooldownCleared") : payload.action === "update" || payload.action === "enable" || payload.action === "set-active" || payload.action === "reorder" ? t("geminiKey.keyUpdated") : payload.clear ? t("geminiKey.cleared") : t("geminiKey.saved");
					showToast(msg, "success");
					return true;
				} finally {
					setLoadingAction(null);
				}
			};
			return {
				claimResetCard,
				setAccountCreditsOverride,
				refreshAccountCredits,
				saveGeminiKey
			};
		}
		//#endregion
		//#region src/client/hooks/useAuthFlow.ts
		function toSafeMessage(t, code) {
			const key = `auth.code.${code ?? ""}`;
			return code && key in en ? t(key) : t("api.genericError");
		}
		async function startPoolBeginRequest(payload, actionKey, deps) {
			const { refresh, showToast, setLoadingAction, t, flowStartedRef } = deps;
			setLoadingAction(actionKey);
			const res = await postPool("begin-add", payload);
			setLoadingAction(null);
			if (res && res.ok) {
				flowStartedRef.current = true;
				await refresh();
				showToast(res.browserOpened ? t("auth.browserOpened") : t("auth.browserManual"), res.browserOpened ? "info" : "warn");
			} else showToast(res?.code ? toSafeMessage(t, res.code) : t("auth.startFailed"), "error");
		}
		function useAuthFlow({ status, refresh, showToast, setLoadingAction, t }) {
			const [aliasInput, setAliasInput] = useState$1("");
			const [addingAccount, setAddingAccount] = useState$1(false);
			const [importMode, setImportMode] = useState$1(false);
			const [reauthAccountId, setReauthAccountId] = useState$1(null);
			const [authCodeInput, setAuthCodeInput] = useState$1("");
			const [addProxyInput, setAddProxyInput] = useState$1("");
			const [tokenInput, setTokenInput] = useState$1("");
			const flowStartedRef = useRef(false);
			const safeMessage = (code) => toSafeMessage(t, code);
			const beginDeps = {
				refresh,
				showToast,
				setLoadingAction,
				t,
				flowStartedRef
			};
			const resetForm = () => {
				setAuthCodeInput("");
				setAliasInput("");
				setAddProxyInput("");
				setTokenInput("");
				setImportMode(false);
				setReauthAccountId(null);
			};
			useEffect$1(() => {
				if (!addingAccount || !flowStartedRef.current) return;
				const pa = status?.poolAuth;
				if (!pa) return;
				if (pa.phase === "done") {
					flowStartedRef.current = false;
					setAddingAccount(false);
					resetForm();
					showToast(safeMessage(pa.code), "success");
				} else if (pa.phase === "failed") {
					flowStartedRef.current = false;
					showToast(safeMessage(pa.code), "error");
				}
			}, [
				addingAccount,
				status?.poolAuth?.phase,
				status?.poolAuth?.code
			]);
			const handleBeginAddAccount = async () => {
				const alias = aliasInput.trim();
				const proxyUrl = addProxyInput.trim();
				await startPoolBeginRequest({
					...reauthAccountId ? { accountId: reauthAccountId } : {},
					...alias ? { alias } : {},
					...proxyUrl ? { proxyUrl } : {}
				}, "pool:beginAdd", beginDeps);
			};
			const handleBeginReauth = async (acc) => {
				setAddingAccount(true);
				setImportMode(false);
				setReauthAccountId(acc.id);
				setAliasInput(acc.alias);
				setAddProxyInput(acc.proxyUrl ?? "");
				setAuthCodeInput("");
				await startPoolBeginRequest({
					accountId: acc.id,
					...acc.proxyUrl ? { proxyUrl: acc.proxyUrl } : {}
				}, `reauth:${acc.id}`, beginDeps);
			};
			const handleCompleteAddAccount = async () => {
				if (!authCodeInput.trim()) return;
				setLoadingAction("pool:completeAdd");
				const res = await postPool("complete-add", { code: authCodeInput.trim() });
				setLoadingAction(null);
				if (res && res.ok) {
					flowStartedRef.current = false;
					resetForm();
					setAddingAccount(false);
					await refresh();
					showToast(safeMessage(res.code), "success");
				} else showToast(safeMessage(res?.code), "error");
			};
			const handleCancelAddAccount = async () => {
				flowStartedRef.current = false;
				await postPool("cancel-add", {});
				resetForm();
				setAddingAccount(false);
				await refresh();
			};
			const handleImportToken = async () => {
				if (!tokenInput.trim()) return;
				setLoadingAction("pool:importToken");
				const res = await postPool("import", {
					token: tokenInput.trim(),
					...aliasInput.trim() ? { alias: aliasInput.trim() } : {},
					...addProxyInput.trim() ? { proxyUrl: addProxyInput.trim() } : {}
				});
				setLoadingAction(null);
				if (res && res.ok) {
					resetForm();
					setAddingAccount(false);
					await refresh();
					showToast(`${t("auth.importSuccess")}${res.email ? ` (${res.email})` : ""}`, "success");
				} else showToast(res?.error ? `${t("auth.importFailed")}: ${res.error}` : t("auth.importFailed"), "error");
			};
			const poolAuth = status?.poolAuth;
			const flowPhase = poolAuth?.phase ?? "idle";
			return {
				addingAccount,
				setAddingAccount,
				importMode,
				setImportMode,
				reauthAccountId,
				aliasInput,
				setAliasInput,
				addProxyInput,
				setAddProxyInput,
				authCodeInput,
				setAuthCodeInput,
				tokenInput,
				setTokenInput,
				safeMessage,
				handleBeginAddAccount,
				handleBeginReauth,
				handleCompleteAddAccount,
				handleCancelAddAccount,
				handleImportToken,
				poolAuth,
				flowPhase,
				flowActive: flowPhase === "waiting" || flowPhase === "exchanging"
			};
		}
		//#endregion
		//#region src/client/hooks/useConfig.ts
		function useConfig({ status, refresh, showToast, setLoadingAction, t }) {
			const hiddenPendingRef = useRef(null);
			const selectedPendingRef = useRef(null);
			const actionFailed = () => {
				showToast(t("api.genericError"), "error");
			};
			const setCfg = async (key, value) => {
				setLoadingAction(`config:${key}`);
				const res = await postConfig(key, value);
				if (res === null || res?.ok === false) {
					setLoadingAction(null);
					actionFailed();
					return;
				}
				await refresh();
				setLoadingAction(null);
			};
			const toggleModelHidden = async (id, hide) => {
				const next = new Set(hiddenPendingRef.current ?? status?.hiddenModels ?? []);
				if (hide) next.add(id);
				else next.delete(id);
				hiddenPendingRef.current = next;
				try {
					await setCfg("hiddenModels", Array.from(next));
				} finally {
					if (hiddenPendingRef.current === next) hiddenPendingRef.current = null;
				}
			};
			/**
			* Replace the picker-facing allow-list in ONE write.
			*
			* An EMPTY list means "no restriction" (every model shows) — that is the
			* shipped default, and it is also why the panel computes the whole next set
			* itself instead of toggling one id at a time: leaving "no restriction"
			* state requires knowing what was implicitly visible.
			*
			* The PENDING array is written before the request and read by rapid
			* follow-up clicks, so two fast clicks compose instead of the second
			* overwriting the first with a stale snapshot.
			*/
			const setSelectedModels = async (ids) => {
				const next = [...ids];
				selectedPendingRef.current = next;
				try {
					await setCfg("selectedModels", next);
				} finally {
					if (selectedPendingRef.current === next) selectedPendingRef.current = null;
				}
			};
			const setMode = async (mode) => {
				setLoadingAction(`mode:${mode}`);
				const res = await postPool("mode", { mode });
				if (res === null || res?.ok === false) {
					setLoadingAction(null);
					actionFailed();
					return;
				}
				await refresh();
				setLoadingAction(null);
			};
			return {
				setCfg,
				toggleModelHidden,
				setSelectedModels,
				setMode
			};
		}
		//#endregion
		//#region src/client/ui/Button.ts
		const ghostStyle = {
			background: "transparent",
			border: "none",
			color: "inherit",
			cursor: "pointer"
		};
		const pillStyle = {
			background: "var(--agy-bg-header)",
			border: "1px solid var(--agy-border-card)",
			borderRadius: "999px",
			cursor: "pointer",
			padding: "3px 10px",
			fontSize: "11.5px",
			fontWeight: 600,
			lineHeight: 1.5,
			color: "var(--agy-text-primary)",
			display: "inline-flex",
			alignItems: "center",
			gap: "6px",
			boxShadow: "var(--agy-shadow-card)",
			flexShrink: 0,
			whiteSpace: "nowrap"
		};
		const dashedStyle = {
			width: "100%",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			gap: "5px",
			marginTop: "6px",
			padding: "5px 10px",
			fontSize: "11px",
			fontWeight: 600,
			cursor: "pointer",
			background: "var(--agy-bg-subbox)",
			border: "1px dashed var(--agy-border-box)",
			borderRadius: "6px"
		};
		const VARIANTS = {
			default: {
				md: S.btn,
				sm: S.btnSm
			},
			primary: {
				md: S.btnPrimary,
				sm: S.btnSmPrimary
			},
			danger: {
				md: S.btnDanger,
				sm: S.btnDanger
			},
			ghost: {
				md: ghostStyle,
				sm: ghostStyle
			},
			seg: {
				md: S.segBtn,
				sm: S.segBtn
			},
			segActive: {
				md: S.segBtnActive,
				sm: S.segBtnActive
			},
			pill: {
				md: pillStyle,
				sm: pillStyle
			},
			dashed: {
				md: dashedStyle,
				sm: dashedStyle
			}
		};
		function Button(props) {
			const { variant = "default", size = "md", style, className, children, ...rest } = props;
			const merged = {
				...VARIANTS[variant][size],
				...style ?? {}
			};
			const attrs = {
				type: "button",
				...rest,
				style: merged
			};
			if (className !== void 0) attrs.className = className;
			return Array.isArray(children) ? h$1("button", attrs, ...children) : h$1("button", attrs, children);
		}
		//#endregion
		//#region src/client/ui/Spinner.ts
		function Spinner() {
			return h$1("span", { className: "agy-spinner" });
		}
		//#endregion
		//#region src/client/ui/Toast.ts
		const TYPE_STYLES = {
			success: {
				background: "var(--agy-toast-success-bg)",
				border: "1px solid var(--agy-toast-success-border)",
				color: "var(--agy-toast-success-text)"
			},
			info: {
				background: "var(--agy-toast-info-bg)",
				border: "1px solid var(--agy-toast-info-border)",
				color: "var(--agy-toast-info-text)"
			},
			warn: {
				background: "var(--agy-toast-warn-bg)",
				border: "1px solid var(--agy-toast-warn-border)",
				color: "var(--agy-toast-warn-text)"
			},
			error: {
				background: "var(--agy-toast-error-bg)",
				border: "1px solid var(--agy-toast-error-border)",
				color: "var(--agy-toast-error-text)"
			}
		};
		function Toast({ toast, onClose, t }) {
			if (!toast) return null;
			const style = TYPE_STYLES[toast.type];
			return h$1("div", { style: {
				...S.noticeBanner,
				...style
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "8px",
				fontWeight: 600
			} }, uiIcon(toast.type === "success" ? "check" : toast.type === "error" || toast.type === "warn" ? "alert" : "globe", 14, style.color), h$1("span", null, toast.text)), h$1("button", {
				type: "button",
				style: {
					background: "transparent",
					border: "none",
					color: "inherit",
					cursor: "pointer",
					padding: "0 4px",
					opacity: .8,
					display: "inline-flex",
					alignItems: "center"
				},
				onClick: onClose,
				"aria-label": t("aria.closeToast")
			}, uiIcon("x", 12)));
		}
		//#endregion
		//#region src/client/ui/Row.ts
		/** Shared label + single-line ellipsized description block for settings rows. */
		function rowCaption(title, desc) {
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				minWidth: 0,
				flex: "1 1 180px"
			} }, h$1("span", { style: {
				color: "var(--agy-text-primary)",
				fontWeight: 600,
				fontSize: "12.5px"
			} }, title), desc !== void 0 ? h$1("span", {
				style: S.mutedLine,
				title: desc
			}, desc) : null);
		}
		function Row({ left, right, style }) {
			return h$1("div", {
				className: "agy-row",
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					flexWrap: "wrap",
					gap: "8px 12px",
					minWidth: 0,
					...style ?? {}
				}
			}, left, right);
		}
		//#endregion
		//#region src/client/ui/SegGroup.ts
		function segGroup(children) {
			return h$1("div", {
				className: "agy-seg-group",
				"data-count": String(children.filter(Boolean).length),
				style: S.segGroup
			}, ...children);
		}
		//#endregion
		//#region src/client/ui/Select.ts
		function Select({ value, options, onChange, ariaLabel, title, disabled, style }) {
			return h$1("select", {
				className: "agy-select",
				...ariaLabel !== void 0 ? { "aria-label": ariaLabel } : {},
				...title !== void 0 ? { title } : {},
				style: {
					...S.select,
					...style ?? {}
				},
				value,
				disabled,
				onChange
			}, options.map((option) => h$1("option", {
				key: option.value,
				value: option.value
			}, option.label)));
		}
		//#endregion
		//#region src/common/account-models.ts
		const FAMILY_LABELS = {
			google: "Gemini",
			argon: "Argon",
			anthropic: "Claude",
			openai: "OpenAI",
			unknown: "Other"
		};
		const QUOTA_FAMILIES = [
			"google",
			"argon",
			"anthropic",
			"openai"
		];
		function familyLabelOf(family) {
			return FAMILY_LABELS[family] ?? "Other";
		}
		function isInternalNoiseSlug(id) {
			const lower = id.trim().toLowerCase();
			return /-sonar$/i.test(lower) || /-image(?:$|-)/i.test(lower);
		}
		function isEffortFoldableSlug(id) {
			const lower = id.trim().toLowerCase();
			return lower.startsWith("gemini") || lower.startsWith("argon") || lower.startsWith("claude");
		}
		function stripTieredSuffix(id) {
			return id.endsWith("-tiered") && id.length > 7 ? id.slice(0, -7) : id;
		}
		function canonicalQuotaBaseId(rawId) {
			const trimmed = rawId.trim().toLowerCase();
			if (!isEffortFoldableSlug(trimmed)) return { base: trimmed };
			const split = splitEffortSuffix(trimmed);
			if (split.effort !== void 0) return {
				base: stripTieredSuffix(split.base),
				effort: split.effort
			};
			return { base: stripTieredSuffix(trimmed) };
		}
		function cleanFallbackDisplayName(rawName, baseId, effort) {
			const name = typeof rawName === "string" ? rawName.trim() : "";
			if (name === "" || name.toLowerCase() === baseId.toLowerCase()) return baseId;
			let cleaned = name;
			if (isEffortFoldableSlug(baseId)) {
				cleaned = cleaned.replace(/\s*\(tiered\)\s*$/i, "").trim();
				if (effort) {
					const effLabel = effort === "xhigh" ? "(?:xhigh|extra)" : effort;
					cleaned = cleaned.replace(new RegExp(`\\s*\\(?${effLabel}\\)?\\s*$`, "i"), "").replace(/\s*\(tiered\)\s*$/i, "").trim();
				}
			}
			return cleaned !== "" ? cleaned : baseId;
		}
		function collectAccountQuotaModels(acc) {
			const out = [];
			for (const fam of QUOTA_FAMILIES) {
				const models = acc.quotas?.[fam]?.models;
				if (!Array.isArray(models)) continue;
				for (const model of models) if (model && typeof model.modelId === "string" && model.modelId.trim() !== "") out.push({
					family: fam,
					model
				});
			}
			return out;
		}
		function pickQuotaStats(matches) {
			let minFrac;
			let bestReset;
			for (const m of matches) {
				if (typeof m.remainingFraction === "number" && Number.isFinite(m.remainingFraction)) {
					if (minFrac === void 0 || m.remainingFraction < minFrac) {
						minFrac = m.remainingFraction;
						if (m.resetTime) bestReset = m.resetTime;
					}
				}
				if (!bestReset && m.resetTime) bestReset = m.resetTime;
			}
			return {
				...minFrac === void 0 ? {} : { remainingFraction: minFrac },
				...bestReset ? { resetTime: bestReset } : {}
			};
		}
		function projectFromAuthoritativeCatalog(acc, catalogModels) {
			const quotaModels = collectAccountQuotaModels(acc);
			const seenIds = /* @__PURE__ */ new Set();
			const rows = [];
			for (const entry of catalogModels) {
				if (!entry || typeof entry.id !== "string") continue;
				const id = entry.id.trim();
				const lowerId = id.toLowerCase();
				if (id === "" || seenIds.has(lowerId)) continue;
				seenIds.add(lowerId);
				const name = typeof entry.name === "string" && entry.name.trim() !== "" ? entry.name.trim() : id;
				const family = modelFamilyOf(id);
				const efforts = normalizeEfforts(entry.efforts);
				let stats = pickQuotaStats(quotaModels.filter(({ model }) => {
					const raw = model.modelId.trim().toLowerCase();
					return raw === lowerId || canonicalQuotaBaseId(raw).base === lowerId;
				}).map(({ model }) => model));
				if (stats.remainingFraction === void 0 && !stats.resetTime) {
					const bucket = effectiveFamilyQuota(acc, family);
					const frac = typeof bucket?.remainingFraction === "number" ? bucket.remainingFraction : typeof bucket?.weeklyFraction === "number" ? bucket.weeklyFraction : void 0;
					const reset = bucket?.resetTime || bucket?.weeklyResetTime || void 0;
					stats = {
						...frac === void 0 ? {} : { remainingFraction: frac },
						...reset ? { resetTime: reset } : {}
					};
				}
				rows.push({
					id,
					name,
					family,
					familyLabel: familyLabelOf(family),
					efforts,
					...stats
				});
			}
			return rows;
		}
		function projectFromQuotaFallback(acc) {
			const quotaModels = collectAccountQuotaModels(acc);
			const items = [];
			const byIdKey = /* @__PURE__ */ new Map();
			const byNameKey = /* @__PURE__ */ new Map();
			for (const { family: rawFam, model } of quotaModels) {
				const rawId = model.modelId.trim();
				if (rawId === "" || isInternalNoiseSlug(rawId)) continue;
				const { base, effort } = canonicalQuotaBaseId(rawId);
				const detected = modelFamilyOf(base);
				const family = detected !== "unknown" ? detected : rawFam;
				const cleanName = cleanFallbackDisplayName(model.displayName, base, effort);
				const idKey = `${family}::${base}`;
				const nameKey = `${family}::name::${cleanName.toLowerCase()}`;
				let item = byIdKey.get(idKey) ?? byNameKey.get(nameKey);
				if (!item) {
					item = {
						id: base,
						name: cleanName,
						family,
						efforts: /* @__PURE__ */ new Set()
					};
					items.push(item);
				} else if (item.name === item.id && cleanName !== base) item.name = cleanName;
				byIdKey.set(idKey, item);
				byNameKey.set(nameKey, item);
				if (effort) item.efforts.add(effort);
				if (typeof model.remainingFraction === "number" && Number.isFinite(model.remainingFraction)) {
					if (item.remainingFraction === void 0 || model.remainingFraction < item.remainingFraction) {
						item.remainingFraction = model.remainingFraction;
						if (model.resetTime) item.resetTime = model.resetTime;
					}
				}
				if (!item.resetTime && model.resetTime) item.resetTime = model.resetTime;
			}
			return items.map((item) => ({
				id: item.id,
				name: item.name,
				family: item.family,
				familyLabel: familyLabelOf(item.family),
				efforts: normalizeEfforts(item.efforts),
				...item.remainingFraction === void 0 ? {} : { remainingFraction: item.remainingFraction },
				...item.resetTime ? { resetTime: item.resetTime } : {}
			}));
		}
		/**
		* Build the exact, 0-redundancy model list to display on an account card.
		* Prefers the account's own discovered `agy models` catalog when available,
		* and falls back to deduplicating/cleaning raw REST quota rows otherwise.
		*/
		function buildAccountModelRows(acc, catalogModels) {
			if (Array.isArray(catalogModels) && catalogModels.length > 0) return projectFromAuthoritativeCatalog(acc, catalogModels);
			return projectFromQuotaFallback(acc);
		}
		/**
		* Whether an account has access to a given secondary quota family
		* (`anthropic` / `openai`). When the account's own discovered `agy models`
		* catalog is available, it is authoritative — stale cached quota buckets
		* (`updateAccountQuotas` only merges), mirrored third-party buckets, or
		* leftover cooldowns must not override it. Otherwise falls back to cached
		* quota buckets and active cooldowns.
		*/
		function accountHasFamilyAccess(acc, family, catalogModels, now = Date.now()) {
			if (Array.isArray(catalogModels) && catalogModels.length > 0) return catalogModels.some((m) => modelFamilyOf(m.id) === family);
			if (acc.quotas?.[family] !== void 0) return true;
			const cd = acc.cooldowns?.[family];
			if (cd && cd.cooldownUntil > now) return true;
			return !(acc.quotas !== void 0 && Object.keys(acc.quotas).length > 0 || acc.cooldowns !== void 0 && Object.keys(acc.cooldowns).length > 0 || Array.isArray(catalogModels));
		}
		//#endregion
		//#region src/common/account-duplicates.ts
		function normalizeAccountEmail(email) {
			return (email ?? "").trim().toLowerCase();
		}
		/**
		* The OTHER aliases sharing this account's email — what the badge tooltip shows
		* ("also added as …"). Empty when the account is unique.
		*/
		function siblingAliases(acc, accounts) {
			const email = normalizeAccountEmail(acc.email);
			if (email === "") return [];
			const self = acc.alias !== void 0 && acc.alias !== "" ? acc.alias : acc.id;
			return accounts.filter((other) => other.id !== acc.id && normalizeAccountEmail(other.email) === email).map((other) => {
				const label = other.alias !== void 0 && other.alias !== "" ? other.alias : other.id;
				return label === self ? `${label} (${other.id})` : label;
			});
		}
		//#endregion
		//#region src/client/sections/duplicate-badge.ts
		/**
		* Renders null unless another row in the pool carries the same Google email.
		* Two rows for one account share one quota and one credential identity, so the
		* pool over-reports capacity and the Windows credential slot thrashes between
		* them; the badge names the siblings instead of silently double-counting.
		*/
		function renderDuplicateBadge(t, acc, accounts) {
			const siblings = siblingAliases(acc, accounts);
			if (siblings.length === 0) return null;
			return h$1("span", {
				style: {
					...S.badgeTag,
					background: "var(--agy-badge-email-bg)",
					color: "#b45309",
					border: "1px solid #fcd34d",
					gap: "3px",
					fontSize: "10px",
					padding: "1px 5px",
					fontWeight: 700,
					whiteSpace: "nowrap",
					flexShrink: 0
				},
				title: t("status.duplicateTitle") + ": " + siblings.join(", ")
			}, uiIcon("alert", 10, "#b45309"), t("status.duplicate"));
		}
		//#endregion
		//#region src/client/sections/active-account-ids.ts
		function resolveFamilyActiveIds(pool, optimisticActiveByFamily, optimisticActiveId) {
			const out = {};
			for (const fam of QUOTA_FAMILIES$1) out[fam] = optimisticActiveByFamily?.[fam] ?? (fam === "google" ? optimisticActiveId ?? void 0 : void 0) ?? pool?.resolvedActiveAccountIds?.[fam] ?? (fam === "google" ? pool?.activeAccountId ?? pool?.lastActiveAccountId ?? pool?.activeAccountIds?.google ?? pool?.primaryAccountId : pool?.activeAccountIds?.[fam]);
			return out;
		}
		function resolveFamilyPinnedIds(pool, optimisticActiveByFamily, optimisticActiveId) {
			const out = {};
			for (const fam of QUOTA_FAMILIES$1) out[fam] = optimisticActiveByFamily?.[fam] ?? (fam === "google" ? optimisticActiveId ?? void 0 : void 0) ?? (fam === "google" ? pool?.activeAccountIds?.google ?? pool?.lastActiveAccountId : pool?.activeAccountIds?.[fam]);
			return out;
		}
		//#endregion
		//#region src/common/plan-tier.ts
		function groupName(g) {
			return (g.name ?? g.displayName ?? "").toLowerCase();
		}
		function groupDesc(g) {
			return (g.description ?? "").toLowerCase();
		}
		function isDedicatedArgonGroup(g) {
			if (groupName(g).includes("argon")) return true;
			return (g.buckets ?? []).some((b) => {
				const id = (b.id ?? b.bucketId ?? "").toLowerCase();
				const dn = (b.name ?? b.displayName ?? "").toLowerCase();
				return id.includes("argon") || dn.includes("argon");
			});
		}
		function isGeminiGroup(g) {
			if (isDedicatedArgonGroup(g)) return false;
			return groupName(g).includes("gemini") || groupDesc(g).includes("gemini");
		}
		/**
		* The UNMETERED 5-hour placeholder a free-tier account reports: frozen at 100%
		* with a reset that is always ~5h away. It is not a paid window — reading it as
		* one badged a free account "Pro" purely because of the placeholder
		* (2026-11-23). A real 5-hour window that has been used is < 100%.
		*/
		function isUnmetered5hPlaceholder(q, now) {
			if (typeof q?.remainingFraction !== "number" || q.remainingFraction < .999) return false;
			if (typeof q.resetTime !== "string" || q.resetTime === "") return false;
			const refNow = typeof q.updatedAt === "number" && Number.isFinite(q.updatedAt) && q.updatedAt > 0 ? q.updatedAt : now;
			const ms = Date.parse(q.resetTime) - refNow;
			return ms > 162e5 && ms < 1872e4;
		}
		/** True when a resetTime string encodes the Unix epoch-0 sentinel (`1970-01-01`). */
		function isEpochZeroReset(resetTime) {
			if (typeof resetTime !== "string" || resetTime.trim() === "") return false;
			const ms = Date.parse(resetTime);
			return Number.isFinite(ms) && ms <= 864e5;
		}
		function hasFiveHourBucket(g) {
			return (g.buckets ?? []).some((b) => {
				const w = (b.window ?? b.id ?? b.bucketId ?? "").toLowerCase();
				return (w.includes("5h") || w.includes("five_hour") || w.includes("5-hour") || w.includes("five")) && !isEpochZeroReset(b.resetTime);
			});
		}
		function isPaidQuota5h(q, now) {
			if (!q || typeof q.remainingFraction !== "number") return false;
			if (isEpochZeroReset(q.resetTime)) return false;
			return !isUnmetered5hPlaceholder(q, now);
		}
		function hasWeeklyBucket(g) {
			return (g.buckets ?? []).some((b) => {
				return (b.window ?? b.id ?? b.bucketId ?? "").toLowerCase().includes("week");
			});
		}
		/**
		* Collect the tier-defining evidence from groups + quotas. Exported for reconciliation.
		*
		* WHY THERE IS NO "Argon is folded into the Gemini pool" EVIDENCE ANY MORE
		* (2026-11-24): that fold used to be proven by the shared Gemini group's
		* description listing Argon as a member, or by Argon models appearing in the
		* catalog. Since agy 1.5.12 the plain `Gemini Models` group enumerates its
		* members for EVERY paid plan ("… Gemini 4 Argon …", see #130), and every paid
		* account's model catalog lists the Argon models — so that signal is true for
		* Pro and Ultra alike. It badged six Pro accounts "Ultra" on the reporting
		* machine (all of them carried the identical description). A description can
		* never distinguish the two, so neither can this function: Ultra now requires a
		* real licence read (see `inferAccountPlanTier`).
		*/
		function collectPlanTierEvidence(input) {
			const groups = input.groups ?? [];
			const now = input.now ?? Date.now();
			const quotas = input.quotas ?? {};
			const argonDedicated = groups.some(isDedicatedArgonGroup) || quotas.argon !== void 0 || input.dedicatedGroups?.includes("argon") === true;
			const geminiGroup = groups.find(isGeminiGroup);
			return {
				argonDedicated,
				has5h: geminiGroup ? hasFiveHourBucket(geminiGroup) : isPaidQuota5h(quotas.google, now) || groups.some((g) => hasFiveHourBucket(g)) || Object.values(quotas).some((q) => isPaidQuota5h(q, now)),
				hasWeekly: geminiGroup ? hasWeeklyBucket(geminiGroup) : typeof quotas.google?.weeklyFraction === "number" || groups.some((g) => hasWeeklyBucket(g)) || Object.values(quotas).some((q) => typeof q?.weeklyFraction === "number")
			};
		}
		function inferAccountPlanTier(input) {
			const groups = input.groups ?? [];
			for (const g of groups) {
				const combined = `${groupName(g)} ${groupDesc(g)}`;
				if (/\b(?:enterprise|business|workspace)\b/i.test(combined)) return "enterprise";
			}
			const ev = collectPlanTierEvidence(input);
			if (input.quotaUnavailable?.reason === "no_summary_access" && !ev.has5h) return "free";
			if (ev.argonDedicated) return "pro";
			if (ev.has5h) return "pro";
			if (ev.hasWeekly) return "free";
		}
		/**
		* True when a PERSISTED tier is contradicted by the evidence in front of us, in
		* which case the stored value is stale and must be recomputed.
		*
		* Each tier has one defining marker, so an absent marker invalidates the tier:
		*  - `free` requires "no 5-hour window" (Free is weekly-only),
		*  - `ultra` without `source === 'acp'` is always recomputed (legacy quota-guessed
		*    Ultra badges had no licence proof); ACP-verified Ultra stays valid unless the
		*    account clearly downgraded to free (`no_summary_access` with no 5h window).
		* Pro / Enterprise are never auto-downgraded here: a weaker probe must not erase
		* a tier that a richer probe (CLI `/usage` or `agy acp`) legitimately detected.
		*/
		function isStalePlanTier(tier, ev, quotaUnavailable, source) {
			if (tier === "free") return ev.has5h;
			if (tier === "ultra") return source === "acp" ? quotaUnavailable?.reason === "no_summary_access" && !ev.has5h : true;
			if (tier === "pro") return quotaUnavailable?.reason === "no_summary_access" && !ev.has5h;
			return false;
		}
		function resolveAccountPlanTier(acc, discoveredModelIds) {
			const pinned = acc.planTierOverride !== void 0 && acc.planTierOverride !== "unknown" ? acc.planTierOverride : void 0;
			if (pinned !== void 0) return pinned;
			const evidence = collectPlanTierEvidence({
				quotas: acc.quotas,
				dedicatedGroups: acc.dedicatedGroups,
				modelIds: discoveredModelIds
			});
			const inferred = inferAccountPlanTier({
				quotas: acc.quotas,
				dedicatedGroups: acc.dedicatedGroups,
				quotaUnavailable: acc.quotaUnavailable,
				modelIds: discoveredModelIds
			});
			const persisted = acc.planTier && acc.planTier !== "unknown" ? acc.planTier : void 0;
			if (persisted === void 0) return inferred;
			if (isStalePlanTier(persisted, evidence, acc.quotaUnavailable, acc.planTierSource)) return inferred ?? persisted;
			return persisted;
		}
		//#endregion
		//#region src/common/quota-pacing.ts
		/**
		* Compare remaining quota fraction against remaining reset window fraction.
		*
		* For example, 80% remaining with 1h left in a 5h window (20% time left) has
		* `surplus = +0.60` ('surplus' — use freely before rollover), whereas 25%
		* remaining with 6d left in a 7d window (85.7% time left) has `surplus = -0.61`
		* ('burning_fast' — will exhaust early at current pace).
		*/
		function computeQuotaPacing(remainingFraction, resetTimeIso, windowMs, now = Date.now(), options) {
			if (typeof remainingFraction !== "number" || !Number.isFinite(remainingFraction) || windowMs <= 0) return {
				status: "unknown",
				timeRemainingFraction: 1,
				elapsedFraction: 0,
				surplus: 0,
				burnMultiplier: 1
			};
			const clampedQuota = Math.max(0, Math.min(1, remainingFraction));
			if (options?.unactivated && clampedQuota >= .999) return {
				status: "unactivated",
				timeRemainingFraction: 1,
				elapsedFraction: 0,
				surplus: 0,
				burnMultiplier: 1
			};
			if (!resetTimeIso) return {
				status: clampedQuota >= .999 ? "unactivated" : "unknown",
				timeRemainingFraction: 1,
				elapsedFraction: 0,
				surplus: 0,
				burnMultiplier: 1
			};
			const resetMs = Date.parse(resetTimeIso);
			if (Number.isNaN(resetMs)) return {
				status: "unknown",
				timeRemainingFraction: 1,
				elapsedFraction: 0,
				surplus: 0,
				burnMultiplier: 1
			};
			const diffMs = resetMs - now;
			if (diffMs <= 0) return {
				status: "reset",
				timeRemainingFraction: 0,
				elapsedFraction: 1,
				surplus: clampedQuota,
				burnMultiplier: 0
			};
			const timeRemainingFraction = Math.max(0, Math.min(1, diffMs / windowMs));
			const elapsedFraction = 1 - timeRemainingFraction;
			const surplus = clampedQuota - timeRemainingFraction;
			const usedFraction = Math.max(0, 1 - clampedQuota);
			const burnMultiplier = elapsedFraction >= .02 ? usedFraction / elapsedFraction : 1;
			let status = "on_track";
			if (elapsedFraction >= .04 && surplus <= -.15) status = "burning_fast";
			else if (surplus >= .15) status = "surplus";
			return {
				status,
				timeRemainingFraction,
				elapsedFraction,
				surplus,
				burnMultiplier
			};
		}
		//#endregion
		//#region src/client/sections/QuotaPanel.ts
		/**
		* Format reset timestamp into readable date/time + relative countdown.
		*/
		function formatQuotaWindow(t, resetTimeStr) {
			if (!resetTimeStr) return {
				resetText: "",
				expired: false
			};
			try {
				const d = new Date(resetTimeStr);
				const diffMs = d.getTime() - Date.now();
				if (Number.isNaN(d.getTime()) || diffMs <= 0) return {
					resetText: "",
					expired: true
				};
				const totalMins = Math.ceil(diffMs / 6e4);
				const days = Math.floor(totalMins / 1440);
				const hours = Math.floor(totalMins % 1440 / 60);
				const mins = totalMins % 60;
				const isWeekly = days >= 1;
				const countdown = days > 0 ? `${days}${t("duration.day")} ${hours}${t("duration.hour")}` : hours > 0 ? `${hours}${t("duration.hour")} ${mins}${t("duration.minute")}` : `${mins}${t("duration.minute")}`;
				const hh = d.getHours().toString().padStart(2, "0");
				const mm = d.getMinutes().toString().padStart(2, "0");
				return {
					resetText: isWeekly ? `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm} (${countdown})` : `${hh}:${mm} (${countdown})`,
					expired: false
				};
			} catch {
				return {
					resetText: "",
					expired: true
				};
			}
		}
		function getQuotaColors(pct) {
			if (pct < 0) return {
				bar: "var(--agy-quota-none-border)",
				text: "var(--agy-quota-none-text)",
				bg: "var(--agy-quota-none-bg)",
				border: "var(--agy-quota-none-border)"
			};
			if (pct <= 20) return {
				bar: "linear-gradient(90deg, #dc2626, #ef4444)",
				text: "var(--agy-quota-low-text)",
				bg: "var(--agy-quota-low-bg)",
				border: "var(--agy-quota-low-border)"
			};
			if (pct <= 50) return {
				bar: "linear-gradient(90deg, #d97706, #f59e0b)",
				text: "var(--agy-quota-med-text)",
				bg: "var(--agy-quota-med-bg)",
				border: "var(--agy-quota-med-border)"
			};
			return {
				bar: "linear-gradient(90deg, #059669, #10b981)",
				text: "var(--agy-quota-high-text)",
				bg: "var(--agy-quota-high-bg)",
				border: "var(--agy-quota-high-border)"
			};
		}
		const FIVE_H_MS = 18e6;
		const SEVEN_D_MS = 6048e5;
		function describePacing(t, windowDurationMs, resetStr, rawFraction, rawReset, unactivated = false) {
			const pacing = typeof rawFraction === "number" ? computeQuotaPacing(rawFraction, rawReset, windowDurationMs, Date.now(), unactivated ? { unactivated: true } : void 0) : null;
			const paceLabel = pacing === null ? "" : pacing.status === "surplus" ? t("quota.paceSurplus", { pct: Math.round(Math.abs(pacing.surplus) * 100) }) : pacing.status === "burning_fast" ? t("quota.paceFast", { pct: Math.round(Math.abs(pacing.surplus) * 100) }) : pacing.status === "on_track" ? t("quota.paceOnTrack") : pacing.status === "unactivated" ? t("quota.unactivatedTitle") : "";
			const tooltipText = typeof rawFraction === "number" ? `${(rawFraction * 100).toFixed(1)}%${paceLabel ? ` · ${paceLabel}` : ""}${rawReset ? ` · reset: ${rawReset}` : ""}` : resetStr ? `↻ ${resetStr}` : void 0;
			const fullWindowStart = typeof rawFraction === "number" && rawFraction >= .999 && pacing !== null && pacing.elapsedFraction < .04;
			const showTimeMarker = pacing !== null && !fullWindowStart && (pacing.status === "surplus" || pacing.status === "on_track" || pacing.status === "burning_fast");
			return {
				pacing,
				tooltipText,
				showTimeMarker,
				markerLeftPct: showTimeMarker ? Math.max(2, Math.min(98, Math.round(pacing.timeRemainingFraction * 100))) : 0
			};
		}
		const renderLine = (t, windowName, percent, c, resetStr, windowDurationMs, rawFraction, rawReset, isRefreshing = false, unactivated = false) => {
			const isShimmer = isRefreshing;
			const { pacing, tooltipText, showTimeMarker, markerLeftPct } = describePacing(t, windowDurationMs, resetStr, rawFraction, rawReset, unactivated);
			return h$1("div", {
				className: "agy-quota-line",
				style: {
					display: "flex",
					alignItems: "center",
					fontSize: "11.5px",
					margin: "2px 0",
					minWidth: 0
				}
			}, h$1("span", {
				title: windowName,
				style: {
					width: "64px",
					color: "var(--agy-text-window-label)",
					fontSize: "11px",
					fontWeight: 600,
					flexShrink: 0,
					whiteSpace: "nowrap",
					overflow: "hidden",
					textOverflow: "ellipsis"
				}
			}, windowName), h$1("div", {
				className: isShimmer ? "agy-shimmer-track" : "",
				style: {
					...S.progressBarBg,
					position: "relative"
				},
				title: tooltipText
			}, h$1("div", {
				className: "agy-progress-fill",
				style: {
					width: `${percent < 0 ? 100 : percent}%`,
					height: "100%",
					background: c.bar,
					borderRadius: "3px"
				}
			}), showTimeMarker ? h$1("span", {
				title: t("quota.timeMarkerTitle"),
				style: {
					position: "absolute",
					left: `${markerLeftPct}%`,
					top: "-1px",
					bottom: "-1px",
					width: "1.5px",
					background: "var(--agy-text-primary)",
					opacity: .55,
					pointerEvents: "none"
				}
			}) : null), h$1("span", {
				title: tooltipText,
				style: {
					padding: "1px 5px",
					borderRadius: "4px",
					background: c.bg,
					color: c.text,
					border: `1px solid ${c.border}`,
					fontWeight: 700,
					fontSize: "11px",
					lineHeight: 1.2,
					cursor: tooltipText ? "help" : "default",
					minWidth: "38px",
					boxSizing: "border-box",
					fontVariantNumeric: "tabular-nums",
					textAlign: "center",
					flexShrink: 0
				}
			}, percent < 0 ? "—" : `${percent}%`), h$1("div", { style: {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "flex-end",
				width: "150px",
				minWidth: "150px",
				flexShrink: 0,
				marginLeft: "6px",
				overflow: "hidden"
			} }, pacing?.status === "unactivated" ? h$1("span", {
				title: t("quota.unactivatedTitle"),
				style: {
					color: "var(--agy-text-tertiary)",
					fontSize: "10px",
					fontWeight: 500,
					whiteSpace: "nowrap",
					maxWidth: "100%",
					overflow: "hidden",
					textOverflow: "ellipsis"
				}
			}, t("quota.unactivated")) : resetStr ? h$1("span", {
				title: resetStr,
				style: {
					color: "var(--agy-text-secondary)",
					fontSize: "10.5px",
					fontWeight: 500,
					fontVariantNumeric: "tabular-nums",
					whiteSpace: "nowrap",
					maxWidth: "100%",
					overflow: "hidden",
					textOverflow: "ellipsis"
				}
			}, `↻ ${resetStr}`) : null));
		};
		function formatCooldownCountdown(t, familyKey, acc, now) {
			const cd = effectiveFamilyCooldown(acc, familyKey);
			if (cd && cd.cooldownUntil > now) {
				const mins = Math.max(1, Math.ceil((cd.cooldownUntil - now) / 6e4));
				const hours = Math.floor(mins / 60);
				const rem = mins % 60;
				const left = hours > 0 ? `${hours}${t("duration.hour")}${rem}${t("duration.minute")}` : `${mins}${t("duration.minute")}`;
				return {
					badge: `${t("status.cooldown")} · ${left}`,
					tip: `${cd.reason} · ${left}`
				};
			}
			return {
				badge: t("status.cooldown"),
				tip: t("status.cooldown")
			};
		}
		function renderFamilyHeaderActions(t, cooling, cooldownText, familyActions) {
			if (cooling) return h$1("div", { style: {
				display: "inline-flex",
				alignItems: "center",
				gap: "4px",
				flexShrink: 0
			} }, h$1("span", {
				key: "cd-badge",
				title: cooldownText.tip,
				style: {
					...S.badgeTag,
					background: "rgba(245, 158, 11, 0.15)",
					color: "#f59e0b",
					border: "1px solid rgba(245, 158, 11, 0.4)",
					gap: "3px",
					fontSize: "10px",
					padding: "1px 5px",
					fontWeight: 700,
					whiteSpace: "nowrap"
				}
			}, uiIcon("alert", 10, "#f59e0b"), cooldownText.badge), familyActions?.onClearCooldown ? h$1(Button, {
				key: "clear-cd",
				variant: "default",
				size: "sm",
				className: "agy-btn",
				style: {
					color: "var(--agy-warn-btn-text)",
					border: "1px solid var(--agy-warn-btn-border)",
					background: "var(--agy-warn-btn-bg)",
					gap: "3px",
					fontSize: "10.5px",
					padding: "1px 6px",
					height: "20px"
				},
				disabled: familyActions.clearingCooldown,
				onClick: familyActions.onClearCooldown
			}, ...familyActions.clearingCooldown ? [Spinner(), t("account.clearCooldown")] : [uiIcon("zap", 10, "var(--agy-warn-btn-text)"), ` ${t("account.clearCooldown")}`]) : null);
			if (familyActions?.isActive) {
				const predicted = familyActions.predicted === true;
				const label = predicted ? t("account.predictedInUse") : t("status.inUse");
				const badge = h$1("span", {
					key: "fam-active",
					title: label,
					style: {
						...S.badgeTag,
						background: familyActions.predicted ? "rgba(148, 163, 184, 0.14)" : "rgba(16, 185, 129, 0.12)",
						color: familyActions.predicted ? "var(--agy-text-secondary)" : "#10b981",
						border: `1px solid ${familyActions.predicted ? "var(--agy-border-box)" : "rgba(16, 185, 129, 0.45)"}`,
						gap: "3px",
						fontSize: "10px",
						padding: "1px 5px",
						fontWeight: 700,
						whiteSpace: "nowrap",
						flexShrink: 0
					}
				}, uiIcon("zap", 10, predicted ? "var(--agy-text-secondary)" : "#10b981"), label);
				if (!predicted) return badge;
				return h$1("div", {
					key: "fam-predicted",
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: "4px",
						flexShrink: 0
					}
				}, badge, familyActions.canSetActive && familyActions.onSetActive ? setActiveButton(t, familyActions) : null);
			}
			if (familyActions?.canSetActive && familyActions.onSetActive) return setActiveButton(t, familyActions);
			return null;
		}
		/** The per-family "设为当前" pin, shared by the plain and predicted paths. */
		function setActiveButton(t, familyActions) {
			return h$1(Button, {
				key: "fam-set-active",
				variant: "default",
				size: "sm",
				className: "agy-btn",
				style: {
					gap: "3px",
					fontSize: "10.5px",
					padding: "1px 6px",
					height: "20px",
					flexShrink: 0
				},
				title: t("account.setActive"),
				disabled: familyActions.settingActive,
				onClick: familyActions.onSetActive
			}, ...familyActions.settingActive ? [Spinner(), t("account.settingActive")] : [uiIcon("zap", 10), ` ${t("account.setActive")}`]);
		}
		/**
		* One family's quota block: brand mark, per-family active/cooling controls,
		* and 5h/weekly bars with reset countdowns. Module-level so the settings
		* section and the Plugins-page dashboard render IDENTICAL quota visuals.
		*/
		function renderFamilyQuotaBar(t, label, familyKey, acc, isRefreshing = false, familyActions) {
			const info = acc.quotas[familyKey];
			const now = Date.now();
			const cooling = isFamilyCooling(acc, familyKey, now);
			const cooldownText = isFamilyInCooldown(acc, familyKey, now) ? formatCooldownCountdown(t, familyKey, acc, now) : {
				badge: t("status.cooldown"),
				tip: t("status.cooldown")
			};
			const has5h = typeof info?.remainingFraction === "number" && Number.isFinite(info.remainingFraction);
			const pct5h = has5h ? Math.max(0, Math.min(100, Math.round(info.remainingFraction * 100))) : -1;
			const w5h = formatQuotaWindow(t, info?.resetTime);
			const hasWeekly = typeof info?.weeklyFraction === "number" && Number.isFinite(info.weeklyFraction);
			const pctWeekly = hasWeekly ? Math.max(0, Math.min(100, Math.round(info.weeklyFraction * 100))) : -1;
			const wWeekly = formatQuotaWindow(t, info?.weeklyResetTime);
			const c5h = getQuotaColors(pct5h);
			const cWeekly = getQuotaColors(pctWeekly);
			const note5h = w5h.resetText ? w5h.resetText : staleResetNote(t, w5h.expired, has5h, pct5h, info?.updatedAt);
			const noteWeekly = wWeekly.resetText ? wWeekly.resetText : staleResetNote(t, wWeekly.expired, hasWeekly, pctWeekly, info?.updatedAt);
			const borderColor = Boolean(!cooling && familyActions?.isActive) ? "var(--dsw-alias-state-business-primary, #3b82f6)" : cooling ? "rgba(245, 158, 11, 0.45)" : "var(--agy-border-box)";
			const unactivated5h = Boolean(familyActions?.unactivated5h);
			const unactivatedWeekly = Boolean(familyActions?.unactivatedWeekly);
			return h$1("div", {
				"data-family": familyKey,
				style: {
					margin: "3px 0",
					padding: "5px 7px",
					background: "var(--agy-bg-subbox)",
					borderRadius: "6px",
					border: `1px solid ${borderColor}`
				}
			}, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				flexWrap: "wrap",
				gap: "6px",
				minWidth: 0,
				fontWeight: 700,
				fontSize: "12px",
				marginBottom: "3px",
				color: "var(--agy-text-primary)"
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "5px",
				minWidth: 0
			} }, brandIcon(FAMILY_BRAND[familyKey], 13), h$1("span", null, label)), renderFamilyHeaderActions(t, cooling, cooldownText, familyActions)), has5h || !hasWeekly && familyKey !== "argon" ? renderLine(t, t("quota.fiveHour"), pct5h, c5h, note5h, FIVE_H_MS, info?.remainingFraction, info?.resetTime, isRefreshing, unactivated5h) : null, renderLine(t, t("quota.weekly"), pctWeekly, cWeekly, noteWeekly, SEVEN_D_MS, info?.weeklyFraction, info?.weeklyResetTime, isRefreshing, unactivatedWeekly), renderModelPauses(t, acc, familyKey, now));
		}
		/**
		* Model buckets that are paused while the family stays healthy — scoped strictly
		* to `familyKey` so Gemini image pauses do not bleed into Claude or GPT-OSS.
		*/
		function renderModelPauses(t, acc, familyKey, now) {
			const paused = Object.entries(acc.modelCooldowns ?? {}).filter(([model, cd]) => cd.cooldownUntil > now && modelFamilyOf(model) === familyKey).sort(([a], [b]) => a.localeCompare(b));
			if (paused.length === 0) return null;
			const label = paused.map(([model, cd]) => `${model} → ${new Date(cd.cooldownUntil).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit"
			})}`).join(" · ");
			return h$1("div", { style: {
				marginTop: "2px",
				fontSize: "10px",
				fontWeight: 600,
				color: "#f59e0b",
				wordBreak: "break-word"
			} }, `${t("quota.modelPaused")}: ${label}`);
		}
		/**
		* Note for a quota row whose reset boundary is ALREADY IN THE PAST.
		*
		* A passed boundary means the window rolled over, so the stored fraction
		* describes the PREVIOUS window, not the current one. At 100% that is exactly
		* "reset · available". Below 100% the row used to render a bare percentage with
		* no time marker at all, which reads as a live figure — reported 2026-11-23 on
		* an account stuck at 91% whose 5-hour boundary had passed 33 hours earlier.
		*/
		function staleResetNote(t, expired, hasValue, percent, updatedAt) {
			if (!expired || !hasValue) return "";
			if (percent >= 100) return t("quota.windowReset");
			return typeof updatedAt === "number" && updatedAt > 0 ? t("quota.windowResetStale", { time: formatSnapshotStamp(updatedAt) }) : "";
		}
		/** Short absolute stamp for "this data is from …" notes (past tense). */
		function formatSnapshotStamp(ms) {
			const d = new Date(ms);
			const hh = d.getHours().toString().padStart(2, "0");
			const mm = d.getMinutes().toString().padStart(2, "0");
			return `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm}`;
		}
		/**
		* One-line "quota unavailable" note for an account whose last refresh produced
		* no authoritative snapshot.
		*
		* WHY (live 2026-11-19): `buildFamilyQuotas` deliberately keeps the previous
		* complete value when the summary failed — a partial fallback must never
		* overwrite good data — so a refused account renders yesterday's percentages
		* with nothing to say they are old. The user reported exactly that as "the
		* second account is stuck". The numbers stay honest; the freshness does not
		* get to hide.
		*/
		function renderQuotaUnavailableNote(t, acc) {
			const state = acc.quotaUnavailable;
			if (!state) return null;
			const stamps = Object.values(acc.quotas).map((q) => q?.updatedAt ?? 0).filter((ts) => ts > 0);
			const oldest = stamps.length > 0 ? Math.min(...stamps) : 0;
			const has5hEvidence = Object.values(acc.quotas).some((q) => typeof q?.remainingFraction === "number" && (q?.updatedAt ?? 0) > state.since);
			const reason = t(state.reason === "no_summary_access" && has5hEvidence ? "quota.unavailable.no_summary_access_paid" : `quota.unavailable.${state.reason}`);
			const isCritical = state.reason === "validation_required" || state.reason === "tos_violation";
			const toneText = isCritical ? "var(--agy-quota-low-text)" : "var(--agy-quota-med-text)";
			const toneBg = isCritical ? "var(--agy-quota-low-bg)" : "var(--agy-quota-med-bg)";
			const toneBorder = isCritical ? "var(--agy-quota-low-border)" : "var(--agy-quota-med-border)";
			const actionUrl = typeof state.actionUrl === "string" && state.actionUrl.startsWith("https://") ? state.actionUrl : void 0;
			return h$1("div", {
				key: "agy-quota-unavailable",
				style: {
					display: "flex",
					alignItems: "center",
					flexWrap: "wrap",
					gap: "5px",
					margin: "2px 0 5px 0",
					padding: "3px 7px",
					borderRadius: "6px",
					fontSize: "11px",
					fontWeight: 600,
					color: toneText,
					background: toneBg,
					border: `1px solid ${toneBorder}`
				}
			}, uiIcon("alert", 10, toneText), h$1("span", null, `${t("quota.unavailableTitle")} · ${reason}`), actionUrl ? h$1("a", {
				href: actionUrl,
				target: "_blank",
				rel: "noopener noreferrer",
				style: {
					color: toneText,
					textDecoration: "underline",
					fontWeight: 700
				}
			}, t("quota.verifyNow")) : null, oldest > 0 ? h$1("span", { style: {
				fontWeight: 500,
				opacity: .85
			} }, t("quota.unavailableSince", { time: formatSnapshotStamp(oldest) })) : null);
		}
		//#endregion
		//#region src/client/sections/inline-editor.ts
		function renderInlineEditor(t, opts) {
			return h$1("div", {
				key: opts.key,
				style: {
					marginTop: "8px",
					padding: "10px 12px",
					background: "var(--agy-bg-subbox)",
					borderRadius: "7px",
					border: "1px solid var(--agy-border-subbox)"
				}
			}, h$1("div", { style: {
				display: "flex",
				gap: "8px",
				flexWrap: "wrap"
			} }, h$1("input", {
				style: S.input,
				value: opts.value,
				placeholder: opts.placeholder,
				"aria-label": opts.ariaLabel,
				onChange: (e) => opts.onChange(e.target.value)
			}), h$1(Button, {
				variant: "primary",
				className: "agy-btn",
				disabled: opts.busy,
				onClick: () => opts.onSave()
			}, ...opts.busy ? [Spinner(), opts.saveLabel] : [opts.saveLabel]), h$1(Button, {
				variant: "default",
				className: "agy-btn",
				onClick: () => opts.onCancel()
			}, opts.cancelLabel)));
		}
		//#endregion
		//#region src/client/sections/AccountOverflowMenu.ts
		function nextCreditsOverride(cur) {
			if (cur === void 0) return true;
			if (cur === true) return false;
			return null;
		}
		function renderOverflowItem(setOpen, key, label, onClick, opts) {
			return h$1("button", {
				key,
				type: "button",
				role: "menuitem",
				className: "agy-overflow-item",
				disabled: opts?.disabled,
				...opts?.danger ? { "data-danger": "true" } : {},
				...opts?.ariaLabel ? { "aria-label": opts.ariaLabel } : {},
				onClick: () => {
					setOpen(false);
					onClick();
				}
			}, h$1("span", null, label), opts?.rightHint ? h$1("span", { style: {
				fontSize: "10.5px",
				color: "var(--agy-text-tertiary)"
			} }, opts.rightHint) : null);
		}
		function AccountOverflowMenu(props) {
			const { t, acc, accIndex, unifiedIndex, unifiedTotal, accounts, pool, displayAlias, isEditingProxy, isEditingAlias, loadingAction, accountActionBusy, handlers, setEditingProxyId, setEditingAliasId } = props;
			const itemIndex = unifiedIndex ?? accIndex;
			const totalItems = unifiedTotal ?? accounts.length;
			const moveBy = (delta) => {
				if (handlers.moveCredential) handlers.moveCredential(acc.id, delta);
				else handlers.moveAccount(acc.id, delta);
			};
			const [open, setOpen] = useState$1(false);
			const wrapRef = useRef(null);
			useEffect$1(() => {
				if (!open) return () => void 0;
				const doc = win$1.document;
				const unregisterEscape = registerEscapeHandler(() => setOpen(false));
				const onKey = (e) => {
					const ev = e;
					if (ev?.key === "Escape" && !ev.defaultPrevented) {
						ev.preventDefault?.();
						ev.stopPropagation?.();
						setOpen(false);
					}
				};
				const onDown = (e) => {
					const target = e?.target;
					const node = wrapRef.current;
					if (node && node.contains?.(target) !== true) setOpen(false);
				};
				doc?.addEventListener?.("keydown", onKey);
				doc?.addEventListener?.("mousedown", onDown);
				return () => {
					unregisterEscape();
					doc?.removeEventListener?.("keydown", onKey);
					doc?.removeEventListener?.("mousedown", onDown);
				};
			}, [open]);
			const effectiveProxy = acc.proxyUrl || pool?.systemProxy;
			const creditsState = acc.useG1Credits === void 0 ? t("account.creditsInherit") : acc.useG1Credits ? t("config.on") : t("config.off");
			const menuBtn = (key, label, onClick, opts) => renderOverflowItem(setOpen, key, label, onClick, opts);
			return h$1("div", {
				className: "agy-overflow-wrap",
				ref: (el) => {
					wrapRef.current = el;
				}
			}, h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				style: {
					padding: "1px 7px",
					fontSize: "12px",
					height: "22px",
					lineHeight: 1
				},
				title: t("account.moreActions"),
				"aria-label": t("account.moreActions"),
				"aria-haspopup": "menu",
				"aria-expanded": open,
				onClick: () => setOpen((v) => !v)
			}, "⋯"), open ? h$1("div", {
				className: "agy-overflow-menu",
				role: "menu",
				"aria-label": displayAlias
			}, menuBtn("rename", t("account.rename"), () => setEditingAliasId(isEditingAlias ? null : acc.id)), handlers.beginReauth ? menuBtn("reauth", t("account.reauth"), () => void handlers.beginReauth(acc), { disabled: accountActionBusy(acc, "reauth") }) : null, menuBtn("proxy", t("proxy.button"), () => setEditingProxyId(isEditingProxy ? null : acc.id), {
				rightHint: acc.proxyUrl ? t("status.proxy") : effectiveProxy ? t("account.creditsInherit") : void 0,
				disabled: accountActionBusy(acc, "proxy")
			}), handlers.setAccountCreditsOverride ? menuBtn("credits-ov", t("account.creditsOverride"), () => void handlers.setAccountCreditsOverride(acc.id, nextCreditsOverride(acc.useG1Credits)), {
				rightHint: creditsState,
				disabled: loadingAction === `credits:${acc.id}`
			}) : null, handlers.refreshAccountCredits ? menuBtn("credits-check", t("account.creditsCheck"), () => void handlers.refreshAccountCredits(acc.id), {
				rightHint: acc.aiCreditsBalance !== void 0 ? String(acc.aiCreditsBalance) : void 0,
				disabled: loadingAction === `creditsCheck:${acc.id}`
			}) : null, totalItems > 1 ? h$1("div", {
				key: "sep1",
				className: "agy-overflow-sep"
			}) : null, totalItems > 1 ? menuBtn("move-up", t("account.moveUp"), () => moveBy(-1), {
				disabled: itemIndex === 0 || loadingAction === "pool:reorder",
				ariaLabel: t("account.moveUp")
			}) : null, totalItems > 1 ? menuBtn("move-down", t("account.moveDown"), () => moveBy(1), {
				disabled: itemIndex >= totalItems - 1 || loadingAction === "pool:reorder",
				ariaLabel: t("account.moveDown")
			}) : null, h$1("div", {
				key: "sep2",
				className: "agy-overflow-sep"
			}), menuBtn("toggle-en", acc.enabled ? t("account.disable") : t("account.enable"), () => void handlers.toggleAccountEnabled(acc), { disabled: accountActionBusy(acc, "enable") }), accounts.length > 1 || totalItems > 1 ? menuBtn("remove", t("account.removeTitle"), () => void handlers.removeAccount(acc.id, displayAlias), {
				danger: true,
				disabled: accountActionBusy(acc, "remove"),
				ariaLabel: t("account.removeTitle")
			}) : null) : null);
		}
		//#endregion
		//#region src/client/sections/AccountCardParts.ts
		const FAMILY_DISPLAY_NAME = {
			google: "Gemini",
			argon: "Argon",
			anthropic: "Claude",
			openai: "GPT-OSS"
		};
		function renderCollapsedHints(opts) {
			const { t, acc, hasClaude, hasOpenAi, isExpanded, now } = opts;
			if (isExpanded) return [];
			const cooling = ["anthropic", "openai"].filter((f) => f === "anthropic" ? hasClaude : hasOpenAi).filter((f) => isFamilyCooling(acc, f, now)).map((f) => FAMILY_DISPLAY_NAME[f]);
			return cooling.length > 0 ? [h$1("span", {
				key: "c-cool",
				style: {
					color: "var(--agy-status-warn, #f59e0b)",
					fontWeight: 700
				}
			}, t("account.collapsedCoolingHint", { families: cooling.join(", ") }))] : [];
		}
		function renderActionButtons(t, acc, ctx) {
			const { accIndex, unifiedIndex, unifiedTotal, accounts, isEditingProxy, isEditingAlias, isAuthRequired, isSyncing, isWarming, isWarmupQueued = false, displayAlias, pool, loadingAction, accountActionBusy, handlers, setEditingProxyId, setEditingAliasId } = ctx;
			return h$1("div", {
				className: "agy-card-actions",
				style: {
					display: "flex",
					gap: "4px",
					alignItems: "center",
					flexWrap: "nowrap",
					maxWidth: "100%",
					flexShrink: 0
				}
			}, isAuthRequired && handlers.beginReauth ? h$1(Button, {
				variant: "primary",
				size: "sm",
				className: "agy-btn",
				style: {
					gap: "3px",
					fontSize: "11px",
					padding: "1px 6px",
					height: "22px"
				},
				title: t("account.reauthTitle"),
				disabled: accountActionBusy(acc, "reauth"),
				onClick: () => void handlers.beginReauth(acc)
			}, ...loadingAction === `reauth:${acc.id}` ? [Spinner(), t("account.reauthing")] : [uiIcon("externalLink", 10, "#ffffff"), ` ${t("account.reauth")}`]) : null, h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				style: {
					gap: "3px",
					fontSize: "11px",
					padding: "1px 6px",
					height: "22px",
					justifyContent: "center"
				},
				title: t("account.syncTitle"),
				disabled: isSyncing,
				onClick: () => void handlers.refreshQuota(acc.id)
			}, ...isSyncing ? [Spinner(), t("account.syncing")] : [uiIcon("refresh", 10), ` ${t("account.sync")}`]), acc.enabled && !isAuthRequired ? h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				style: {
					gap: "3px",
					fontSize: "11px",
					padding: "1px 6px",
					height: "22px",
					justifyContent: "center"
				},
				title: isWarmupQueued ? t("account.warmupQueuedTitle") : t("account.warmupTitle"),
				disabled: isWarming || isWarmupQueued,
				onClick: () => void handlers.warmupAccount(acc.id)
			}, ...isWarming ? [Spinner(), t("account.warmingUp")] : isWarmupQueued ? [uiIcon("flame", 10, "var(--agy-text-tertiary)"), ` ${t("account.warmupQueued")}`] : [uiIcon("flame", 10, "var(--agy-status-warm, #f97316)"), ` ${t("account.warmup")}`]) : null, h$1(AccountOverflowMenu, {
				t,
				acc,
				accIndex,
				...unifiedIndex !== void 0 ? { unifiedIndex } : {},
				...unifiedTotal !== void 0 ? { unifiedTotal } : {},
				accounts,
				pool,
				displayAlias,
				isEditingProxy,
				isEditingAlias,
				loadingAction,
				accountActionBusy,
				handlers,
				setEditingProxyId,
				setEditingAliasId
			}));
		}
		function renderChildModels(t, childModels) {
			return h$1("div", { style: {
				marginTop: "6px",
				paddingTop: "6px",
				borderTop: "1px solid var(--agy-border-box)"
			} }, h$1("div", { style: {
				color: "var(--agy-text-secondary)",
				marginBottom: "6px",
				fontWeight: 600,
				fontSize: "11px"
			} }, `${t("account.models")} (${childModels.length})`), childModels.map((model) => {
				const pct = typeof model.remainingFraction === "number" ? Math.round((model.remainingFraction ?? 0) * 100) : null;
				const w = formatQuotaWindow(t, model.resetTime);
				const pColor = pct === null ? "var(--agy-text-secondary)" : pct <= 20 ? "var(--agy-quota-low-text)" : pct <= 50 ? "var(--agy-quota-med-text)" : "var(--agy-quota-high-text)";
				const effortTag = model.efforts.length > 0 ? model.efforts.map(effortLabel).join("/") : "";
				return h$1("div", {
					key: `${model.family}-${model.id}`,
					className: "agy-submodel-row"
				}, h$1("div", {
					key: "left",
					style: {
						display: "flex",
						alignItems: "center",
						gap: "6px",
						minWidth: 0,
						flexWrap: "wrap",
						flex: "1 1 140px"
					}
				}, h$1("span", {
					key: "label",
					style: {
						fontWeight: 500,
						color: "var(--agy-text-primary)",
						overflow: "hidden",
						textOverflow: "ellipsis",
						whiteSpace: "nowrap",
						maxWidth: "100%"
					},
					title: `[${model.familyLabel}] ${model.name}`
				}, `[${model.familyLabel}] ${model.name}`), effortTag ? h$1("span", {
					key: "efforts",
					style: {
						color: "var(--agy-text-tertiary)",
						fontSize: "10px"
					}
				}, effortTag) : null), h$1("div", {
					key: "right",
					style: {
						display: "flex",
						alignItems: "center",
						gap: "8px",
						flexShrink: 0
					}
				}, pct !== null ? h$1("span", {
					key: "pct",
					style: {
						color: pColor,
						fontWeight: 700
					}
				}, `${pct}%`) : null, w.resetText ? h$1("span", {
					key: "reset",
					style: {
						color: "var(--agy-text-tertiary)",
						fontSize: "10.5px"
					}
				}, `↻ ${w.resetText}`) : null));
			}));
		}
		function renderAliasEditor(t, acc, aliasInputs, setAliasInputs, setEditingAliasId, displayAlias, accountActionBusy, handlers) {
			return renderInlineEditor(t, {
				key: "alias-body",
				value: aliasInputs[acc.id] ?? displayAlias,
				placeholder: t("account.renamePlaceholder"),
				ariaLabel: t("aria.aliasInput"),
				saveLabel: t("proxy.save"),
				cancelLabel: t("cancel"),
				busy: accountActionBusy(acc, "alias"),
				onChange: (next) => setAliasInputs({
					...aliasInputs,
					[acc.id]: next
				}),
				onSave: () => void handlers.saveAlias(acc.id),
				onCancel: () => setEditingAliasId(null)
			});
		}
		function renderProxyEditor(t, acc, pool, proxyInputs, setProxyInputs, setEditingProxyId, accountActionBusy, handlers) {
			return renderInlineEditor(t, {
				key: "proxy-body",
				value: proxyInputs[acc.id] ?? acc.proxyUrl ?? "",
				placeholder: pool?.systemProxy ? `${t("proxy.placeholder")} (${pool.systemProxy})` : t("proxy.placeholder"),
				ariaLabel: t("aria.proxyInput"),
				saveLabel: t("proxy.save"),
				cancelLabel: t("cancel"),
				busy: accountActionBusy(acc, "proxy"),
				onChange: (next) => setProxyInputs({
					...proxyInputs,
					[acc.id]: next
				}),
				onSave: () => void handlers.saveProxy(acc.id),
				onCancel: () => setEditingProxyId(null)
			});
		}
		function renderCardWarmupNote(t, state) {
			if (state?.lastStatus !== "failed") return null;
			const rawErr = state.lastError?.trim() ?? "";
			const compactErr = rawErr.length > 76 ? `${rawErr.slice(0, 75)}…` : rawErr;
			const label = compactErr ? t("warmup.cardFailedWithError", { error: compactErr }) : t("warmup.cardFailed");
			const toneText = "var(--agy-quota-low-text)";
			return h$1("div", {
				key: "agy-card-warmup-note",
				className: "agy-card-warmup-note agy-card-warmup-failed",
				title: rawErr || label,
				style: {
					display: "flex",
					alignItems: "center",
					gap: "5px",
					minWidth: 0,
					margin: "2px 0 5px 0",
					padding: "3px 7px",
					borderRadius: "6px",
					fontSize: "10.5px",
					fontWeight: 600,
					color: toneText,
					background: "var(--agy-quota-low-bg)",
					border: "1px solid var(--agy-quota-low-border)",
					wordBreak: "break-word"
				}
			}, uiIcon("alert", 10, toneText), h$1("span", null, label));
		}
		function renderBankedResetsBar(t, acc, loadingAction, handlers) {
			const resets = (acc.bankedResets ?? []).filter((r) => (r.remainingCount ?? 0) > 0 || r.claimable === true);
			if (resets.length === 0) return null;
			return h$1("div", {
				key: "agy-banked-resets",
				style: {
					display: "flex",
					flexWrap: "wrap",
					alignItems: "center",
					justifyContent: "space-between",
					gap: "6px",
					margin: "2px 0 5px 0",
					padding: "4px 7px",
					borderRadius: "6px",
					background: "var(--agy-bg-subbox)",
					border: "1px solid var(--agy-border-box)",
					fontSize: "11px"
				}
			}, ...resets.map((r) => {
				const busy = loadingAction === `claimReset:${acc.id}:${r.resetId}`;
				const label = r.displayLabel || t("account.resetCardDefault");
				const countText = r.remainingCount !== void 0 ? ` ×${r.remainingCount}` : "";
				return h$1("div", {
					key: r.resetId,
					style: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: "6px",
						flex: "1 1 180px"
					}
				}, h$1("span", { style: {
					color: "var(--agy-text-primary)",
					fontWeight: 600
				} }, `${label}${countText}`), handlers.claimResetCard ? h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					style: {
						height: "20px",
						padding: "1px 7px",
						fontSize: "10.5px"
					},
					disabled: busy || r.claimable === false,
					title: r.claimable === false ? r.ineligibleReason || t("account.resetIneligible") : t("account.resetClaimTitle"),
					onClick: () => void handlers.claimResetCard(acc.id, r.resetId)
				}, ...busy ? [Spinner(), t("account.resetClaim")] : [uiIcon("zap", 10), ` ${t("account.resetClaim")}`]) : null);
			}));
		}
		//#endregion
		//#region src/client/sections/GeminiKeyCard.ts
		function formatKeyWait(until, now) {
			const sec = Math.max(1, Math.ceil((until - now) / 1e3));
			if (sec < 60) return `${sec}s`;
			return `${Math.ceil(sec / 60)}m`;
		}
		function keyStatusMeta(t, key, now) {
			if (!key.enabled) return {
				color: "var(--agy-status-muted, #64748b)",
				label: t("geminiKey.statusDisabled"),
				cooling: false
			};
			if (key.authInvalid) return {
				color: "var(--agy-status-err, #ef4444)",
				label: t("geminiKey.statusInvalid"),
				cooling: false
			};
			if (typeof key.cooldownUntil === "number" && key.cooldownUntil > now) return {
				color: "var(--agy-status-warn, #f59e0b)",
				label: `${t("geminiKey.statusCooling")} (${formatKeyWait(key.cooldownUntil, now)})`,
				cooling: true
			};
			return {
				color: "var(--agy-status-ok, #10b981)",
				label: t("geminiKey.statusReady"),
				cooling: false
			};
		}
		function KeyDraftFields(opts) {
			const { t, isEdit } = opts;
			const labelStyle = {
				display: "flex",
				flexDirection: "column",
				gap: "4px",
				fontSize: "11.5px",
				fontWeight: 600,
				color: "var(--agy-text-secondary)"
			};
			return h$1("div", { style: {
				display: "grid",
				gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
				gap: "8px"
			} }, h$1("label", { style: labelStyle }, t("geminiKey.aliasLabel"), h$1("input", {
				type: "text",
				style: {
					...S.input,
					width: "100%",
					boxSizing: "border-box"
				},
				value: opts.aliasDraft,
				placeholder: t("geminiKey.aliasPlaceholder"),
				onChange: (e) => opts.setAliasDraft(e?.target?.value ?? "")
			})), h$1("label", { style: labelStyle }, t("geminiKey.keyLabel"), h$1("input", {
				type: "password",
				autoComplete: "off",
				style: {
					...S.input,
					width: "100%",
					boxSizing: "border-box"
				},
				value: opts.keyDraft,
				placeholder: isEdit ? t("geminiKey.replaceKeyPlaceholder") : t("geminiKey.keyPlaceholder"),
				"aria-label": t("geminiKey.keyLabel"),
				onChange: (e) => opts.setKeyDraft(e?.target?.value ?? "")
			})), h$1("label", { style: labelStyle }, t("geminiKey.baseUrlLabel"), h$1("input", {
				type: "url",
				style: {
					...S.input,
					width: "100%",
					boxSizing: "border-box"
				},
				value: opts.baseDraft,
				placeholder: t("geminiKey.baseUrlPlaceholder"),
				onChange: (e) => opts.setBaseDraft(e?.target?.value ?? "")
			})), h$1("label", { style: labelStyle }, t("geminiKey.proxyLabel"), h$1("input", {
				type: "text",
				style: {
					...S.input,
					width: "100%",
					boxSizing: "border-box"
				},
				value: opts.proxyDraft,
				placeholder: t("geminiKey.proxyPlaceholder"),
				onChange: (e) => opts.setProxyDraft(e?.target?.value ?? "")
			})));
		}
		/** Add-credential sub-form for creating a new Gemini API Key card. */
		function AddGeminiKeyForm(props) {
			const { t, busy, onSave, onCancel } = props;
			const [aliasDraft, setAliasDraft] = useState$1("");
			const [keyDraft, setKeyDraft] = useState$1("");
			const [baseDraft, setBaseDraft] = useState$1("");
			const [proxyDraft, setProxyDraft] = useState$1("");
			const canSubmit = !busy && keyDraft.trim() !== "";
			const submit = async () => {
				if (!canSubmit) return;
				if (await onSave({
					action: "add",
					apiKey: keyDraft.trim(),
					alias: aliasDraft.trim(),
					baseUrl: baseDraft.trim(),
					proxyUrl: proxyDraft.trim()
				}) !== false) {
					setAliasDraft("");
					setKeyDraft("");
					setBaseDraft("");
					setProxyDraft("");
					onCancel();
				}
			};
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			} }, h$1("div", { style: S.muted }, t("geminiKey.desc")), KeyDraftFields({
				t,
				aliasDraft,
				setAliasDraft,
				keyDraft,
				setKeyDraft,
				baseDraft,
				setBaseDraft,
				proxyDraft,
				setProxyDraft,
				isEdit: false
			}), h$1("div", { style: {
				display: "flex",
				gap: "8px",
				flexWrap: "wrap"
			} }, h$1(Button, {
				variant: "primary",
				className: "agy-btn",
				disabled: !canSubmit,
				onClick: () => void submit()
			}, ...busy ? [Spinner(), t("proxy.save")] : [uiIcon("plus", 12, "#ffffff"), ` ${t("geminiKey.addBtn")}`]), h$1(Button, {
				variant: "default",
				className: "agy-btn",
				disabled: busy,
				onClick: onCancel
			}, t("cancel"))));
		}
		function KeyCardOverflowMenu(props) {
			const { t, entry, unifiedIndex, unifiedTotal, busy, reorderBusy, onToggleEdit, onSave, onMove } = props;
			const [open, setOpen] = useState$1(false);
			const wrapRef = useRef(null);
			const token = credentialTokenForKey(entry.id);
			useEffect$1(() => {
				if (!open) return () => void 0;
				const doc = win$1.document;
				const unregisterEscape = registerEscapeHandler(() => setOpen(false));
				const onKey = (e) => {
					const ev = e;
					if (ev?.key === "Escape" && !ev.defaultPrevented) {
						ev.preventDefault?.();
						ev.stopPropagation?.();
						setOpen(false);
					}
				};
				const onDown = (e) => {
					const target = e?.target;
					const node = wrapRef.current;
					if (node && node.contains?.(target) !== true) setOpen(false);
				};
				doc?.addEventListener?.("keydown", onKey);
				doc?.addEventListener?.("mousedown", onDown);
				return () => {
					unregisterEscape();
					doc?.removeEventListener?.("keydown", onKey);
					doc?.removeEventListener?.("mousedown", onDown);
				};
			}, [open]);
			const item = (key, label, onClick, opts) => h$1("button", {
				key,
				type: "button",
				role: "menuitem",
				className: "agy-overflow-item",
				disabled: opts?.disabled,
				...opts?.danger ? { "data-danger": "true" } : {},
				...opts?.ariaLabel ? { "aria-label": opts.ariaLabel } : {},
				onClick: () => {
					setOpen(false);
					onClick();
				}
			}, h$1("span", null, label));
			return h$1("div", {
				className: "agy-overflow-wrap",
				ref: (el) => {
					wrapRef.current = el;
				}
			}, h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				style: {
					padding: "1px 7px",
					fontSize: "12px",
					height: "22px",
					lineHeight: 1
				},
				title: t("account.moreActions"),
				"aria-label": t("account.moreActions"),
				"aria-haspopup": "menu",
				"aria-expanded": open,
				onClick: () => setOpen((v) => !v)
			}, "⋯"), open ? h$1("div", {
				className: "agy-overflow-menu",
				role: "menu",
				"aria-label": entry.alias
			}, item("edit", t("geminiKey.editBtn"), onToggleEdit, { disabled: busy }), unifiedTotal > 1 && onMove ? h$1("div", {
				key: "sep1",
				className: "agy-overflow-sep"
			}) : null, unifiedTotal > 1 && onMove ? item("move-up", t("account.moveUp"), () => void onMove(token, -1), {
				disabled: unifiedIndex === 0 || reorderBusy,
				ariaLabel: t("account.moveUp")
			}) : null, unifiedTotal > 1 && onMove ? item("move-down", t("account.moveDown"), () => void onMove(token, 1), {
				disabled: unifiedIndex >= unifiedTotal - 1 || reorderBusy,
				ariaLabel: t("account.moveDown")
			}) : null, h$1("div", {
				key: "sep2",
				className: "agy-overflow-sep"
			}), item("toggle-en", entry.enabled ? t("account.disable") : t("account.enable"), () => void onSave({
				action: "enable",
				id: entry.id,
				enabled: !entry.enabled
			}), { disabled: busy }), item("remove", t("account.removeTitle"), () => void onSave({
				action: "remove",
				id: entry.id
			}), {
				danger: true,
				disabled: busy,
				ariaLabel: t("account.removeTitle")
			})) : null);
		}
		/** Peer credential card for a single Gemini API Key in the unified credential grid. */
		function GeminiKeyCard(props) {
			const { t, entry, unifiedIndex, unifiedTotal, isActive, isPinned, inactiveInStrategy, busy, reorderBusy, onSave, onMove } = props;
			const meta = keyStatusMeta(t, entry, Date.now());
			const isActiveCard = isActive && !inactiveInStrategy && entry.enabled && !entry.authInvalid && !meta.cooling;
			const isPinnedCard = (isPinned ?? isActive) && !inactiveInStrategy && entry.enabled && !entry.authInvalid && !meta.cooling;
			const canActivate = entry.enabled && !entry.authInvalid && !meta.cooling && !isPinnedCard && !inactiveInStrategy;
			const [editing, setEditing] = useState$1(false);
			const [aliasDraft, setAliasDraft] = useState$1(entry.alias);
			const [keyDraft, setKeyDraft] = useState$1("");
			const [baseDraft, setBaseDraft] = useState$1(entry.baseUrl ?? "");
			const [proxyDraft, setProxyDraft] = useState$1(entry.proxyUrl ?? "");
			const openEditor = () => {
				if (editing) {
					setEditing(false);
					return;
				}
				setAliasDraft(entry.alias);
				setKeyDraft("");
				setBaseDraft(entry.baseUrl ?? "");
				setProxyDraft(entry.proxyUrl ?? "");
				setEditing(true);
			};
			const saveEdit = async () => {
				if (await onSave({
					action: "update",
					id: entry.id,
					alias: aliasDraft.trim(),
					baseUrl: baseDraft.trim(),
					proxyUrl: proxyDraft.trim(),
					...keyDraft.trim() !== "" ? { apiKey: keyDraft.trim() } : {}
				}) !== false) setEditing(false);
			};
			const cardStyle = {
				...S.card,
				cursor: "default",
				padding: "10px 14px",
				marginBottom: "8px",
				...isActiveCard ? {
					border: "1px solid var(--dsw-alias-state-business-primary, #3b82f6)",
					boxShadow: "var(--agy-shadow-card-primary)"
				} : {},
				...!entry.enabled || inactiveInStrategy ? { opacity: .72 } : {}
			};
			return h$1("div", {
				key: `gkey:${entry.id}`,
				className: "agy-card-hover",
				style: cardStyle
			}, h$1("div", {
				className: "agy-card-header",
				style: {
					display: "flex",
					flexDirection: "column",
					gap: "5px",
					userSelect: "none",
					marginBottom: "8px"
				}
			}, h$1("div", {
				className: "agy-card-head",
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: "8px",
					flexWrap: "wrap"
				}
			}, h$1("div", {
				className: "agy-card-title-cluster",
				style: {
					display: "flex",
					alignItems: "center",
					gap: "6px",
					flexWrap: "wrap",
					minWidth: 0
				}
			}, h$1("span", {
				style: {
					...S.badgeTag,
					fontWeight: 700,
					fontSize: "10.5px",
					padding: "1px 5px"
				},
				title: t("account.priorityTitle", { num: unifiedIndex + 1 })
			}, `#${unifiedIndex + 1}`), h$1("span", {
				className: "agy-pulse-dot",
				style: {
					color: meta.color,
					background: meta.color,
					boxShadow: "0 0 0 2px color-mix(in srgb, currentColor 22%, transparent)",
					marginLeft: "1px"
				}
			}), h$1("span", {
				className: "agy-card-alias",
				style: {
					fontWeight: 700,
					fontSize: "13px",
					color: "var(--agy-text-primary)"
				}
			}, entry.alias)), h$1("div", {
				className: "agy-card-actions",
				style: {
					display: "flex",
					gap: "4px",
					alignItems: "center",
					flexWrap: "nowrap",
					flexShrink: 0
				}
			}, canActivate ? h$1(Button, {
				size: "sm",
				className: "agy-btn",
				style: {
					fontSize: "11px",
					padding: "1px 6px",
					height: "22px"
				},
				disabled: busy,
				onClick: () => void onSave({
					action: "set-active",
					id: entry.id
				})
			}, t("geminiKey.setActive")) : null, meta.cooling || entry.authInvalid ? h$1(Button, {
				size: "sm",
				className: "agy-btn",
				style: {
					fontSize: "11px",
					padding: "1px 6px",
					height: "22px"
				},
				disabled: busy,
				onClick: () => void onSave({
					action: "clear-cooldown",
					id: entry.id
				})
			}, t("geminiKey.clearCooldown")) : null, h$1(Button, {
				size: "sm",
				className: "agy-btn",
				style: {
					fontSize: "11px",
					padding: "1px 6px",
					height: "22px"
				},
				disabled: busy,
				onClick: openEditor
			}, t("geminiKey.editBtn")), h$1(KeyCardOverflowMenu, {
				t,
				entry,
				unifiedIndex,
				unifiedTotal,
				busy,
				reorderBusy,
				editing,
				onToggleEdit: openEditor,
				onSave,
				...onMove ? { onMove } : {}
			}))), h$1("div", {
				className: "agy-card-meta",
				style: {
					display: "flex",
					alignItems: "center",
					gap: "5px",
					flexWrap: "wrap",
					minWidth: 0,
					paddingLeft: "1px"
				}
			}, h$1("span", { style: {
				...S.badgeTag,
				background: "rgba(139, 92, 246, 0.14)",
				color: "#8b5cf6",
				border: "1px solid rgba(139, 92, 246, 0.4)",
				fontSize: "10px",
				fontWeight: 700,
				padding: "1px 6px"
			} }, t("credential.typeApiKey")), h$1("code", { style: {
				fontSize: "11px",
				color: "var(--agy-text-secondary)"
			} }, entry.masked), h$1("span", {
				style: {
					fontSize: "10.5px",
					fontWeight: 600,
					color: meta.color
				},
				title: entry.authError || entry.cooldownReason
			}, meta.label), isActive && !inactiveInStrategy ? h$1("span", { style: S.badgeReady }, t("geminiKey.activeBadge")) : null, inactiveInStrategy ? h$1("span", { style: {
				...S.badgeTag,
				fontSize: "10px",
				padding: "1px 5px"
			} }, t("credential.inactiveInStrategy")) : null, entry.baseUrl ? h$1("span", {
				style: S.badgeTag,
				title: entry.baseUrl
			}, "URL") : null, entry.proxyUrl ? h$1("span", {
				style: S.badgeTag,
				title: entry.proxyUrl
			}, t("status.proxy")) : null)), h$1("div", { style: S.quotaBox }, h$1("div", { style: {
				fontSize: "11px",
				color: "var(--agy-text-tertiary)"
			} }, t("geminiKey.cardScopeHint")), editing ? h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "8px",
				marginTop: "8px"
			} }, KeyDraftFields({
				t,
				aliasDraft,
				setAliasDraft,
				keyDraft,
				setKeyDraft,
				baseDraft,
				setBaseDraft,
				proxyDraft,
				setProxyDraft,
				isEdit: true
			}), h$1("div", { style: {
				display: "flex",
				gap: "6px"
			} }, h$1(Button, {
				variant: "primary",
				size: "sm",
				className: "agy-btn",
				disabled: busy,
				onClick: () => void saveEdit()
			}, t("proxy.save")), h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				disabled: busy,
				onClick: () => setEditing(false)
			}, t("cancel")))) : null));
		}
		//#endregion
		//#region src/client/sections/AccountsPanel.ts
		function resolveCardWarmupState(warmupState, loadingAction, accId) {
			const curIdx = warmupState?.currentAccountId ? warmupState.activeAccountIds.indexOf(warmupState.currentAccountId) : -1;
			const accIdx = warmupState?.running ? warmupState.activeAccountIds.indexOf(accId) : -1;
			const isWarming = loadingAction === `warmup:${accId}` || warmupState?.running === true && (warmupState.currentAccountId ? warmupState.currentAccountId === accId : warmupState.scope === accId && accIdx >= 0);
			const isWarmupQueued = !isWarming && warmupState?.running === true && warmupState.scope === "all" && accIdx >= 0 && (curIdx < 0 || accIdx > curIdx);
			const accWarmup = warmupState?.accountStates?.[accId];
			return {
				isWarming,
				isWarmupQueued,
				accWarmup,
				unactivated: new Set(accWarmup?.unactivatedWindows ?? [])
			};
		}
		/** One family's quota bar with its active/predicted/pinnable state resolved. */
		function renderFamilyBar(params) {
			const { t, label, familyKey, acc, isSyncing, now, authRequired, activeIds, pinnedIds, loadingAction, unactivated, handlers } = params;
			const cooling = isFamilyCooling(acc, familyKey, now);
			const isFamActive = Boolean(acc.enabled && !authRequired && !cooling && activeIds[familyKey] === acc.id);
			const isFamPinned = Boolean(isFamActive && pinnedIds[familyKey] === acc.id);
			return renderFamilyQuotaBar(t, label, familyKey, acc, isSyncing, {
				isActive: isFamActive,
				predicted: Boolean(isFamActive && !isFamPinned),
				canSetActive: Boolean(acc.enabled && !authRequired && !cooling && !isFamPinned),
				settingActive: loadingAction === `active:${acc.id}:${familyKey}`,
				clearingCooldown: loadingAction === `clearCooldown:${acc.id}:${familyKey}`,
				unactivated5h: unactivated.has(`${familyKey}:5h`),
				unactivatedWeekly: unactivated.has(`${familyKey}:weekly`),
				onSetActive: () => void handlers.setActiveAccount(acc.id, familyKey),
				onClearCooldown: () => void handlers.clearCooldown(acc.id, familyKey)
			});
		}
		function renderOAuthAccountCard(params) {
			const { props, acc, accIndex, unifiedIndex, unifiedTotal, inactiveInStrategy, activeIds, pinnedIds, now } = params;
			const { t, pool, accounts, accountModels, loadingAction, quotaRefreshing = [], warmupState, proxyInputs, setProxyInputs, editingProxyId, setEditingProxyId, aliasInputs, setAliasInputs, editingAliasId, setEditingAliasId, expandedModels, toggleExpand, handlers } = props;
			const accountActionBusy = (target, action) => loadingAction === `${action}:${target.id}`;
			const isPrimary = acc.id === pool?.primaryAccountId;
			const authState = accountAuthState(acc);
			const isAuthRequired = authState !== "healthy";
			const isFullyCooling = isAccountFullyCooling(acc, now);
			const isSyncing = loadingAction === `refresh:${acc.id}` || loadingAction === "refresh:all" && acc.enabled || quotaRefreshing.includes(acc.id);
			const { isWarming, isWarmupQueued, accWarmup, unactivated } = resolveCardWarmupState(warmupState, loadingAction, acc.id);
			const hasClaude = accountHasFamilyAccess(acc, "anthropic", accountModels?.[acc.id], now);
			const hasOpenAi = accountHasFamilyAccess(acc, "openai", accountModels?.[acc.id], now);
			const hasArgon = accountHasArgon(acc, void 0, accountModels?.[acc.id] !== void 0 ? {
				source: "discovered",
				models: accountModels[acc.id]
			} : void 0);
			const frameFamilies = QUOTA_FAMILIES$1.filter((fam) => (fam !== "argon" || !argonSharesGoogleGroup(acc) && acc.quotas.argon !== void 0) && (fam !== "anthropic" || hasClaude) && (fam !== "openai" || hasOpenAi) && acc.enabled && !isAuthRequired && !isFamilyCooling(acc, fam, now) && activeIds[fam] === acc.id);
			const hasPinnedFamily = !inactiveInStrategy && frameFamilies.some((fam) => pinnedIds[fam] === acc.id);
			const dotColor = accountDotColor(acc.enabled, authState, isAuthRequired, isFullyCooling);
			const isEditingProxy = editingProxyId === acc.id;
			const isEditingAlias = editingAliasId === acc.id;
			const isExpanded = expandedModels[acc.id] ?? false;
			const cardStyle = {
				...S.card,
				cursor: "default",
				padding: "10px 14px",
				marginBottom: "8px",
				...hasPinnedFamily ? {
					border: "1px solid var(--dsw-alias-state-business-primary, #3b82f6)",
					boxShadow: "var(--agy-shadow-card-primary)"
				} : {},
				...!acc.enabled || inactiveInStrategy ? { opacity: .72 } : {}
			};
			const displayAlias = accountDisplayAlias(acc, accIndex, t);
			const childModels = buildAccountModelRows(acc, accountModels?.[acc.id]);
			const canExpand = hasClaude || hasOpenAi || childModels.length > 0;
			const renderQuotaBar = (label, familyKey) => renderFamilyBar({
				t,
				label,
				familyKey,
				acc,
				isSyncing,
				now,
				authRequired: isAuthRequired,
				activeIds,
				pinnedIds,
				loadingAction,
				unactivated,
				handlers
			});
			return h$1("div", {
				key: acc.id,
				className: "agy-card-hover",
				style: cardStyle
			}, renderCardHeader(t, acc, {
				isPrimary,
				isAuthRequired,
				authState,
				dotColor,
				isEditingProxy,
				isSyncing,
				isWarming,
				isWarmupQueued,
				isEditingAlias,
				inactiveInStrategy,
				displayAlias,
				accountModelIds: accountModels?.[acc.id]?.map((m) => m.id),
				accIndex,
				unifiedIndex,
				unifiedTotal,
				accounts,
				pool,
				loadingAction,
				accountActionBusy,
				handlers,
				setEditingProxyId,
				setEditingAliasId
			}), h$1("div", {
				key: "agy-body",
				style: S.quotaBox
			}, renderQuotaUnavailableNote(t, acc), renderCardWarmupNote(t, accWarmup), renderBankedResetsBar(t, acc, loadingAction, handlers), renderQuotaBar("Gemini", "google"), !argonSharesGoogleGroup(acc) && hasArgon ? renderQuotaBar("Argon", "argon") : null, canExpand ? h$1(Button, {
				variant: "dashed",
				style: {
					color: isExpanded ? "var(--dsw-alias-state-business-primary, #3b82f6)" : "var(--agy-text-secondary)",
					padding: "3px 8px",
					fontSize: "11px",
					margin: "4px 0 2px 0",
					gap: "4px"
				},
				onClick: () => toggleExpand(acc.id)
			}, uiIcon(isExpanded ? "chevronUp" : "chevronDown", 10), h$1("span", null, t(hasClaude || hasOpenAi ? isExpanded ? "account.collapseOthers" : "account.expandOthers" : isExpanded ? "account.collapseModels" : "account.expandModels")), ...renderCollapsedHints({
				t,
				acc,
				hasClaude,
				hasOpenAi,
				isExpanded,
				now
			})) : null, canExpand && isExpanded ? h$1("div", { key: "expanded-details" }, hasClaude ? renderQuotaBar("Claude", "anthropic") : null, hasOpenAi ? renderQuotaBar("GPT-OSS", "openai") : null, childModels.length > 0 ? renderChildModels(t, childModels) : null) : null), isEditingAlias ? renderAliasEditor(t, acc, aliasInputs, setAliasInputs, setEditingAliasId, displayAlias, accountActionBusy, handlers) : null, isEditingProxy ? renderProxyEditor(t, acc, pool, proxyInputs, setProxyInputs, setEditingProxyId, accountActionBusy, handlers) : null);
		}
		function AccountsPanel(props) {
			const { t, pool, accounts, loadingAction, optimisticActiveId, optimisticActiveByFamily, geminiKeys = [], activeGeminiKeyId, pinnedGeminiKeyId, geminiKeyManualPinAt, poolSelectionPolicy, credentialOrder, authMode, handlers } = props;
			const activeIds = resolveFamilyActiveIds(pool, optimisticActiveByFamily, optimisticActiveId);
			const pinnedIds = resolveFamilyPinnedIds(pool, optimisticActiveByFamily, optimisticActiveId);
			const now = Date.now();
			const unified = resolveUnifiedCredentialOrder(accounts.map((a) => a.id), geminiKeys.map((k) => k.id), credentialOrder);
			const accountMap = new Map(accounts.map((a, accIndex) => [a.id, {
				acc: a,
				accIndex
			}]));
			const keyMap = new Map(geminiKeys.map((k) => [k.id, k]));
			const isManualFallback = authMode === "pool_fallback" && poolSelectionPolicy === "manual_order";
			const oauthGooglePinAt = Math.max(pool?.activeAccountIds?.google ? pool.manualPinAt ?? 0 : 0, pool?.manualPinAtByFamily?.google ?? 0, pool?.manualPinAtByFamily?.argon ?? 0);
			const keyPinAt = pinnedGeminiKeyId ? geminiKeyManualPinAt ?? 0 : 0;
			const pinnedKey = pinnedGeminiKeyId ? keyMap.get(pinnedGeminiKeyId) : void 0;
			const pinnedKeyReady = Boolean(pinnedKey && pinnedKey.enabled && !pinnedKey.authInvalid && !(typeof pinnedKey.cooldownUntil === "number" && pinnedKey.cooldownUntil > now));
			const keyPreemptsGoogle = isManualFallback && !optimisticActiveByFamily?.google && !optimisticActiveId && pinnedKeyReady && keyPinAt > 0 && keyPinAt >= oauthGooglePinAt;
			if (keyPreemptsGoogle) {
				delete pinnedIds.google;
				delete activeIds.google;
			}
			const hasReadyOAuth = accounts.some((a) => a.enabled && accountAuthState(a) === "healthy" && !isFamilyCooling(a, "google", now));
			const unifiedTotal = unified.length;
			const isOAuthInactive = authMode === "gemini_api_key";
			const isKeyInactive = authMode === void 0 || authMode === "google_pool";
			const keyBusy = loadingAction === "config:geminiKey";
			const reorderBusy = loadingAction === "pool:reorder";
			const saveKey = (payload) => handlers.saveGeminiKey ? handlers.saveGeminiKey(payload) : Promise.resolve(false);
			const moveKey = handlers.moveCredential;
			return h$1("div", { className: "agy-account-grid" }, ...unified.map((ref, unifiedIndex) => {
				if (ref.kind === "gemini_key") {
					const entry = keyMap.get(ref.id);
					if (!entry) return null;
					const isKeyPinned = isManualFallback ? keyPreemptsGoogle && entry.id === pinnedGeminiKeyId : entry.id === pinnedGeminiKeyId;
					const isKeyActive = isManualFallback ? isKeyPinned || !hasReadyOAuth && entry.id === activeGeminiKeyId : entry.id === activeGeminiKeyId;
					return h$1(GeminiKeyCard, {
						key: ref.token,
						t,
						entry,
						unifiedIndex,
						unifiedTotal,
						isActive: isKeyActive,
						isPinned: isKeyPinned,
						inactiveInStrategy: isKeyInactive,
						busy: keyBusy,
						reorderBusy,
						onSave: saveKey,
						...moveKey ? { onMove: moveKey } : {}
					});
				}
				const found = accountMap.get(ref.id);
				if (!found) return null;
				return renderOAuthAccountCard({
					props,
					acc: found.acc,
					accIndex: found.accIndex,
					unifiedIndex,
					unifiedTotal,
					inactiveInStrategy: isOAuthInactive,
					activeIds,
					pinnedIds,
					now
				});
			}));
		}
		/** Theme-tokenized status dot color for an account card. */
		function accountDotColor(enabled, authState, isAuthRequired, isFullyCooling) {
			if (!enabled) return "var(--agy-status-muted, #64748b)";
			if (authState === "review" || isFullyCooling) return "var(--agy-status-warn, #f59e0b)";
			if (isAuthRequired) return "var(--agy-status-err, #ef4444)";
			return "var(--agy-status-ok, #10b981)";
		}
		/** Card label: a generated default alias is re-rendered in the active locale. */
		function accountDisplayAlias(acc, accIndex, t) {
			return accountDisplayAlias$1(t, acc, accIndex);
		}
		function extractActionUrl(text) {
			if (!text) return void 0;
			const m = text.match(/https:\/\/[^\s)\]>.,;"']+/);
			return m ? m[0] : void 0;
		}
		function renderPlanTierBadge(t, tier) {
			if (!tier || tier === "unknown") return null;
			const c = {
				ultra: {
					bg: "rgba(139, 92, 246, 0.14)",
					text: "#8b5cf6",
					border: "rgba(139, 92, 246, 0.4)"
				},
				pro: {
					bg: "rgba(59, 130, 246, 0.14)",
					text: "#3b82f6",
					border: "rgba(59, 130, 246, 0.4)"
				},
				free: {
					bg: "var(--agy-bg-subbox)",
					text: "var(--agy-text-secondary)",
					border: "var(--agy-border-subbox)"
				},
				enterprise: {
					bg: "rgba(16, 185, 129, 0.14)",
					text: "#10b981",
					border: "rgba(16, 185, 129, 0.4)"
				}
			}[tier];
			const label = t(`plan.${tier}`);
			return h$1("span", {
				className: `agy-plan-badge agy-plan-${tier}`,
				title: label,
				style: {
					...S.badgeTag,
					background: c.bg,
					color: c.text,
					border: `1px solid ${c.border}`,
					fontSize: "10px",
					fontWeight: 700,
					padding: "1px 6px",
					letterSpacing: "0.02em",
					whiteSpace: "nowrap"
				}
			}, label);
		}
		function renderStatusBadges(t, acc, ctx) {
			const { isAuthRequired, authState } = ctx;
			const planTier = resolveAccountPlanTier(acc, ctx.accountModelIds);
			const authLabel = authState === "tos" ? t("status.tosBanned") : authState === "validation" ? t("status.validationRequired") : authState === "review" ? t("status.authReview") : t("status.authRequired");
			const authColor = authState === "review" ? {
				color: "var(--agy-auth-review-text, #b45309)",
				borderColor: "var(--agy-auth-review-border, #fcd34d)",
				bg: "var(--agy-auth-review-bg, rgba(245, 158, 11, 0.14))"
			} : {
				color: "var(--agy-status-err, #ef4444)",
				borderColor: "var(--agy-auth-err-border, #fca5a5)",
				bg: "var(--agy-badge-email-bg)"
			};
			const authTitle = authState === "review" ? `${acc.authError || authLabel} · ${t("status.authReviewHint")}` : acc.authError || authLabel;
			const actionUrl = isAuthRequired ? extractActionUrl(acc.authError) ?? (typeof acc.quotaUnavailable?.actionUrl === "string" && acc.quotaUnavailable.actionUrl.startsWith("https://") ? acc.quotaUnavailable.actionUrl : void 0) : void 0;
			return [
				renderPlanTierBadge(t, planTier),
				acc.email ? h$1("span", {
					className: "agy-card-email",
					style: {
						...S.badgeTag,
						background: "var(--agy-badge-email-bg)",
						color: "var(--agy-badge-email-text)",
						border: "1px solid var(--agy-badge-email-border)",
						gap: "4px",
						fontSize: "11px",
						padding: "1px 6px",
						whiteSpace: "nowrap"
					},
					title: acc.email
				}, uiIcon("mail", 10, "var(--agy-badge-email-text)"), acc.email) : null,
				acc.aiCreditsBalance !== void 0 || acc.useG1Credits === true ? h$1("span", {
					style: {
						...S.badgeTag,
						background: "rgba(139, 92, 246, 0.12)",
						color: "#8b5cf6",
						border: "1px solid rgba(139, 92, 246, 0.35)",
						fontSize: "10px",
						padding: "1px 5px",
						whiteSpace: "nowrap"
					},
					title: t("account.creditsOverride")
				}, acc.aiCreditsBalance !== void 0 ? t("account.creditsBadgeBalance", { count: acc.aiCreditsBalance }) : t("account.creditsBadgeOn")) : null,
				typeof acc.creditsCooldown?.cooldownUntil === "number" && acc.creditsCooldown.cooldownUntil > Date.now() ? h$1("span", {
					style: {
						...S.badgeTag,
						background: "var(--agy-warn-bg)",
						color: "var(--agy-warn-text)",
						border: "1px solid var(--agy-warn-border)",
						fontSize: "10px",
						padding: "1px 5px",
						whiteSpace: "nowrap"
					},
					title: acc.creditsCooldown.reason || t("account.creditsCooling")
				}, `${t("account.creditsCooling")} ${Math.max(1, Math.ceil((acc.creditsCooldown.cooldownUntil - Date.now()) / 6e4))}m`) : null,
				acc.proxyUrl ? h$1("span", {
					style: {
						...S.badgeTag,
						background: "var(--agy-badge-proxy-bg)",
						color: "var(--agy-badge-proxy-text)",
						border: "1px solid var(--agy-badge-proxy-border)",
						gap: "4px",
						fontSize: "10px",
						padding: "1px 5px"
					},
					title: acc.proxyUrl
				}, uiIcon("globe", 10, "var(--agy-badge-proxy-text)"), t("status.proxy")) : null,
				isAuthRequired ? h$1(actionUrl ? "a" : "span", {
					...actionUrl ? {
						href: actionUrl,
						target: "_blank",
						rel: "noopener noreferrer"
					} : {},
					title: authTitle,
					style: {
						...S.badgeTag,
						background: authColor.bg,
						color: authColor.color,
						border: `1px solid ${authColor.borderColor}`,
						gap: "3px",
						fontSize: "10px",
						padding: "1px 5px",
						fontWeight: 700,
						whiteSpace: "nowrap",
						flexShrink: 0,
						textDecoration: actionUrl ? "underline" : "none"
					}
				}, uiIcon("alert", 10, authColor.color), authLabel) : null,
				!acc.enabled ? h$1("span", {
					style: {
						...S.badgeTag,
						background: "var(--agy-bg-subbox)",
						color: "var(--agy-text-secondary)",
						border: "1px solid var(--agy-border-subbox)",
						gap: "3px",
						fontSize: "10px",
						padding: "1px 5px",
						fontWeight: 700
					},
					title: t("status.disabled")
				}, uiIcon("power", 10, "var(--agy-status-muted, #64748b)"), t("status.disabled")) : null,
				ctx.inactiveInStrategy ? h$1("span", { style: {
					...S.badgeTag,
					fontSize: "10px",
					padding: "1px 5px"
				} }, t("credential.inactiveInStrategy")) : null,
				renderDuplicateBadge(t, acc, ctx.accounts)
			];
		}
		function renderHeaderBadges(t, acc, ctx) {
			const { isPrimary, dotColor, displayAlias, unifiedIndex, isEditingAlias, setEditingAliasId } = ctx;
			const priorityNum = unifiedIndex + 1;
			return h$1("div", {
				className: "agy-card-title-cluster",
				style: {
					display: "flex",
					alignItems: "center",
					gap: "6px",
					flexWrap: "wrap",
					minWidth: 0
				}
			}, h$1("span", {
				style: {
					...S.badgeTag,
					fontWeight: 700,
					fontSize: "10.5px",
					padding: "1px 5px",
					background: isPrimary ? "var(--agy-badge-primary-bg)" : "var(--agy-badge-tag-bg)",
					color: isPrimary ? "var(--agy-badge-primary-text)" : "var(--agy-badge-tag-text)",
					border: `1px solid ${isPrimary ? "var(--agy-badge-primary-border)" : "var(--agy-badge-tag-border)"}`
				},
				title: t("account.priorityTitle", { num: priorityNum })
			}, `#${priorityNum}`), h$1("span", {
				className: "agy-pulse-dot",
				style: {
					color: dotColor,
					background: dotColor,
					boxShadow: "0 0 0 2px color-mix(in srgb, currentColor 22%, transparent)",
					marginLeft: "1px"
				}
			}), h$1("span", {
				className: "agy-card-alias",
				style: {
					fontWeight: 700,
					fontSize: "13px",
					color: "var(--agy-text-primary)",
					whiteSpace: "nowrap",
					overflow: "hidden",
					textOverflow: "ellipsis",
					maxWidth: "100%",
					cursor: "text",
					borderRadius: "4px",
					padding: "0 3px",
					margin: "0 -3px",
					borderBottom: isEditingAlias ? "1px dashed var(--agy-text-secondary)" : "1px dashed transparent"
				},
				title: `${t("account.renameTitle")} · ${displayAlias}`,
				onClick: () => setEditingAliasId(isEditingAlias ? null : acc.id),
				onKeyDown: (e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault?.();
						setEditingAliasId(isEditingAlias ? null : acc.id);
					}
				},
				role: "button",
				tabIndex: 0
			}, displayAlias));
		}
		function renderMetaRow(t, acc, ctx) {
			const badges = renderStatusBadges(t, acc, ctx).filter(Boolean);
			if (badges.length === 0) return null;
			return h$1("div", {
				className: "agy-card-meta",
				style: {
					display: "flex",
					alignItems: "center",
					gap: "5px",
					flexWrap: "wrap",
					minWidth: 0,
					paddingLeft: "1px"
				}
			}, ...badges);
		}
		function renderCardHeader(t, acc, ctx) {
			const { isEditingProxy, isEditingAlias, isAuthRequired, isSyncing, isWarming, isWarmupQueued, displayAlias, accIndex, unifiedIndex, unifiedTotal, accounts, pool, loadingAction, accountActionBusy, handlers, setEditingProxyId, setEditingAliasId } = ctx;
			return h$1("div", {
				className: "agy-card-header",
				style: {
					display: "flex",
					flexDirection: "column",
					gap: "5px",
					userSelect: "none",
					marginBottom: "8px"
				}
			}, h$1("div", {
				className: "agy-card-head",
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: "8px",
					flexWrap: "wrap"
				}
			}, renderHeaderBadges(t, acc, ctx), renderActionButtons(t, acc, {
				accIndex,
				unifiedIndex,
				unifiedTotal,
				accounts,
				isEditingProxy,
				isEditingAlias,
				isAuthRequired,
				isSyncing,
				isWarming,
				isWarmupQueued,
				displayAlias,
				pool,
				loadingAction,
				accountActionBusy,
				handlers,
				setEditingProxyId,
				setEditingAliasId
			})), renderMetaRow(t, acc, ctx));
		}
		//#endregion
		//#region src/client/sections/BtwSettingsRows.ts
		function renderBtwRow(t, status, catalogModels, loadingAction, setCfg, labels) {
			const selectableModels = orchestratorRoleModels(catalogModels);
			const currentModel = status.btwModel ?? "";
			const currentEffort = status.btwEffort ?? "";
			async function onModelChange(nextModel) {
				await setCfg("btwModel", nextModel);
				if (currentEffort.trim() === "") return;
				const trimmed = nextModel.trim();
				const entry = trimmed === "" ? void 0 : selectableModels.find((m) => m.id === trimmed);
				const supported = trimmed === "" ? void 0 : entry ? modelEfforts(entry) : void 0;
				if (supported !== void 0 && !supported.includes(currentEffort.trim().toLowerCase())) await setCfg("btwEffort", "");
			}
			return h$1(Row, {
				key: "btw-model-row",
				style: { gap: "8px 10px" },
				left: rowCaption(t("config.btw"), t("config.btwDesc")),
				right: h$1("div", { style: S.cfgRowRight }, h$1(Select, {
					value: currentModel,
					ariaLabel: t("config.btwModel"),
					title: t("config.btwModelDesc"),
					disabled: loadingAction === "config:btwModel",
					onChange: (e) => void onModelChange(e?.target?.value ?? ""),
					options: translateModelOptions(currentModel, selectableModels, t("config.translateModelAuto"))
				}), h$1(Select, {
					value: currentEffort,
					ariaLabel: t("config.btwEffort"),
					title: t("config.btwEffortDesc"),
					style: {
						minWidth: "78px",
						maxWidth: "110px"
					},
					disabled: loadingAction === "config:btwEffort",
					onChange: (e) => void setCfg("btwEffort", e?.target?.value ?? ""),
					options: translateEffortOptions(currentEffort, labels, currentModel, selectableModels)
				}))
			});
		}
		//#endregion
		//#region src/client/sections/CatalogRows.ts
		function renderPoolWideCatalogRow(args) {
			const { t, status, loadingAction, setCfg } = args;
			const on = status.poolWideCatalog === true;
			return h$1(Row, {
				left: rowCaption(t("config.poolWideCatalog"), t("config.poolWideCatalogDesc")),
				right: segGroup([h$1(Button, {
					variant: on ? "segActive" : "seg",
					disabled: loadingAction === "config:poolWideCatalog",
					onClick: () => void setCfg("poolWideCatalog", true)
				}, t("config.on")), h$1(Button, {
					variant: !on ? "segActive" : "seg",
					disabled: loadingAction === "config:poolWideCatalog",
					onClick: () => void setCfg("poolWideCatalog", false)
				}, t("config.off"))])
			});
		}
		//#endregion
		//#region src/client/sections/ConversationsStorageRow.ts
		function parseCleanPreview(res) {
			const text = [res?.stdout, res?.stderr].filter((s) => typeof s === "string" && s.trim() !== "").join("\n").trim();
			if (!text) return null;
			if (/^(?:nothing to clean|no (?:stale |orphan )?conversations|0 conversations)/im.test(text)) return null;
			const summaryMatch = /(\d+)\s+conversations?/i.exec(text);
			if (summaryMatch) {
				const n = Number(summaryMatch[1]);
				if (n === 0) return null;
				return {
					text,
					count: n
				};
			}
			const itemLines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== "" && !/^(?:dry[- ]?run|would (?:clean|remove)|saved conversations)/i.test(l));
			return {
				text,
				count: itemLines.length > 0 ? itemLines.length : 1
			};
		}
		function renderStorageBody(t, data, preview) {
			if (!data?.ok && !preview) return null;
			const items = data?.items ?? [];
			const totalCount = data?.totalCount ?? items.length;
			const totalSize = data?.totalSize && data.totalSize.trim() !== "" ? data.totalSize : "0 B";
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "4px"
			} }, data?.ok ? h$1("span", { style: S.muted }, totalCount > 0 || items.length > 0 ? t("convs.summary", {
				count: totalCount,
				size: totalSize
			}) : t("convs.empty")) : null, ...data?.ok ? items.slice(0, 5).map((it) => h$1("div", {
				key: it.id,
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: "8px",
					padding: "3px 7px",
					borderRadius: "5px",
					background: "var(--agy-bg-subbox)",
					fontSize: "11px"
				}
			}, h$1("span", {
				style: {
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
					color: "var(--agy-text-primary)"
				},
				title: it.id
			}, it.title || it.id), h$1("span", { style: {
				color: "var(--agy-text-secondary)",
				fontFamily: "ui-monospace, monospace",
				flexShrink: 0
			} }, it.size || "0 B"))) : [], preview ? h$1("pre", { style: {
				margin: "2px 0 0",
				padding: "6px 8px",
				borderRadius: "5px",
				background: "var(--agy-bg-subbox)",
				color: "var(--agy-text-secondary)",
				fontFamily: "ui-monospace, monospace",
				fontSize: "10.5px",
				lineHeight: 1.35,
				maxHeight: "110px",
				overflowY: "auto",
				whiteSpace: "pre-wrap",
				wordBreak: "break-word"
			} }, preview.text) : null);
		}
		function ConversationsStorageRow(props) {
			const { t, showToast } = props;
			const [open, setOpen] = useState$1(false);
			const [busy, setBusy] = useState$1(null);
			const [data, setData] = useState$1(null);
			const [preview, setPreview] = useState$1(null);
			const scan = async () => {
				setBusy("scan");
				try {
					const res = await getJson("/plugins/agy-link/conversations/list?limit=30&sort=size");
					setData(res);
					setPreview(null);
					if (!res || !res.ok) showToast(res?.error || t("convs.error"), "warn");
				} finally {
					setBusy(null);
				}
			};
			const previewClean = async () => {
				setBusy("preview");
				try {
					const res = await postJson("/plugins/agy-link/conversations/clean", {
						dryRun: true,
						keepRecent: 20
					});
					if (!res || !res.ok) {
						showToast(typeof res?.error === "string" ? res.error : t("convs.error"), "warn");
						return;
					}
					const parsed = parseCleanPreview(res);
					setPreview(parsed);
					if (!parsed) showToast(t("convs.empty"), "info");
				} finally {
					setBusy(null);
				}
			};
			const runClean = async () => {
				setBusy("clean");
				try {
					const res = await postJson("/plugins/agy-link/conversations/clean", {
						dryRun: false,
						keepRecent: 20
					});
					if (!res || !res.ok) {
						showToast(typeof res?.error === "string" ? res.error : t("convs.error"), "warn");
						return;
					}
					showToast(t("convs.cleaned"), "success");
					setPreview(null);
					await scan();
				} finally {
					setBusy(null);
				}
			};
			const runCompact = async () => {
				setBusy("compact");
				try {
					const res = await postJson("/plugins/agy-link/conversations/compact", { dryRun: false });
					if (!res || !res.ok) {
						showToast(typeof res?.error === "string" ? res.error : t("convs.error"), "warn");
						return;
					}
					showToast(t("convs.compacted"), "success");
					await scan();
				} finally {
					setBusy(null);
				}
			};
			return h$1("div", { style: {
				borderTop: "1px solid var(--agy-border-divider)",
				paddingTop: "8px",
				display: "flex",
				flexDirection: "column",
				gap: "6px"
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "8px",
				flexWrap: "wrap"
			} }, h$1("button", {
				type: "button",
				className: "agy-disclosure-btn",
				onClick: () => setOpen((v) => !v)
			}, `${t("convs.heading")} ${open ? "▾" : "▸"}`), open ? h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "6px",
				flexWrap: "wrap"
			} }, h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				disabled: busy !== null,
				onClick: () => void scan()
			}, ...busy === "scan" ? [Spinner(), t("convs.scanning")] : [t("convs.scan")]), h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				disabled: busy !== null,
				onClick: () => void previewClean()
			}, t("convs.previewClean")), preview ? h$1(Button, {
				variant: "danger",
				size: "sm",
				className: "agy-btn",
				disabled: busy !== null,
				onClick: () => void runClean()
			}, t("convs.confirmClean", { count: preview.count })) : null, h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				disabled: busy !== null,
				onClick: () => void runCompact()
			}, t("convs.compact"))) : null), open ? renderStorageBody(t, data, preview) : null);
		}
		//#endregion
		//#region src/client/sections/EcosystemPanel.ts
		function summaryBadge(key, text) {
			return h$1("span", {
				key,
				style: S.badgeTag
			}, text);
		}
		/** One row shape for every ecosystem group, so lists read as one surface. */
		const listRowStyle = {
			display: "flex",
			alignItems: "baseline",
			gap: "8px",
			minWidth: 0,
			padding: "4px 8px",
			borderRadius: "6px",
			background: "var(--agy-bg-subbox)",
			border: "1px solid var(--agy-border-subbox)"
		};
		function groupHeading(text) {
			return h$1("div", { style: {
				fontWeight: 600,
				fontSize: "11.5px",
				color: "var(--agy-text-secondary)"
			} }, text);
		}
		function renderPluginsGroup(t, snap, busyId, onToggle) {
			if (snap.plugins.length === 0) return null;
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "4px"
			} }, groupHeading(t("eco.plugins", { count: snap.plugins.length })), ...snap.plugins.map((p) => h$1("div", {
				key: "pl-" + p.id,
				style: {
					...listRowStyle,
					alignItems: "center",
					justifyContent: "space-between"
				}
			}, h$1("div", { style: {
				minWidth: 0,
				flex: "1 1 0"
			} }, h$1("div", {
				style: {
					fontSize: "12px",
					fontWeight: 600,
					color: "var(--agy-text-primary)",
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap"
				},
				title: `${p.name} (${p.source})`
			}, `${p.name} (${p.source})`), p.description ? h$1("div", { style: {
				...S.muted,
				overflow: "hidden",
				textOverflow: "ellipsis",
				whiteSpace: "nowrap"
			} }, p.description) : null), h$1(Button, {
				variant: p.enabled ? "primary" : "default",
				size: "sm",
				className: "agy-btn",
				disabled: busyId === p.id,
				onClick: () => onToggle(p.id, !p.enabled)
			}, p.enabled ? t("config.on") : t("config.off")))));
		}
		function renderAgentsGroup(t, snap, currentAgent, loadingAction, setCfg) {
			if (snap.agents.length === 0) return null;
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "4px"
			} }, groupHeading(t("eco.agents", { count: snap.agents.length })), ...snap.agents.map((a) => {
				const active = currentAgent.trim() === a.name;
				return h$1("div", {
					key: "ag-" + a.name + ":" + a.source,
					style: {
						...listRowStyle,
						alignItems: "center",
						justifyContent: "space-between"
					}
				}, h$1("div", { style: {
					minWidth: 0,
					flex: "1 1 0"
				} }, h$1("div", {
					style: {
						fontSize: "12px",
						fontWeight: 600,
						color: "var(--agy-text-primary)",
						overflow: "hidden",
						textOverflow: "ellipsis",
						whiteSpace: "nowrap"
					},
					title: `${a.name} (${a.source})`
				}, `${a.name} (${a.source})`), a.description ? h$1("div", {
					style: S.mutedLine,
					title: a.description
				}, a.description) : null), h$1(Button, {
					variant: active ? "primary" : "default",
					size: "sm",
					className: "agy-btn",
					disabled: loadingAction === "config:agent",
					onClick: () => void setCfg("agent", active ? "" : a.name)
				}, active ? t("eco.activeAgent") : t("eco.useAgent")));
			}));
		}
		function renderCompactSummaryList(t, snap) {
			const items = [];
			const row = (key, label, names) => h$1("div", {
				key,
				style: listRowStyle
			}, h$1("span", { style: {
				fontSize: "11.5px",
				fontWeight: 600,
				color: "var(--agy-text-primary)",
				flexShrink: 0
			} }, label), h$1("span", { style: {
				...S.muted,
				overflow: "hidden",
				textOverflow: "ellipsis",
				whiteSpace: "nowrap"
			} }, names.join(", ")));
			if (snap.mcpServers.length > 0) items.push(row("mcp", t("eco.mcp", { count: snap.mcpServers.length }), snap.mcpServers.map((m) => m.name)));
			if (snap.skills.length > 0) items.push(row("skills", t("eco.skills", { count: snap.skills.length }), snap.skills.map((s) => s.name)));
			if (snap.rules.length > 0) items.push(row("rules", t("eco.rules", { count: snap.rules.length }), snap.rules.map((r) => r.name)));
			if (items.length === 0 && snap.plugins.length === 0 && snap.agents.length === 0) items.push(h$1("div", {
				key: "empty",
				style: S.muted
			}, t("eco.empty")));
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "3px"
			} }, ...items);
		}
		function EcosystemPanel(props) {
			const { t, currentAgent, loadingAction, setCfg, showToast, defaultExpanded = false } = props;
			const [expanded, setExpanded] = useState$1(defaultExpanded);
			const [snap, setSnap] = useState$1(null);
			const [syncing, setSyncing] = useState$1(false);
			const [togglingPlugin, setTogglingPlugin] = useState$1(null);
			const loadSnapshot = async () => {
				const data = await getJson("/plugins/agy-link/ecosystem");
				if (data && Array.isArray(data.plugins)) setSnap(data);
			};
			useEffect$1(() => {
				loadSnapshot();
			}, []);
			const handleSync = async () => {
				setSyncing(true);
				try {
					const res = await postJson("/plugins/agy-link/ecosystem/sync", {});
					if (res && res.ok) {
						if (res.snapshot) setSnap(res.snapshot);
						const r = res.report;
						showToast(t("eco.synced", {
							accounts: Array.isArray(r?.syncedAccounts) ? r.syncedAccounts.length : 0,
							copied: r?.copiedFiles ?? 0,
							removed: r?.removedFiles ?? 0
						}), "success");
					} else showToast(t("eco.syncFailed"), "warn");
				} finally {
					setSyncing(false);
				}
			};
			const handleTogglePlugin = async (id, enabled) => {
				setTogglingPlugin(id);
				try {
					const res = await postJson("/plugins/agy-link/ecosystem/plugin", {
						id,
						enabled
					});
					if (res && res.ok && res.snapshot) {
						setSnap(res.snapshot);
						showToast(t("eco.pluginToggled", { id }), "success");
					} else showToast(t("eco.toggleFailed"), "warn");
				} finally {
					setTogglingPlugin(null);
				}
			};
			const badges = snap ? [
				summaryBadge("pl", t("eco.plugins", { count: snap.plugins.length })),
				summaryBadge("mcp", t("eco.mcp", { count: snap.mcpServers.length })),
				summaryBadge("ag", t("eco.agents", { count: snap.agents.length })),
				summaryBadge("sk", t("eco.skills", { count: snap.skills.length })),
				summaryBadge("rl", t("eco.rules", { count: snap.rules.length }))
			] : [];
			return h$1("div", { style: {
				borderTop: "1px solid var(--agy-border-divider)",
				paddingTop: "8px",
				display: "flex",
				flexDirection: "column",
				gap: "8px"
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "8px",
				flexWrap: "wrap",
				minWidth: 0
			} }, h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				minWidth: 0,
				flex: "1 1 180px"
			} }, h$1("span", { style: {
				color: "var(--agy-text-primary)",
				fontWeight: 600,
				fontSize: "12.5px"
			} }, t("eco.heading")), h$1("span", {
				style: S.mutedLine,
				title: t("eco.desc")
			}, t("eco.desc"))), h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "6px",
				flexShrink: 0
			} }, h$1(Button, {
				variant: "primary",
				size: "sm",
				className: "agy-btn",
				disabled: syncing,
				onClick: () => void handleSync()
			}, syncing ? t("eco.syncing") : t("eco.syncNow")), h$1(Button, {
				variant: "dashed",
				size: "sm",
				style: {
					gap: "4px",
					color: expanded ? "var(--dsw-alias-state-business-primary, #3b82f6)" : "var(--agy-text-secondary)"
				},
				onClick: () => {
					const next = !expanded;
					setExpanded(next);
					if (next && !snap) loadSnapshot();
				}
			}, uiIcon(expanded ? "chevronUp" : "chevronDown", 10), h$1("span", null, expanded ? t("eco.collapse") : t("eco.expand"))))), badges.length > 0 ? h$1("div", { style: {
				display: "flex",
				flexWrap: "wrap",
				gap: "6px"
			} }, ...badges) : null, expanded && snap ? h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "8px",
				paddingTop: "4px",
				borderTop: "1px solid var(--agy-border-divider)"
			} }, renderPluginsGroup(t, snap, togglingPlugin, (id, en) => void handleTogglePlugin(id, en)), renderAgentsGroup(t, snap, currentAgent, loadingAction, setCfg), renderCompactSummaryList(t, snap)) : null);
		}
		//#endregion
		//#region src/client/sections/ImageSettingsRows.ts
		const IMAGE_CLI_SAMPLE = "dsh-agy-image -p \"…\" -a 16:9 -o ./image.jpg";
		function ImageCliSampleRow(props) {
			const { t, copyImageCommand } = props;
			const [open, setOpen] = useState$1(false);
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "4px"
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "8px",
				flexWrap: "wrap"
			} }, h$1("button", {
				type: "button",
				className: "agy-disclosure-btn",
				onClick: () => setOpen((v) => !v)
			}, `${t("image.cliToggle")} ${open ? "▾" : "▸"}`), h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				title: IMAGE_CLI_SAMPLE,
				style: {
					flex: "0 0 auto",
					whiteSpace: "nowrap"
				},
				onClick: copyImageCommand
			}, t("config.imageCopy"))), open ? h$1("code", {
				style: {
					display: "block",
					minWidth: 0,
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
					fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
					fontSize: "11px",
					color: "var(--agy-text-secondary)",
					background: "var(--agy-bg-subbox)",
					border: "1px solid var(--agy-border-subbox)",
					borderRadius: "5px",
					padding: "4px 7px"
				},
				title: IMAGE_CLI_SAMPLE
			}, IMAGE_CLI_SAMPLE) : null);
		}
		function renderImageRow(t, status, catalogModels, loadingAction, setCfg, copyImageCommand, labels) {
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "6px"
			} }, h$1(Row, {
				style: {
					padding: 0,
					borderBottom: "none",
					gap: "8px 10px"
				},
				left: rowCaption(t("config.image"), t("config.imageDesc")),
				right: h$1("div", { style: S.cfgRowRight }, h$1(Select, {
					value: status.imageModel ?? "",
					ariaLabel: t("config.imageModel"),
					title: t("config.imageModelDesc"),
					disabled: loadingAction === "config:imageModel",
					onChange: (e) => void setCfg("imageModel", e?.target?.value ?? ""),
					options: translateModelOptions(status.imageModel ?? "", geminiCatalogModels(catalogModels), t("config.translateModelAuto"))
				}), h$1(Select, {
					value: status.imageEffort ?? "",
					ariaLabel: t("config.imageEffort"),
					title: t("config.imageEffortDesc"),
					style: {
						minWidth: "78px",
						maxWidth: "110px"
					},
					disabled: loadingAction === "config:imageEffort",
					onChange: (e) => void setCfg("imageEffort", e?.target?.value ?? ""),
					options: translateEffortOptions(status.imageEffort ?? "", labels, status.imageModel ?? "", catalogModels)
				}))
			}), h$1(ImageCliSampleRow, {
				t,
				copyImageCommand
			}));
		}
		//#endregion
		//#region src/client/sections/ModelsPanel.ts
		/**
		* Pure click planner for one model chip.
		*
		* A chip denied by `hiddenModels` used to be a dead end: older builds wrote that
		* deny-list from their own visibility toggles, the current panel only edits the
		* allow-list, and the deny-list wins on a conflict. Ticking such a chip added it
		* to `selectedModels` and changed nothing on screen (seen live with Claude Opus
		* 5.5: selected AND hidden, impossible to pick). Clicking a denied chip now
		* means "show it": its deny-list entries (including effort variants such as
		* `claude-opus-5-5-high`) are dropped and it is ticked if the allow-list is
		* restrictive.
		*/
		function planChipClick(params) {
			const { id, catalogIds, hidden, selected } = params;
			const unrestricted = selected.length === 0;
			const isTicked = (x) => unrestricted || selected.some((want) => modelMatches(want, x));
			const hiddenSet = new Set(hidden);
			if (hidden.some((h) => modelMatches(h, id))) {
				const plan = { hidden: hidden.filter((h) => !modelMatches(h, id)) };
				if (!isTicked(id)) plan.selected = [...selected, id];
				return plan;
			}
			if (!unrestricted) {
				const next = new Set(selected.filter((want) => !modelMatches(want, id)));
				if (!isTicked(id)) next.add(id);
				return { selected: Array.from(next) };
			}
			return { selected: catalogIds.filter((m) => !hiddenSet.has(m) && m !== id) };
		}
		function ModelsPanel({ t, catalogModels, hiddenModelSet, selectedModelSet, loadingAction, setSelectedModels, setHiddenModels }) {
			const unrestricted = selectedModelSet.size === 0;
			const selected = Array.from(selectedModelSet);
			const isTicked = (id) => unrestricted || selected.some((want) => modelMatches(want, id));
			const isVisible = (id) => !hiddenModelSet.has(id) && isTicked(id);
			const visibleCount = catalogModels.filter((m) => isVisible(m.id)).length;
			const busy = loadingAction === "config:selectedModels" || loadingAction === "config:hiddenModels";
			const onChipClick = (id) => {
				const plan = planChipClick({
					id,
					catalogIds: catalogModels.map((m) => m.id),
					hidden: Array.from(hiddenModelSet),
					selected
				});
				(async () => {
					if (plan.hidden !== void 0 && setHiddenModels !== void 0) await setHiddenModels(plan.hidden);
					if (plan.selected !== void 0) await setSelectedModels(plan.selected);
				})();
			};
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "6px"
			} }, h$1("span", { style: {
				color: "var(--agy-text-primary)",
				fontWeight: 600,
				fontSize: "12.5px"
			} }, t("models.label", {
				selected: visibleCount,
				total: catalogModels.length
			})), catalogModels.length === 0 ? h$1("span", { style: S.muted }, t("models.empty")) : h$1("div", { style: {
				display: "flex",
				flexWrap: "wrap",
				gap: "6px"
			} }, catalogModels.map((m) => {
				const denied = hiddenModelSet.has(m.id);
				const ticked = isVisible(m.id);
				const efforts = (m.efforts ?? []).map((id) => effortLabel(id));
				const title = (efforts.length > 0 ? m.id + " · " + efforts.join(" / ") : m.id) + (denied ? "\n" + t("models.deniedHint") : "");
				return h$1(Button, {
					key: m.id,
					variant: ticked ? "segActive" : "seg",
					title,
					disabled: busy,
					style: ticked ? void 0 : {
						opacity: .45,
						textDecoration: "line-through"
					},
					onClick: () => onChipClick(m.id)
				}, m.name);
			})), h$1("span", { style: S.muted }, t("models.hint")));
		}
		//#endregion
		//#region src/client/sections/OrchestratorSettingsRows.ts
		const ROLE_SPECS = [{
			role: "planner",
			titleKey: "config.orchestratorPlanner",
			descKey: "config.orchestratorPlannerDesc",
			modelAriaKey: "config.orchestratorPlannerModel",
			effortAriaKey: "config.orchestratorPlannerEffort",
			modelKey: "orchestratorPlannerModel",
			effortKey: "orchestratorPlannerEffort",
			currentModel: (s) => s.orchestratorPlannerModel ?? "",
			currentEffort: (s) => s.orchestratorPlannerEffort ?? ""
		}, {
			role: "executor",
			titleKey: "config.orchestratorExecutor",
			descKey: "config.orchestratorExecutorDesc",
			modelAriaKey: "config.orchestratorExecutorModel",
			effortAriaKey: "config.orchestratorExecutorEffort",
			modelKey: "orchestratorExecutorModel",
			effortKey: "orchestratorExecutorEffort",
			currentModel: (s) => s.orchestratorExecutorModel ?? "",
			currentEffort: (s) => s.orchestratorExecutorEffort ?? ""
		}];
		function renderOrchestratorRows(t, status, catalogModels, loadingAction, setCfg, labels) {
			const autoLabel = t("config.orchestratorModelAuto");
			async function onModelChange(spec, nextModel, currentEffort) {
				await setCfg(spec.modelKey, nextModel);
				if (currentEffort.trim() === "") return;
				const roleCatalog = orchestratorRoleModelsFor(spec.role, catalogModels);
				const trimmed = nextModel.trim();
				const entry = trimmed === "" ? void 0 : roleCatalog.find((m) => m.id === trimmed);
				const supported = trimmed === "" ? [] : entry ? modelEfforts(entry) : void 0;
				if (supported !== void 0 && !supported.includes(currentEffort.trim().toLowerCase())) await setCfg(spec.effortKey, "");
			}
			return ROLE_SPECS.map((spec) => {
				const busy = loadingAction === "config:" + spec.modelKey || loadingAction === "config:" + spec.effortKey;
				const currentModel = spec.currentModel(status);
				const currentEffort = spec.currentEffort(status);
				const roleCatalog = orchestratorRoleModelsFor(spec.role, catalogModels);
				const effortOptions = orchestratorEffortOptions(currentEffort, labels, currentModel, roleCatalog);
				return h$1(Row, {
					key: spec.role,
					left: rowCaption(t(spec.titleKey), t(spec.descKey)),
					right: h$1("div", { style: S.cfgRowRight }, h$1(Select, {
						ariaLabel: t(spec.modelAriaKey),
						disabled: busy,
						value: currentModel,
						options: translateModelOptions(currentModel, roleCatalog, autoLabel),
						style: { maxWidth: "100%" },
						onChange: (e) => void onModelChange(spec, e?.target?.value ?? "", currentEffort)
					}), h$1(Select, {
						ariaLabel: t(spec.effortAriaKey),
						disabled: busy || effortOptions.length <= 1,
						value: currentEffort,
						options: effortOptions,
						onChange: (e) => void setCfg(spec.effortKey, e?.target?.value ?? "")
					}))
				});
			});
		}
		//#endregion
		//#region src/client/sections/RuntimeControlsRows.ts
		function renderBoolConfigRow(opts) {
			return h$1(Row, {
				key: "cfg-" + opts.cfgKey,
				left: rowCaption(opts.title, opts.desc),
				right: segGroup([h$1(Button, {
					key: "on",
					variant: opts.value ? "segActive" : "seg",
					disabled: opts.loadingAction === "config:" + opts.cfgKey,
					onClick: () => void opts.setCfg(opts.cfgKey, true)
				}, opts.t("config.on")), h$1(Button, {
					key: "off",
					variant: !opts.value ? "segActive" : "seg",
					disabled: opts.loadingAction === "config:" + opts.cfgKey,
					onClick: () => void opts.setCfg(opts.cfgKey, false)
				}, opts.t("config.off"))])
			});
		}
		const boolRow = renderBoolConfigRow;
		function renderPermissionModeRow(props) {
			const { t, status, loadingAction, setCfg } = props;
			const cur = status.permissionMode || "skip";
			const modes = [
				{
					id: "skip",
					label: t("config.modeSkip")
				},
				{
					id: "auto",
					label: t("config.modeAuto")
				},
				{
					id: "accept-edits",
					label: t("config.modeAcceptEdits")
				},
				{
					id: "plan",
					label: t("config.modePlan")
				}
			];
			return h$1(Row, {
				style: {
					gap: "10px",
					flexWrap: "wrap"
				},
				left: rowCaption(t("config.permissionMode"), t("config.permissionModeDesc")),
				right: segGroup(modes.map((m) => h$1(Button, {
					key: m.id,
					variant: cur === m.id ? "segActive" : "seg",
					disabled: loadingAction === "config:permissionMode",
					onClick: () => void setCfg("permissionMode", m.id)
				}, m.label)))
			});
		}
		function renderTransportRow(props) {
			const { t, status, loadingAction, setCfg } = props;
			const transport = status.transport === "cli" ? "cli" : "acp";
			const acpInfo = status.acpStatus;
			const procTotal = acpInfo ? (acpInfo.activeProcesses ?? 0) + (acpInfo.drainingProcesses ?? 0) + (acpInfo.strayProcesses ?? 0) : 0;
			const notes = [];
			if (acpInfo && (acpInfo.drainingProcesses ?? 0) > 0) notes.push(t("config.acpStatsDraining", { draining: acpInfo.drainingProcesses }));
			if (acpInfo && (acpInfo.strayProcesses ?? 0) > 0) notes.push(t("config.acpStatsStray", { stray: acpInfo.strayProcesses }));
			const statsLabel = acpInfo === void 0 || acpInfo === null ? "" : t("config.acpStats", {
				procs: procTotal,
				sessions: acpInfo.sessions
			}) + (notes.length > 0 ? " " + notes.join(" ") : "");
			return h$1(Row, {
				style: {
					gap: "10px",
					flexWrap: "wrap"
				},
				left: rowCaption(t("config.transport"), t("config.transportDesc")),
				right: h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: "8px",
					flexWrap: "wrap"
				} }, transport === "acp" && acpInfo ? h$1("span", {
					style: S.badgeTag,
					title: t("config.acpStatsHint")
				}, statsLabel) : null, segGroup([h$1(Button, {
					key: "cli",
					variant: transport === "cli" ? "segActive" : "seg",
					disabled: loadingAction === "config:transport",
					onClick: () => void setCfg("transport", "cli")
				}, t("config.transportCli")), h$1(Button, {
					key: "acp",
					variant: transport === "acp" ? "segActive" : "seg",
					disabled: loadingAction === "config:transport",
					onClick: () => void setCfg("transport", "acp")
				}, t("config.transportAcp"))]))
			});
		}
		function AutoCompactOverrideRow(props) {
			const { t, status, loadingAction, setCfg } = props;
			const saved = (status.autoCompactOverride ?? "").trim();
			const [draft, setDraft] = useState$1(null);
			const value = draft ?? saved;
			const busy = loadingAction === "config:autoCompactOverride";
			return h$1(Row, {
				left: rowCaption(t("config.autoCompact"), t("config.autoCompactDesc")),
				right: h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: "6px",
					flexWrap: "wrap",
					maxWidth: "100%"
				} }, h$1("input", {
					style: {
						...S.input,
						width: "130px",
						maxWidth: "100%",
						padding: "3px 8px",
						fontSize: "11.5px"
					},
					value,
					placeholder: t("config.autoCompactPlaceholder"),
					"aria-label": t("config.autoCompact"),
					onChange: (e) => setDraft(e?.target?.value ?? "")
				}), h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					disabled: busy || value.trim() === saved,
					onClick: () => void setCfg("autoCompactOverride", value.trim()).then(() => setDraft(null))
				}, t("config.save")), saved !== "" ? h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					disabled: busy,
					onClick: () => void setCfg("autoCompactOverride", "").then(() => setDraft(null))
				}, t("config.clear")) : null)
			});
		}
		function renderAgentRow(props) {
			const { t, status, loadingAction, setCfg, draft, setDraft } = props;
			const saved = (status.agent ?? "").trim();
			const busy = loadingAction === "config:agent";
			return h$1(Row, {
				left: rowCaption(t("config.agent"), t("config.agentDesc")),
				right: h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: "6px",
					flexWrap: "wrap",
					maxWidth: "100%"
				} }, h$1("input", {
					style: {
						...S.input,
						width: "165px",
						maxWidth: "100%",
						padding: "3px 8px",
						fontSize: "11.5px"
					},
					value: draft,
					placeholder: t("config.agentPlaceholder"),
					"aria-label": t("config.agent"),
					onChange: (e) => setDraft(e?.target?.value ?? "")
				}), h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					disabled: busy || draft.trim() === saved,
					onClick: () => void setCfg("agent", draft.trim())
				}, t("config.save")), saved !== "" ? h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					disabled: busy,
					onClick: () => void setCfg("agent", "")
				}, t("config.clear")) : null)
			});
		}
		/** Split comma/newline separated directory paths while keeping spaces inside folder names. */
		function parseAddDirs(text) {
			return text.split(/[,，\r\n]+/).map((s) => s.trim()).filter((s) => s !== "");
		}
		function AddDirsRow(props) {
			const { t, status, loadingAction, setCfg } = props;
			const savedDirs = status.addDirs ?? [];
			const savedText = savedDirs.join(", ");
			const [draft, setDraft] = useState$1(null);
			const value = draft ?? savedText;
			const parsed = parseAddDirs(value);
			const dirty = parsed.join("\0") !== savedDirs.join("\0");
			const busy = loadingAction === "config:addDirs";
			return h$1(Row, {
				left: rowCaption(t("config.addDirs"), t("config.addDirsDesc")),
				right: h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: "6px",
					flexWrap: "wrap",
					maxWidth: "100%"
				} }, h$1("input", {
					style: {
						...S.input,
						width: "210px",
						maxWidth: "100%",
						padding: "3px 8px",
						fontSize: "11.5px"
					},
					value,
					placeholder: t("config.addDirsPlaceholder"),
					"aria-label": t("config.addDirs"),
					onChange: (e) => setDraft(e?.target?.value ?? "")
				}), h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					disabled: busy || !dirty,
					onClick: () => void setCfg("addDirs", parsed).then(() => setDraft(null))
				}, t("config.save")), savedDirs.length > 0 ? h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					disabled: busy,
					onClick: () => void setCfg("addDirs", []).then(() => setDraft(null))
				}, t("config.clear")) : null)
			});
		}
		function renderImageToolRow(props) {
			return boolRow({
				t: props.t,
				title: props.t("config.imageTool"),
				desc: props.t("config.imageToolDesc"),
				cfgKey: "imageTool",
				value: props.status.imageTool !== false,
				loadingAction: props.loadingAction,
				setCfg: props.setCfg
			});
		}
		function renderSyncCustomizationsRow(props) {
			return boolRow({
				t: props.t,
				title: props.t("config.syncCustomizations"),
				desc: props.t("config.syncCustomizationsDesc"),
				cfgKey: "syncAccountCustomizations",
				value: props.status.syncAccountCustomizations !== false,
				loadingAction: props.loadingAction,
				setCfg: props.setCfg
			});
		}
		function RuntimeControlsSection(props) {
			const { t, status, loadingAction, setCfg, exclude } = props;
			const [agentDraft, setAgentDraft] = useState$1(status.agent ?? "");
			useEffect$1(() => {
				setAgentDraft(status.agent ?? "");
			}, [status.agent]);
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			} }, renderPermissionModeRow(props), boolRow({
				t,
				title: t("config.sandbox"),
				desc: t("config.sandboxDesc"),
				cfgKey: "sandbox",
				value: status.sandbox === true,
				loadingAction,
				setCfg
			}), renderTransportRow(props), h$1(AutoCompactOverrideRow, { ...props }), exclude?.imageTool ? null : renderImageToolRow(props), exclude?.syncCustomizations ? null : renderSyncCustomizationsRow(props), boolRow({
				t,
				title: t("config.backgroundWakeup"),
				desc: t("config.backgroundWakeupDesc"),
				cfgKey: "backgroundWakeup",
				value: status.backgroundWakeup === true,
				loadingAction,
				setCfg
			}), boolRow({
				t,
				title: t("config.mcpBridge"),
				desc: t("config.mcpBridgeDesc"),
				cfgKey: "mcpBridge",
				value: status.mcpBridge === true,
				loadingAction,
				setCfg
			}), status.mcpBridge === true ? h$1(Row, {
				left: rowCaption(t("config.mcpBridgeScope"), t("config.mcpBridgeScopeDesc")),
				right: segGroup(["all", "host-only"].map((scope) => h$1(Button, {
					key: scope,
					variant: (status.mcpBridgeScope ?? "all") === scope ? "segActive" : "seg",
					disabled: loadingAction === "config:mcpBridgeScope",
					onClick: () => void setCfg("mcpBridgeScope", scope)
				}, t(scope === "all" ? "config.mcpScopeAll" : "config.mcpScopeHostOnly"))))
			}) : null, boolRow({
				t,
				title: t("config.mcpSchemaDoctor"),
				desc: t("config.mcpSchemaDoctorDesc"),
				cfgKey: "mcpSchemaDoctor",
				value: status.mcpSchemaDoctor !== false,
				loadingAction,
				setCfg
			}), boolRow({
				t,
				title: t("config.builtInMediaPreviewOnly"),
				desc: t("config.builtInMediaPreviewOnlyDesc"),
				cfgKey: "builtInMediaPreviewOnly",
				value: status.builtInMediaPreviewOnly === true,
				loadingAction,
				setCfg
			}), renderAgentRow({
				...props,
				draft: agentDraft,
				setDraft: setAgentDraft
			}), h$1(AddDirsRow, { ...props }));
		}
		//#endregion
		//#region src/client/sections/WarmupConfigRows.ts
		/** Comma/space separated model list -> string[]; empty string means "family defaults". */
		function parseWarmupModels(text) {
			return text.split(/[,，\s]+/).map((s) => s.trim()).filter((s) => s !== "");
		}
		function modelsRow(props) {
			const { t, status, loadingAction, setCfg } = props;
			const saved = (status.warmupModels ?? []).join(", ");
			const [draft, setDraft] = useState$1(null);
			const value = draft ?? saved;
			const parsed = parseWarmupModels(value);
			const dirty = parsed.join(",") !== (status.warmupModels ?? []).join(",");
			const busy = loadingAction === "config:warmupModels";
			return h$1(Row, {
				left: rowCaption(t("config.warmupModelsLabel"), t("config.warmupModelsDesc")),
				right: h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: "6px",
					flexWrap: "wrap",
					maxWidth: "100%"
				} }, h$1("input", {
					style: {
						...S.input,
						width: "210px",
						maxWidth: "100%",
						padding: "3px 8px",
						fontSize: "11.5px"
					},
					value,
					placeholder: t("config.warmupModelsPlaceholder"),
					"aria-label": t("config.warmupModelsLabel"),
					onChange: (e) => setDraft(e?.target?.value ?? "")
				}), h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					disabled: busy || !dirty,
					onClick: () => void setCfg("warmupModels", parsed).then(() => setDraft(null))
				}, t("config.save")))
			});
		}
		function maxProbesRow(props) {
			const { t, status, loadingAction, setCfg } = props;
			const saved = String(status.warmupMaxProbesPerRun ?? 0);
			const [draft, setDraft] = useState$1(null);
			const value = draft ?? saved;
			const num = Number.parseInt(value, 10);
			const valid = Number.isFinite(num) && num >= 0 && num <= 200;
			const busy = loadingAction === "config:warmupMaxProbesPerRun";
			return h$1(Row, {
				left: rowCaption(t("config.warmupMaxProbes"), t("config.warmupMaxProbesDesc")),
				right: h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: "6px",
					flexWrap: "wrap",
					maxWidth: "100%"
				} }, h$1("input", {
					style: {
						...S.input,
						width: "72px",
						padding: "3px 8px",
						fontSize: "11.5px"
					},
					value,
					inputMode: "numeric",
					"aria-label": t("config.warmupMaxProbes"),
					onChange: (e) => setDraft(e?.target?.value ?? "")
				}), h$1(Button, {
					variant: "default",
					size: "sm",
					className: "agy-btn",
					disabled: busy || !valid || String(num) === saved,
					onClick: () => void setCfg("warmupMaxProbesPerRun", num).then(() => setDraft(null))
				}, t("config.save")))
			});
		}
		function warmupConfigRows(props) {
			const { t, status, loadingAction, setCfg } = props;
			const windows = [
				{
					id: "weekly",
					label: t("config.warmupWindowWeekly")
				},
				{
					id: "5h",
					label: t("config.warmupWindow5h")
				},
				{
					id: "both",
					label: t("config.warmupWindowBoth")
				}
			];
			const current = status.warmupWindows ?? "weekly";
			const emptyModels = (status.warmupModels ?? []).length === 0;
			return [
				status.autoWarmup === true && emptyModels ? h$1("div", {
					key: "warmup-empty-warn",
					style: {
						padding: "6px 9px",
						borderRadius: "6px",
						background: "var(--agy-warn-bg)",
						color: "var(--agy-warn-text)",
						border: "1px solid var(--agy-warn-border)",
						fontSize: "11.5px",
						fontWeight: 600
					}
				}, t("warmup.emptyModelsWarn")) : null,
				h$1(Row, {
					key: "warmup-windows",
					left: rowCaption(t("config.warmupWindows"), t("config.warmupWindowsDesc")),
					right: segGroup(windows.map((w) => h$1(Button, {
						key: w.id,
						variant: current === w.id ? "segActive" : "seg",
						disabled: loadingAction === "config:warmupWindows",
						onClick: () => void setCfg("warmupWindows", w.id)
					}, w.label)))
				}),
				h$1(modelsRow, {
					key: "warmup-models",
					...props
				}),
				h$1(maxProbesRow, {
					key: "warmup-max-probes",
					...props
				})
			];
		}
		//#endregion
		//#region src/client/sections/RoutingPolicyRows.ts
		function WarmupAdvancedBlock(props) {
			const { t, status, loadingAction, setCfg } = props;
			const [open, setOpen] = useState$1(false);
			const emptyModels = (status.warmupModels ?? []).length === 0;
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "8px"
			} }, !open && status.autoWarmup === true && emptyModels ? h$1("div", { style: {
				padding: "6px 9px",
				borderRadius: "6px",
				background: "var(--agy-warn-bg)",
				color: "var(--agy-warn-text)",
				border: "1px solid var(--agy-warn-border)",
				fontSize: "11.5px",
				fontWeight: 600
			} }, t("warmup.emptyModelsWarn")) : null, h$1("button", {
				type: "button",
				className: "agy-disclosure-btn",
				onClick: () => setOpen((v) => !v)
			}, `${t("config.warmupAdvanced")} ${open ? "▾" : "▸"}`), open ? h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "10px",
				paddingTop: "4px"
			} }, ...warmupConfigRows({
				t,
				status,
				loadingAction,
				setCfg
			})) : null);
		}
		function GlobalGeminiBaseUrlRow(props) {
			const { t, savedBaseUrl, busy, onSave } = props;
			const [draft, setDraft] = useState$1(savedBaseUrl);
			useEffect$1(() => {
				setDraft(savedBaseUrl);
			}, [savedBaseUrl]);
			return h$1(Row, {
				key: "gemini-default-base-url",
				left: rowCaption(t("geminiKey.defaultBaseUrl")),
				right: h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: "6px",
					flexWrap: "wrap",
					maxWidth: "100%"
				} }, h$1("input", {
					type: "url",
					style: {
						...S.input,
						width: "210px",
						maxWidth: "100%"
					},
					value: draft,
					placeholder: t("geminiKey.baseUrlPlaceholder"),
					"aria-label": t("geminiKey.defaultBaseUrl"),
					onChange: (e) => setDraft(e?.target?.value ?? "")
				}), h$1(Button, {
					size: "sm",
					className: "agy-btn",
					disabled: busy || draft.trim() === savedBaseUrl.trim(),
					onClick: () => void onSave({ baseUrl: draft.trim() })
				}, t("proxy.save")))
			});
		}
		function renderPolicyAndFallbackRows(p) {
			const { t, status, curMode, loadingAction, setCfg } = p;
			const policy = status.poolSelectionPolicy ?? "expiry_first";
			const policyBusy = loadingAction === "config:poolSelectionPolicy";
			const order = status.poolFallbackOrder ?? "credits_then_key";
			const orderBusy = loadingAction === "config:poolFallbackOrder";
			return [h$1(Row, {
				key: "poolSelectionPolicy",
				left: rowCaption(t("config.poolSelectionPolicy"), t("config.poolSelectionPolicyDesc")),
				right: segGroup([h$1(Button, {
					key: "expiry_first",
					variant: policy === "expiry_first" ? "segActive" : "seg",
					disabled: policyBusy,
					onClick: () => void setCfg("poolSelectionPolicy", "expiry_first")
				}, t("config.policyExpiryFirst")), h$1(Button, {
					key: "manual_order",
					variant: policy === "manual_order" ? "segActive" : "seg",
					disabled: policyBusy,
					onClick: () => void setCfg("poolSelectionPolicy", "manual_order")
				}, t("config.policyManualOrder"))])
			}), curMode === "pool_fallback" && policy === "expiry_first" ? h$1(Row, {
				key: "poolFallbackOrder",
				left: rowCaption(t("config.poolFallbackOrder"), t("config.poolFallbackOrderDesc")),
				right: segGroup([h$1(Button, {
					key: "credits_then_key",
					variant: order === "credits_then_key" ? "segActive" : "seg",
					disabled: orderBusy,
					onClick: () => void setCfg("poolFallbackOrder", "credits_then_key")
				}, t("config.fallbackCreditsFirst")), h$1(Button, {
					key: "key_then_credits",
					variant: order === "key_then_credits" ? "segActive" : "seg",
					disabled: orderBusy,
					onClick: () => void setCfg("poolFallbackOrder", "key_then_credits")
				}, t("config.fallbackKeyFirst"))])
			}) : null];
		}
		function renderRoutingScheduleRows(p) {
			const { t, status, curMode, loadingAction, setCfg, showToast, onOpenAddApiKey, onSaveGeminiKey } = p;
			const hasAnyKey = (status.geminiKeyPool?.keys ?? []).length > 0 || Boolean(status.geminiApiKey?.configured);
			const showGlobalBase = hasAnyKey || curMode !== "google_pool";
			return [
				h$1(Row, {
					key: "authMode",
					left: rowCaption(t("config.authMode"), t("config.authModeDesc")),
					right: h$1(Select, {
						ariaLabel: t("config.authMode"),
						value: curMode,
						disabled: loadingAction === "config:authMode",
						onChange: (e) => {
							const next = e?.target?.value ?? "";
							if (!next || next === curMode) return;
							if (next === "gemini_api_key" && !hasAnyKey) {
								showToast(t("authMode.needKeyFirst"), "warn");
								onOpenAddApiKey?.();
								return;
							}
							setCfg("authMode", next);
						},
						options: [
							{
								value: "google_pool",
								label: t("authMode.googlePool")
							},
							{
								value: "pool_fallback",
								label: t("authMode.poolFallback")
							},
							{
								value: "gemini_api_key",
								label: t("authMode.geminiKey")
							}
						]
					})
				}),
				curMode === "pool_fallback" && !hasAnyKey ? h$1("div", {
					key: "pool-fallback-no-key-hint",
					style: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: "8px",
						flexWrap: "wrap",
						padding: "6px 9px",
						borderRadius: "6px",
						background: "var(--agy-warn-bg)",
						color: "var(--agy-warn-text)",
						border: "1px solid var(--agy-warn-border)",
						fontSize: "11.5px",
						fontWeight: 600
					}
				}, h$1("span", null, t("authMode.poolFallbackNoKeyHint")), onOpenAddApiKey ? h$1(Button, {
					size: "sm",
					className: "agy-btn",
					style: {
						height: "22px",
						padding: "1px 8px",
						fontSize: "11px"
					},
					onClick: onOpenAddApiKey
				}, uiIcon("plus", 11), ` ${t("geminiKey.addBtn")}`) : null) : null,
				...curMode !== "gemini_api_key" ? [
					...renderPolicyAndFallbackRows(p),
					renderBoolConfigRow({
						t,
						title: t("config.useG1Credits"),
						desc: t("config.useG1CreditsDesc"),
						cfgKey: "useG1Credits",
						value: status.useG1Credits === true,
						loadingAction,
						setCfg
					}),
					renderBoolConfigRow({
						t,
						title: t("config.autoWarmup"),
						desc: t("config.autoWarmupDesc"),
						cfgKey: "autoWarmup",
						value: status.autoWarmup === true,
						loadingAction,
						setCfg
					}),
					h$1(WarmupAdvancedBlock, {
						key: "warmup-adv",
						t,
						status,
						loadingAction,
						setCfg
					})
				] : [],
				showGlobalBase ? h$1(GlobalGeminiBaseUrlRow, {
					key: "gemini-base-url",
					t,
					savedBaseUrl: status.geminiBaseUrl ?? "",
					busy: loadingAction === "config:geminiKey",
					onSave: onSaveGeminiKey
				}) : null
			];
		}
		//#endregion
		//#region src/client/sections/VisibilityRows.ts
		function visibilityRow(o) {
			return h$1(Row, {
				key: "vis-" + o.key,
				left: rowCaption(o.t(o.label), o.t(o.desc)),
				right: segGroup([h$1(Button, {
					variant: o.visible ? "segActive" : "seg",
					disabled: o.loadingAction === "config:" + o.key,
					onClick: () => void o.setCfg(o.key, true)
				}, o.t("config.on")), h$1(Button, {
					variant: !o.visible ? "segActive" : "seg",
					disabled: o.loadingAction === "config:" + o.key,
					onClick: () => void o.setCfg(o.key, false)
				}, o.t("config.off"))])
			});
		}
		/** Card under the reply, or the translation shown in the reply's place (display only). */
		function translateDisplayRow(o) {
			const busy = o.loadingAction === "config:translateDisplay";
			return h$1(Row, {
				key: "vis-translateDisplay",
				left: rowCaption(o.t("config.translateDisplay"), o.t("config.translateDisplayDesc")),
				right: segGroup([h$1(Button, {
					variant: o.mode === "card" ? "segActive" : "seg",
					disabled: busy,
					onClick: () => void o.setCfg("translateDisplay", "card")
				}, o.t("config.translateDisplayCard")), h$1(Button, {
					variant: o.mode === "replace" ? "segActive" : "seg",
					disabled: busy,
					onClick: () => void o.setCfg("translateDisplay", "replace")
				}, o.t("config.translateDisplayReplace"))])
			});
		}
		/** Translation action button + card/replace display mode rows. */
		function renderTranslateVisibilityRows(args) {
			const common = {
				t: args.t,
				loadingAction: args.loadingAction,
				setCfg: args.setCfg
			};
			return [visibilityRow({
				...common,
				label: "config.showTranslateAction",
				desc: "config.showTranslateActionDesc",
				key: "showTranslateAction",
				visible: args.status.showTranslateAction !== false
			}), translateDisplayRow({
				...common,
				mode: args.status.translateDisplay === "replace" ? "replace" : "card"
			})];
		}
		/** Conversation header badge visibility row. */
		function renderHeaderBadgeRow(args) {
			return visibilityRow({
				t: args.t,
				loadingAction: args.loadingAction,
				setCfg: args.setCfg,
				label: "config.showHeaderBadge",
				desc: "config.showHeaderBadgeDesc",
				key: "showHeaderBadge",
				visible: args.status.showHeaderBadge !== false
			});
		}
		/** Orchestration & native subagent switches (#258). */
		function renderOrchestrationVisibilityRows(args) {
			const common = {
				t: args.t,
				loadingAction: args.loadingAction,
				setCfg: args.setCfg
			};
			return [visibilityRow({
				...common,
				label: "config.showOrchestration",
				desc: "config.showOrchestrationDesc",
				key: "showOrchestration",
				visible: args.status.showOrchestration !== false
			}), visibilityRow({
				...common,
				label: "config.nativeSubagents",
				desc: "config.nativeSubagentsDesc",
				key: "nativeSubagents",
				visible: args.status.nativeSubagents !== false
			})];
		}
		//#endregion
		//#region src/client/sections/WarmupStatusBar.ts
		function formatClock(ms) {
			const d = new Date(ms);
			return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
		}
		function WarmupStatusBar(props) {
			const { t, warmupState, accounts } = props;
			if (!warmupState) return null;
			if (warmupState.running) {
				const currentIdx = warmupState.currentAccountId ? accounts.findIndex((a) => a.id === warmupState.currentAccountId) : -1;
				const current = currentIdx >= 0 ? accounts[currentIdx] : void 0;
				const accountLabel = current ? accountDisplayAlias$1(t, current, currentIdx) : warmupState.currentAccountId || "";
				const label = accountLabel ? t("warmup.progressCurrent", {
					completed: warmupState.completed,
					total: warmupState.total,
					account: accountLabel
				}) : t("warmup.progress", {
					completed: warmupState.completed,
					total: warmupState.total
				});
				return h$1("span", {
					key: "warmup-running-badge",
					title: label,
					style: {
						...S.badgeTag,
						fontSize: "11px",
						padding: "2px 7px",
						gap: "5px",
						color: "#f97316",
						border: "1px solid rgba(249, 115, 22, 0.35)",
						background: "rgba(249, 115, 22, 0.08)",
						maxWidth: "100%",
						overflow: "hidden",
						textOverflow: "ellipsis",
						whiteSpace: "nowrap"
					}
				}, Spinner(), label);
			}
			const last = warmupState.lastRun;
			if (!last) return null;
			const detail = last.accounts.map((a) => {
				const extra = a.lastError ? ` (${a.lastError.slice(0, 120)})` : a.probed === 0 && a.skipReason ? ` (${a.skipReason.slice(0, 120)})` : "";
				return `${a.alias}: ok=${a.succeeded}, skip=${a.skipped}, fail=${a.failed}${extra}`;
			}).join("\n");
			return h$1("span", {
				key: "warmup-last-run",
				title: detail || void 0,
				style: {
					fontSize: "11px",
					color: last.failed > 0 ? "var(--agy-warn-text)" : "var(--agy-text-tertiary)",
					fontWeight: 500,
					maxWidth: "100%",
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
					cursor: detail ? "help" : "default"
				}
			}, t("warmup.lastRun", {
				time: formatClock(last.finishedAt),
				ok: last.succeeded,
				skipped: last.skipped,
				failed: last.failed
			}));
		}
		//#endregion
		//#region src/client/sections/ConsoleTabs.ts
		function sectionCard(key, title, children, rightHead) {
			return h$1("div", {
				key,
				style: S.sectionCard
			}, h$1("div", { style: S.sectionCardHead }, h$1("span", { style: S.sectionCardTitle }, title), rightHead ?? null), ...children);
		}
		function visibleModelCount(catalogModels, hiddenModelSet, selectedModelSet) {
			if (catalogModels.length === 0) return 0;
			const unrestricted = selectedModelSet.size === 0;
			const selected = Array.from(selectedModelSet);
			return catalogModels.filter((m) => !hiddenModelSet.has(m.id) && (unrestricted || selected.some((w) => modelMatches(w, m.id)))).length;
		}
		function renderConsoleTabBar(params) {
			const { t, activeTab, onSelectTab, accountCount, visibleModels, totalModels } = params;
			const tabs = [
				{
					id: "accounts",
					label: t("tab.accounts"),
					badge: String(accountCount)
				},
				{
					id: "models",
					label: t("tab.models"),
					...totalModels > 0 ? { badge: `${visibleModels}/${totalModels}` } : {}
				},
				{
					id: "features",
					label: t("tab.features")
				},
				{
					id: "runtime",
					label: t("tab.runtime")
				}
			];
			return h$1("div", {
				className: "agy-console-tabs",
				role: "tablist",
				"aria-label": t("console.title"),
				style: S.tabBar
			}, ...tabs.map((tab, idx) => {
				const active = activeTab === tab.id;
				const onKeyDown = (e) => {
					let nextIdx = null;
					if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
					else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
					else if (e.key === "Home") nextIdx = 0;
					else if (e.key === "End") nextIdx = tabs.length - 1;
					if (nextIdx === null) return;
					e.preventDefault?.();
					const nextTab = tabs[nextIdx];
					onSelectTab(nextTab.id);
					(e.currentTarget?.parentElement)?.querySelector?.(`[data-tab="${nextTab.id}"]`)?.focus?.();
				};
				return h$1("button", {
					key: tab.id,
					id: `agy-tab-${tab.id}`,
					type: "button",
					role: "tab",
					"aria-selected": active,
					"aria-controls": `agy-tabpanel-${tab.id}`,
					tabIndex: active ? 0 : -1,
					"data-tab": tab.id,
					style: active ? S.tabBtnActive : S.tabBtn,
					onClick: () => onSelectTab(tab.id),
					onKeyDown
				}, h$1("span", null, tab.label), tab.badge !== void 0 ? h$1("span", { style: S.tabCount }, tab.badge) : null);
			}));
		}
		function SlashDocsDisclosure(props) {
			const { t } = props;
			const [open, setOpen] = useState$1(false);
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "6px"
			} }, h$1("button", {
				type: "button",
				className: "agy-disclosure-btn",
				onClick: () => setOpen((v) => !v)
			}, `${t("slash.docsToggle")} ${open ? "▾" : "▸"}`), open ? h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "8px"
			} }, h$1(Row, {
				key: "slash-direct",
				left: rowCaption(t("slash.directTitle"), t("slash.directDesc")),
				right: h$1("code", { style: {
					fontSize: "11px",
					color: "var(--agy-text-secondary)",
					wordBreak: "break-word"
				} }, t("slash.directList"))
			}), h$1(Row, {
				key: "slash-meta",
				left: rowCaption(t("slash.metaTitle"), t("slash.metaDesc")),
				right: h$1("code", { style: {
					fontSize: "11px",
					color: "var(--agy-text-secondary)",
					wordBreak: "break-word"
				} }, t("slash.metaList"))
			})) : null);
		}
		function renderAccountsToolbar(p) {
			const { t } = p;
			return h$1("div", { className: "agy-toolbar" }, h$1("div", {
				className: "agy-header-actions",
				style: {
					display: "flex",
					gap: "6px",
					alignItems: "center",
					flexWrap: "wrap",
					maxWidth: "100%"
				}
			}, !p.addingAccount && p.onAddAccount ? h$1(Button, {
				variant: "primary",
				size: "sm",
				className: "agy-btn",
				style: {
					gap: "5px",
					height: "28px",
					padding: "3px 10px",
					fontSize: "12px"
				},
				onClick: p.onAddAccount
			}, uiIcon("plus", 12, "#ffffff"), ` ${t("account.addCredential")}`) : null, p.onWarmupAll ? h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				style: {
					gap: "5px",
					height: "28px",
					padding: "3px 10px",
					fontSize: "12px"
				},
				disabled: p.isWarmupAllBusy === true,
				onClick: p.onWarmupAll
			}, ...p.isWarmupAllBusy ? [Spinner(), t("header.warmingUp")] : [uiIcon("flame", 12, "#f97316"), ` ${t("header.warmup")}`]) : null, p.onRefreshAll ? h$1(Button, {
				variant: "default",
				size: "sm",
				className: "agy-btn",
				style: {
					gap: "5px",
					height: "28px",
					padding: "3px 10px",
					fontSize: "12px"
				},
				disabled: p.isRefreshAllBusy === true,
				onClick: p.onRefreshAll
			}, ...p.isRefreshAllBusy ? [Spinner(), t("header.refreshing")] : [uiIcon("refresh", 12, "var(--agy-text-btn)"), ` ${t("header.refreshQuota")}`]) : null));
		}
		function renderAccountsTab(p) {
			const { t, status, pool, accounts, loadingAction, setCfg } = p;
			const curMode = status.authMode === "gemini_api_key" ? "gemini_api_key" : status.authMode === "pool_fallback" ? "pool_fallback" : "google_pool";
			const geminiKeys = status.geminiKeyPool?.keys ?? [];
			const activeGeminiKeyId = status.geminiKeyPool?.activeKeyId ?? status.geminiKeyPool?.resolvedActiveKeyId;
			const pinnedGeminiKeyId = status.geminiKeyPool?.activeKeyId;
			const geminiKeyManualPinAt = status.geminiKeyPool?.manualPinAt;
			const totalCredentials = accounts.length + geminiKeys.length;
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			} }, renderAccountsToolbar(p), p.addAccountSection, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				padding: "0 2px",
				gap: "8px",
				flexWrap: "wrap"
			} }, h$1("span", { style: {
				fontWeight: 700,
				fontSize: "12.5px",
				color: "var(--agy-text-primary)"
			} }, t("account.poolHeading", { count: totalCredentials })), h$1(WarmupStatusBar, {
				t,
				warmupState: status.warmupState ?? null,
				accounts
			})), h$1(AccountsPanel, {
				t,
				pool,
				accounts,
				accountModels: p.accountModels,
				loadingAction,
				quotaRefreshing: status.quotaRefreshing ?? [],
				warmupState: status.warmupState ?? null,
				proxyInputs: p.proxyInputs,
				setProxyInputs: p.setProxyInputs,
				editingProxyId: p.editingProxyId,
				setEditingProxyId: p.setEditingProxyId,
				aliasInputs: p.aliasInputs,
				setAliasInputs: p.setAliasInputs,
				editingAliasId: p.editingAliasId,
				setEditingAliasId: p.setEditingAliasId,
				expandedModels: p.expandedModels,
				toggleExpand: p.toggleExpand,
				optimisticActiveByFamily: p.optimisticActiveByFamily,
				geminiKeys,
				...activeGeminiKeyId !== void 0 ? { activeGeminiKeyId } : {},
				...pinnedGeminiKeyId !== void 0 ? { pinnedGeminiKeyId } : {},
				...geminiKeyManualPinAt !== void 0 ? { geminiKeyManualPinAt } : {},
				...status.poolSelectionPolicy !== void 0 ? { poolSelectionPolicy: status.poolSelectionPolicy } : {},
				...status.credentialOrder !== void 0 ? { credentialOrder: status.credentialOrder } : {},
				authMode: curMode,
				handlers: p.accountHandlers
			}), sectionCard("pool-schedule", t("section.poolSchedule"), renderRoutingScheduleRows({
				t,
				status,
				curMode,
				loadingAction,
				setCfg,
				showToast: p.showToast,
				...p.onAddApiKey ? { onOpenAddApiKey: p.onAddApiKey } : {},
				onSaveGeminiKey: (payload) => p.accountHandlers.saveGeminiKey ? p.accountHandlers.saveGeminiKey(payload) : Promise.resolve(false)
			})));
		}
		function renderDefaultEffortRow(p, visibleCatalog) {
			const { t, status, loadingAction, setCfg, effortLabels } = p;
			const value = status.defaultEffort ?? "";
			const levels = catalogEfforts(visibleCatalog);
			const configured = value.trim().toLowerCase();
			const shown = configured !== "" && !levels.includes(configured) ? [...levels, configured] : levels;
			return h$1(Row, {
				key: "default-effort",
				left: rowCaption(t("config.defaultEffort"), t("config.defaultEffortDesc")),
				right: segGroup([h$1(Button, {
					variant: value === "" ? "segActive" : "seg",
					disabled: loadingAction === "config:defaultEffort",
					onClick: () => void setCfg("defaultEffort", "")
				}, t("effort.auto")), ...shown.map((level) => h$1(Button, {
					key: level,
					variant: value === level ? "segActive" : "seg",
					disabled: loadingAction === "config:defaultEffort",
					onClick: () => void setCfg("defaultEffort", level)
				}, effortLabels.level(level)))])
			});
		}
		function renderModelsTab(p, visibleCatalog) {
			const { t, status, hiddenModelSet, selectedModelSet, loadingAction, setCfg } = p;
			const showOrch = isUiVisible(status, "showOrchestration");
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			} }, sectionCard("model-catalog", t("section.modelCatalog"), [renderPoolWideCatalogRow({
				t,
				status,
				loadingAction,
				setCfg
			}), h$1("div", {
				key: "div",
				style: {
					borderTop: "1px solid var(--agy-border-divider)",
					paddingTop: "8px"
				}
			}, h$1(ModelsPanel, {
				t,
				catalogModels: visibleCatalog,
				hiddenModelSet,
				selectedModelSet,
				loadingAction,
				setSelectedModels: p.setSelectedModels,
				setHiddenModels: p.setHiddenModels
			}))]), sectionCard("thinking-orch", t("section.thinkingOrchestrator"), [renderDefaultEffortRow(p, visibleCatalog), ...showOrch ? renderOrchestratorRows(t, status, visibleCatalog, loadingAction, setCfg, p.effortLabels) : []]));
		}
		function renderFeaturesTab(p, visibleCatalog) {
			const { t, status, loadingAction, setCfg, effortLabels } = p;
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			} }, sectionCard("translation", t("section.translation"), [
				h$1(Row, {
					key: "auto-tsl",
					style: { gap: "8px 10px" },
					left: rowCaption(t("config.autoTranslate"), t("config.autoTranslateDesc")),
					right: h$1("div", { style: S.cfgRowRight }, segGroup([h$1(Button, {
						variant: status.autoTranslate === true ? "segActive" : "seg",
						disabled: loadingAction === "config:autoTranslate",
						onClick: () => void setCfg("autoTranslate", true)
					}, t("config.on")), h$1(Button, {
						variant: status.autoTranslate !== true ? "segActive" : "seg",
						disabled: loadingAction === "config:autoTranslate",
						onClick: () => void setCfg("autoTranslate", false)
					}, t("config.off"))]), h$1(Select, {
						value: status.translateModel ?? "",
						ariaLabel: t("config.translateModel"),
						title: t("config.translateModelDesc"),
						disabled: loadingAction === "config:translateModel",
						onChange: (e) => void setCfg("translateModel", e?.target?.value ?? ""),
						options: translateModelOptions(status.translateModel ?? "", geminiCatalogModels(visibleCatalog), t("config.translateModelAuto"))
					}), h$1(Select, {
						value: status.translateEffort ?? "",
						ariaLabel: t("config.translateEffort"),
						title: t("config.translateEffortDesc"),
						style: {
							minWidth: "78px",
							maxWidth: "110px"
						},
						disabled: loadingAction === "config:translateEffort",
						onChange: (e) => void setCfg("translateEffort", e?.target?.value ?? ""),
						options: translateEffortOptions(status.translateEffort ?? "", effortLabels, status.translateModel ?? "", visibleCatalog)
					}))
				}),
				...renderTranslateVisibilityRows({
					t,
					status,
					loadingAction,
					setCfg
				}),
				renderBoolConfigRow({
					t,
					title: t("config.tslEnabled"),
					desc: t("config.tslEnabledDesc"),
					cfgKey: "tslEnabled",
					value: status.tslEnabled !== false,
					loadingAction,
					setCfg
				})
			]), sectionCard("image-gen", t("section.imageGen"), [renderImageRow(t, status, visibleCatalog, loadingAction, setCfg, p.copyImageCommand, effortLabels), renderImageToolRow({
				t,
				status,
				loadingAction,
				setCfg
			})]), sectionCard("btw", t("section.btw"), [renderBtwRow(t, status, visibleCatalog, loadingAction, setCfg, effortLabels), renderBoolConfigRow({
				t,
				title: t("config.btwEnabled"),
				desc: t("config.btwEnabledDesc"),
				cfgKey: "btwEnabled",
				value: status.btwEnabled !== false,
				loadingAction,
				setCfg
			})]), sectionCard("slash-commands", t("section.slashCommands"), [renderBoolConfigRow({
				t,
				title: t("config.slashCommandsEnabled"),
				desc: t("config.slashCommandsEnabledDesc"),
				cfgKey: "slashCommandsEnabled",
				value: status.slashCommandsEnabled !== false,
				loadingAction,
				setCfg
			}), h$1(SlashDocsDisclosure, { t })]), sectionCard("ui-display", t("section.uiDisplay"), [renderHeaderBadgeRow({
				t,
				status,
				loadingAction,
				setCfg
			}), ...renderOrchestrationVisibilityRows({
				t,
				status,
				loadingAction,
				setCfg
			})]));
		}
		function renderRuntimeTab(p) {
			const { t, status, loadingAction, setCfg, showToast } = p;
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "10px"
			} }, sectionCard("execution", t("section.execution"), [h$1(RuntimeControlsSection, {
				t,
				status,
				loadingAction,
				setCfg,
				exclude: {
					imageTool: true,
					syncCustomizations: true
				}
			})]), sectionCard("ecosystem", t("section.ecosystem"), [
				renderSyncCustomizationsRow({
					t,
					status,
					loadingAction,
					setCfg
				}),
				h$1(EcosystemPanel, {
					t,
					currentAgent: status.agent ?? "",
					loadingAction,
					setCfg,
					showToast,
					defaultExpanded: false
				}),
				h$1(ConversationsStorageRow, {
					t,
					showToast
				})
			]));
		}
		function renderConsoleTabContent(p) {
			const visibleCatalog = isUiVisible(p.status, "showOrchestration") ? p.catalogModels : p.catalogModels.filter((m) => !isOrchestratorModel(m.id));
			const visible = visibleModelCount(visibleCatalog, p.hiddenModelSet, p.selectedModelSet);
			const bar = renderConsoleTabBar({
				t: p.t,
				activeTab: p.activeTab,
				onSelectTab: p.onSelectTab,
				accountCount: p.accounts.length + (p.status.geminiKeyPool?.keys?.length ?? 0),
				visibleModels: visible,
				totalModels: visibleCatalog.length
			});
			const body = p.activeTab === "models" ? renderModelsTab(p, visibleCatalog) : p.activeTab === "features" ? renderFeaturesTab(p, visibleCatalog) : p.activeTab === "runtime" ? renderRuntimeTab(p) : renderAccountsTab(p);
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column"
			} }, h$1("div", { className: "agy-console-tabs-wrap" }, bar), h$1("div", {
				role: "tabpanel",
				id: `agy-tabpanel-${p.activeTab}`,
				"aria-labelledby": `agy-tab-${p.activeTab}`,
				tabIndex: 0
			}, body));
		}
		//#endregion
		//#region src/client/sections/SettingsSection.ts
		let rememberedConsoleTab = "accounts";
		/** Bound any action busy flag so a stalled fetch never leaves a spinner stuck. */
		function useBusyAction() {
			const [loadingAction, setLoadingAction] = useState$1(null);
			const timerRef = useRef(null);
			const set = (value) => {
				setLoadingAction(value);
				if (timerRef.current !== null) clearTimeout(timerRef.current);
				timerRef.current = value === null ? null : setTimeout(() => {
					timerRef.current = null;
					setLoadingAction(null);
				}, BUSY_TIMEOUT_MS);
			};
			useEffect$1(() => () => {
				if (timerRef.current !== null) clearTimeout(timerRef.current);
			}, []);
			return [loadingAction, set];
		}
		/** Slightly longer than a bounded write, so a normal failure still shows its own toast. */
		const BUSY_TIMEOUT_MS = 25e3;
		function useConsoleToast() {
			const [toast, setToast] = useState$1(null);
			const timerRef = useRef(null);
			useEffect$1(() => () => {
				if (timerRef.current !== null) clearTimeout(timerRef.current);
			}, []);
			const showToast = (text, type = "info") => {
				setToast({
					text,
					type,
					id: Date.now()
				});
				if (timerRef.current !== null) clearTimeout(timerRef.current);
				timerRef.current = setTimeout(() => {
					timerRef.current = null;
					setToast((prev) => prev !== null && prev.text === text ? null : prev);
				}, 6e3);
			};
			return {
				toast,
				clearToast: () => setToast(null),
				showToast
			};
		}
		function createSettingsSection(locale) {
			return function AgySettingsSection(_props) {
				const t = useAgyTranslation(locale);
				const { status, refresh } = useAgyStatus();
				const { toast, clearToast, showToast } = useConsoleToast();
				const [loadingAction, setLoadingAction] = useBusyAction();
				const [proxyInputs, setProxyInputs] = useState$1({});
				const [editingProxyId, setEditingProxyId] = useState$1(null);
				const [aliasInputs, setAliasInputs] = useState$1({});
				const [editingAliasId, setEditingAliasId] = useState$1(null);
				const [expandedModels, setExpandedModels] = useState$1({});
				const [optimisticActiveByFamily, setOptimisticActiveByFamily] = useState$1({});
				const [activeTab, setActiveTabState] = useState$1(() => rememberedConsoleTab);
				const [addTab, setAddTab] = useState$1("browser");
				const selectTab = (tab) => {
					rememberedConsoleTab = tab;
					setActiveTabState(tab);
				};
				const isOverlay = _props?.isModal !== false;
				useEffect$1(() => isOverlay ? acquireOverlaySuspend() : void 0, [isOverlay]);
				const [, setTimeTick] = useState$1(0);
				useEffect$1(() => {
					const timer = setInterval(() => {
						if (!isScrollActive()) setTimeTick((n) => n + 1);
					}, 3e4);
					timer?.unref?.();
					return () => clearInterval(timer);
				}, []);
				const hiddenModelSet = useMemo(() => new Set(status?.hiddenModels ?? []), [status?.hiddenModels]);
				const selectedModelSet = useMemo(() => new Set(status?.selectedModels ?? []), [status?.selectedModels]);
				const auth = useAuthFlow({
					status,
					refresh,
					showToast,
					setLoadingAction,
					t
				});
				const config = useConfig({
					status,
					refresh,
					showToast,
					setLoadingAction,
					t
				});
				const accountActions = useAccounts({
					status,
					refresh,
					showToast,
					setLoadingAction,
					t,
					proxyInputs,
					setEditingProxyId,
					aliasInputs,
					setEditingAliasId,
					setOptimisticActiveByFamily
				});
				const copyImageCommand = () => {
					const clip = win$1.navigator?.clipboard;
					if (clip?.writeText === void 0) {
						showToast(t("config.imageCopyFailed"), "warn");
						return;
					}
					clip.writeText(IMAGE_CLI_SAMPLE).then(() => showToast(t("config.imageCopied"), "success")).catch(() => showToast(t("config.imageCopyFailed"), "warn"));
				};
				const toggleExpand = (accId) => setExpandedModels((prev) => ({
					...prev,
					[accId]: !prev[accId]
				}));
				if (!status) return h$1("div", {
					className: "agy-console",
					style: S.container
				}, h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: "8px",
					padding: "16px",
					color: "var(--agy-text-muted)",
					fontSize: "12.5px"
				} }, h$1(Spinner, { size: 14 }), h$1("span", null, t("status.loading"))));
				const pool = status.pool ?? void 0;
				const accounts = pool?.accounts ?? [];
				const catalogModels = status.catalogModels ?? [];
				const health = resolveConsoleHealth(status);
				const isWarmupAllBusy = loadingAction === "warmup:all" || status.warmupState?.running === true && status.warmupState.scope === "all";
				const isRefreshAllBusy = loadingAction === "refresh:all" || status.quotaRefreshAll === true;
				return h$1("div", {
					className: "agy-console",
					style: S.container
				}, _props?.isModal === true ? null : renderHeader(t, health), h$1(Toast, {
					toast,
					onClose: clearToast,
					t
				}), renderConsoleTabContent({
					t,
					activeTab,
					onSelectTab: selectTab,
					status,
					pool,
					accounts,
					accountModels: status.accountModels,
					catalogModels,
					hiddenModelSet,
					selectedModelSet,
					loadingAction,
					effortLabels: effortLabels(t),
					addAccountSection: renderAddAccountSection(t, auth, pool, loadingAction, addTab, setAddTab, accountActions.saveGeminiKey),
					proxyInputs,
					setProxyInputs,
					editingProxyId,
					setEditingProxyId,
					aliasInputs,
					setAliasInputs,
					editingAliasId,
					setEditingAliasId,
					expandedModels,
					toggleExpand,
					optimisticActiveByFamily,
					accountHandlers: {
						...accountActions,
						beginReauth: auth.handleBeginReauth
					},
					setCfg: config.setCfg,
					setMode: config.setMode,
					setSelectedModels: config.setSelectedModels,
					setHiddenModels: (ids) => config.setCfg("hiddenModels", [...ids]),
					copyImageCommand,
					showToast,
					addingAccount: auth.addingAccount,
					isWarmupAllBusy,
					isRefreshAllBusy,
					onAddAccount: () => {
						selectTab("accounts");
						setAddTab("browser");
						auth.setImportMode(false);
						auth.setAddingAccount(true);
					},
					onAddApiKey: () => {
						selectTab("accounts");
						setAddTab("api_key");
						auth.setAddingAccount(true);
					},
					onWarmupAll: () => void accountActions.warmupAccount(),
					onRefreshAll: () => void accountActions.refreshQuota()
				}));
			};
		}
		function renderHeader(t, health) {
			const badgeLabel = health.isReady ? t("status.ready") : health.state === "warn" ? t("status.cooldown") : t("status.needsAuth");
			return h$1("div", { style: S.headerCard }, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "8px"
			} }, agyIcon(18), h$1("span", { style: {
				fontWeight: 700,
				fontSize: "14px",
				color: "var(--agy-text-primary)"
			} }, "Antigravity"), h$1("span", { style: health.isReady ? S.badgeReady : S.badgeUnready }, h$1("span", { style: {
				display: "inline-block",
				width: "6px",
				height: "6px",
				borderRadius: "50%",
				background: health.color
			} }), badgeLabel)));
		}
		function renderTokenImportForm(t, auth, pool, loadingAction) {
			const busy = loadingAction === "pool:importToken";
			return h$1("div", null, h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "8px",
				marginBottom: "12px"
			} }, h$1("textarea", {
				style: {
					...S.input,
					minHeight: "68px",
					resize: "vertical",
					fontFamily: "monospace",
					fontSize: "11px"
				},
				value: auth.tokenInput,
				placeholder: t("auth.tokenPlaceholder"),
				"aria-label": t("auth.tokenPlaceholder"),
				onChange: (e) => auth.setTokenInput(e.target.value)
			}), h$1("input", {
				style: S.input,
				value: auth.aliasInput,
				placeholder: t("account.aliasPlaceholder"),
				"aria-label": t("aria.aliasInput"),
				onChange: (e) => auth.setAliasInput(e.target.value)
			}), h$1("input", {
				style: S.input,
				value: auth.addProxyInput,
				placeholder: pool?.systemProxy ? `${t("account.proxyPlaceholder")} (${pool.systemProxy})` : t("account.proxyPlaceholder"),
				"aria-label": t("aria.proxyInput"),
				onChange: (e) => auth.setAddProxyInput(e.target.value)
			})), h$1("div", { style: {
				display: "flex",
				gap: "8px"
			} }, h$1(Button, {
				variant: "primary",
				className: "agy-btn",
				style: { gap: "4px" },
				disabled: busy || !auth.tokenInput.trim(),
				onClick: () => void auth.handleImportToken()
			}, ...busy ? [Spinner(), t("auth.importingToken")] : [uiIcon("arrowDown", 12, "#ffffff"), ` ${t("auth.importToken")}`]), h$1(Button, {
				variant: "default",
				className: "agy-btn",
				onClick: () => void auth.handleCancelAddAccount()
			}, t("cancel"))));
		}
		function renderBrowserOAuthForm(t, auth, pool, loadingAction) {
			const { flowPhase, poolAuth } = auth;
			const busy = loadingAction === "pool:beginAdd";
			return h$1("div", null, h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "8px",
				marginBottom: "12px"
			} }, h$1("input", {
				style: S.input,
				value: auth.aliasInput,
				placeholder: t("account.aliasPlaceholder"),
				"aria-label": t("aria.aliasInput"),
				onChange: (e) => auth.setAliasInput(e.target.value)
			}), h$1("input", {
				style: S.input,
				value: auth.addProxyInput,
				placeholder: pool?.systemProxy ? `${t("account.proxyPlaceholder")} (${pool.systemProxy})` : t("account.proxyPlaceholder"),
				"aria-label": t("aria.proxyInput"),
				onChange: (e) => auth.setAddProxyInput(e.target.value)
			})), h$1("div", { style: {
				display: "flex",
				gap: "8px"
			} }, h$1(Button, {
				variant: "primary",
				className: "agy-btn",
				style: { gap: "4px" },
				disabled: busy,
				onClick: () => void auth.handleBeginAddAccount()
			}, ...busy ? [Spinner(), t("auth.openingBrowser")] : [uiIcon("externalLink", 12, "#ffffff"), ` ${t("auth.openBrowser")}`]), h$1(Button, {
				variant: "default",
				className: "agy-btn",
				onClick: () => void auth.handleCancelAddAccount()
			}, t("cancel"))), flowPhase === "failed" ? h$1("div", { style: {
				...S.muted,
				color: "var(--agy-danger-text)",
				marginTop: "8px",
				display: "flex",
				alignItems: "center",
				gap: "5px",
				fontWeight: 600
			} }, uiIcon("alert", 12, "var(--agy-danger-text)"), auth.safeMessage(poolAuth?.code)) : null);
		}
		function renderWaitingCodeForm(t, auth, loadingAction) {
			const { flowPhase, poolAuth } = auth;
			const busy = loadingAction === "pool:completeAdd";
			return h$1("div", null, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				color: "var(--agy-text-secondary)",
				marginBottom: "8px",
				lineHeight: 1.5,
				fontSize: "12px"
			} }, Spinner(), flowPhase === "exchanging" ? t("auth.exchanging") : t("auth.waiting")), poolAuth?.url ? h$1("div", { style: { marginBottom: "8px" } }, h$1("a", {
				href: poolAuth.url,
				target: "_blank",
				style: {
					color: "var(--dsw-alias-state-business-primary, #2563eb)",
					textDecoration: "underline",
					fontSize: "12px",
					fontWeight: 600,
					display: "inline-flex",
					alignItems: "center",
					gap: "4px"
				}
			}, uiIcon("externalLink", 12, "currentColor"), t("auth.openManual"))) : null, h$1("div", { style: {
				color: "var(--agy-text-tertiary)",
				marginBottom: "6px",
				fontSize: "11px",
				fontWeight: 500
			} }, t("auth.pasteHint")), h$1("div", { style: {
				display: "flex",
				gap: "8px",
				flexWrap: "wrap"
			} }, h$1("input", {
				style: S.input,
				value: auth.authCodeInput,
				placeholder: t("auth.codePlaceholder"),
				"aria-label": t("aria.authCodeInput"),
				onChange: (e) => auth.setAuthCodeInput(e.target.value)
			}), h$1(Button, {
				variant: "primary",
				className: "agy-btn",
				style: { gap: "4px" },
				disabled: busy || !auth.authCodeInput.trim(),
				onClick: () => void auth.handleCompleteAddAccount()
			}, ...busy ? [Spinner(), t("auth.activating")] : [uiIcon("check", 12, "#ffffff"), ` ${t("auth.activate")}`]), h$1(Button, {
				variant: "default",
				className: "agy-btn",
				onClick: () => void auth.handleCancelAddAccount()
			}, t("cancel"))));
		}
		function renderAddAccountSection(t, auth, pool, loadingAction, addTab, setAddTab, saveGeminiKey) {
			const { addingAccount, flowActive } = auth;
			if (!addingAccount) return null;
			const activeAddTab = flowActive ? "browser" : addTab;
			return h$1("div", {
				style: S.authModal,
				role: "group",
				"aria-label": t("account.addCredential")
			}, h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				marginBottom: "12px",
				flexWrap: "wrap",
				gap: "8px"
			} }, h$1("div", { style: {
				fontWeight: 700,
				fontSize: "13.5px",
				display: "flex",
				alignItems: "center",
				gap: "6px",
				color: "var(--agy-text-primary)"
			} }, uiIcon("plus", 13, "var(--agy-bg-btn-primary)"), activeAddTab === "api_key" ? t("geminiKey.addBtn") : t("account.add")), !flowActive ? h$1("div", { style: {
				display: "flex",
				gap: "4px",
				flexWrap: "wrap"
			} }, h$1(Button, {
				variant: activeAddTab === "browser" ? "primary" : "default",
				size: "sm",
				className: "agy-btn",
				style: {
					height: "22px",
					fontSize: "11px",
					padding: "1px 8px"
				},
				onClick: () => {
					setAddTab("browser");
					auth.setImportMode(false);
				}
			}, t("auth.browserTab")), h$1(Button, {
				variant: activeAddTab === "token" ? "primary" : "default",
				size: "sm",
				className: "agy-btn",
				style: {
					height: "22px",
					fontSize: "11px",
					padding: "1px 8px"
				},
				onClick: () => {
					setAddTab("token");
					auth.setImportMode(true);
				}
			}, t("auth.tokenTab")), h$1(Button, {
				variant: activeAddTab === "api_key" ? "primary" : "default",
				size: "sm",
				className: "agy-btn",
				style: {
					height: "22px",
					fontSize: "11px",
					padding: "1px 8px"
				},
				onClick: () => {
					setAddTab("api_key");
				}
			}, t("auth.apiKeyTab"))) : null), !flowActive ? activeAddTab === "api_key" ? h$1(AddGeminiKeyForm, {
				t,
				busy: loadingAction === "config:geminiKey",
				onSave: saveGeminiKey,
				onCancel: () => {
					setAddTab("browser");
					auth.setAddingAccount(false);
				}
			}) : activeAddTab === "token" || auth.importMode ? renderTokenImportForm(t, auth, pool, loadingAction) : renderBrowserOAuthForm(t, auth, pool, loadingAction) : renderWaitingCodeForm(t, auth, loadingAction));
		}
		/**
		* Effort labels for the dropdowns. Localised when the locale defines the id,
		* otherwise agy's own English name (Low/Medium/High/Extra/Max) — the same
		* names the host's model menu shows, so both surfaces read identically.
		*/
		function effortLabels(t) {
			return {
				auto: t("config.translateEffortAuto"),
				level: (id) => {
					const key = "effort." + id;
					const localised = t(key);
					return localised === key ? effortLabel(id) : localised;
				}
			};
		}
		//#endregion
		//#region src/client/session-view.ts
		/** Fast enough that switching model/account re-labels the badge immediately. */
		const SESSION_VIEW_POLL_MS = 1500;
		function isSessionViewEqual(a, b) {
			if (a === b) return true;
			if (a === null || b === null) return false;
			return a.model === b.model && a.family === b.family && a.accountId === b.accountId && a.alias === b.alias && a.email === b.email && a.defaultAlias === b.defaultAlias && a.systemHome === b.systemHome && a.source === b.source && a.percent === b.percent && a.window === b.window && a.stale === b.stale && a.cooling === b.cooling && a.eligible === b.eligible;
		}
		function useSessionView(sessionId) {
			const [view, setView] = useState$1(null);
			useEffect$1(() => {
				if (sessionId === "") return;
				let cancelled = false;
				let inFlight = false;
				let pendingView = null;
				let cancelScrollWait = null;
				const commitView = (next) => {
					setView((prev) => isSessionViewEqual(prev, next) ? prev : next);
				};
				const clearScrollWait = () => {
					if (cancelScrollWait) {
						const fn = cancelScrollWait;
						cancelScrollWait = null;
						fn();
					}
				};
				const tick = async () => {
					if (inFlight || cancelled) return;
					if (win$1.document?.hidden === true) return;
					inFlight = true;
					try {
						const next = await getJson(`/plugins/agy-link/session-view?session=${encodeURIComponent(sessionId)}`);
						if (cancelled || next === null || typeof next !== "object") return;
						if (isScrollActive()) {
							pendingView = next;
							if (!cancelScrollWait) cancelScrollWait = onScrollIdle(() => {
								clearScrollWait();
								if (cancelled || pendingView === null) return;
								const deferred = pendingView;
								pendingView = null;
								commitView(deferred);
							});
							return;
						}
						pendingView = null;
						clearScrollWait();
						commitView(next);
					} finally {
						inFlight = false;
					}
				};
				tick();
				const timer = setInterval(() => {
					tick();
				}, SESSION_VIEW_POLL_MS);
				return () => {
					cancelled = true;
					clearInterval(timer);
					pendingView = null;
					clearScrollWait();
				};
			}, [sessionId]);
			return view;
		}
		//#endregion
		//#region src/client/sections/SubagentPanel.ts
		/** Background tasks share the status snapshot transport (`task:*` / `Background Task`) but must not appear as native subagents (#258). */
		function isRealSubagentItem(item) {
			return item.typeName !== "Background Task" && !item.conversationId.startsWith("task:");
		}
		/** Compact elapsed label: `2天 3小时`, `1小时 05分钟`, `4分钟 12秒`, `9秒`. */
		function formatElapsed(ms, w) {
			const total = Math.max(0, Math.floor(ms / 1e3));
			const d = Math.floor(total / 86400);
			const hh = Math.floor(total % 86400 / 3600);
			const mm = Math.floor(total % 3600 / 60);
			const ss = total % 60;
			if (d > 0) return `${d}${w.day} ${hh}${w.hour}`;
			if (hh > 0) return `${hh}${w.hour} ${String(mm).padStart(2, "0")}${w.minute}`;
			if (mm > 0) return `${mm}${w.minute} ${ss}${w.second}`;
			return `${ss}${w.second}`;
		}
		function durationWords(t) {
			return {
				day: t("duration.day"),
				hour: t("duration.hour"),
				minute: t("duration.minute"),
				second: t("duration.second")
			};
		}
		function row(t, it, now) {
			const words = durationWords(t);
			const elapsed = formatElapsed((it.running ? now : it.lastAt) - it.startedAt, words);
			const tone = it.running ? "#10b981" : "var(--agy-text-secondary)";
			return h$1("div", {
				key: `sub-${it.conversationId}`,
				style: {
					display: "flex",
					alignItems: "flex-start",
					gap: "7px",
					padding: "5px 8px",
					borderRadius: "6px",
					background: "var(--agy-bg-subbox)"
				}
			}, h$1("span", { style: {
				width: "7px",
				height: "7px",
				borderRadius: "50%",
				background: tone,
				flexShrink: 0,
				marginTop: "5px"
			} }), h$1("div", { style: {
				flex: 1,
				minWidth: 0
			} }, h$1("div", { style: {
				display: "flex",
				alignItems: "baseline",
				gap: "5px",
				fontSize: "11.5px",
				fontWeight: 700,
				color: "var(--agy-text-primary)",
				whiteSpace: "nowrap",
				overflow: "hidden",
				textOverflow: "ellipsis"
			} }, h$1("span", { style: {
				overflow: "hidden",
				textOverflow: "ellipsis"
			} }, it.role), h$1("span", { style: {
				fontWeight: 500,
				fontSize: "10px",
				color: "var(--agy-text-secondary)"
			} }, `· ${it.typeName}`)), h$1("div", {
				title: it.lastAction,
				style: {
					fontSize: "10.5px",
					color: "var(--agy-text-secondary)",
					marginTop: "1px",
					whiteSpace: "nowrap",
					overflow: "hidden",
					textOverflow: "ellipsis"
				}
			}, it.lastAction)), h$1("span", { style: {
				fontSize: "10px",
				color: "var(--agy-text-secondary)",
				flexShrink: 0,
				marginTop: "2px"
			} }, elapsed));
		}
		/**
		* The dropdown body. Pure (takes `now`), so it is unit-testable as markup.
		*
		* Mirrors DSH's own background-task list: ONLY live work is shown. agy keeps
		* finished subagent descriptors around (and never flips them off ALIVE), so a
		* history section here produced a permanent "已结束 45" panel on idle sessions.
		*/
		function renderSubagentList(t, items, now) {
			const running = items.filter((it) => it.running);
			return h$1("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "3px",
				padding: "8px",
				minWidth: "min(260px, calc(100vw - 16px))",
				maxWidth: "min(320px, calc(100vw - 16px))"
			} }, running.length > 0 ? h$1("div", { style: {
				fontSize: "10px",
				fontWeight: 700,
				color: "var(--agy-text-secondary)",
				margin: "0 2px 2px"
			} }, `${t("subagent.running")} ${running.length}`) : null, ...running.map((it) => row(t, it, now)), running.length === 0 ? h$1("div", { style: {
				fontSize: "11px",
				color: "var(--agy-text-secondary)"
			} }, t("subagent.empty")) : null);
		}
		/**
		* Header control: a compact count pill that opens the live subagent panel.
		* Renders nothing when the session has no tracked subagents.
		*/
		function SubagentControl(props) {
			const { t, items } = props;
			const { status } = useAgyStatus();
			const [open, setOpen] = useState$1(false);
			const [, setTick] = useState$1(0);
			const triggerRef = useRef(null);
			const panelRef = useRef(null);
			useEffect$1(() => {
				if (!open) return () => void 0;
				const timer = setInterval(() => setTick((n) => n + 1), 1e3);
				const onKey = (e) => {
					if (e?.key === "Escape") setOpen(false);
				};
				const onDown = (e) => {
					const target = e?.target;
					const panelNode = panelRef.current;
					const triggerNode = triggerRef.current;
					const insidePanel = panelNode !== null && panelNode.contains?.(target) === true;
					const insideTrigger = triggerNode !== null && triggerNode.contains?.(target) === true;
					if (!insidePanel && !insideTrigger) setOpen(false);
				};
				const doc = win$1.document;
				doc?.addEventListener?.("keydown", onKey);
				doc?.addEventListener?.("mousedown", onDown);
				return () => {
					clearInterval(timer);
					doc?.removeEventListener?.("keydown", onKey);
					doc?.removeEventListener?.("mousedown", onDown);
				};
			}, [open]);
			if (!isUiVisible(status, "nativeSubagents")) return null;
			if (canOpenOrchestrationTab(status)) return null;
			const runningItems = items.filter((i) => i.running && isRealSubagentItem(i));
			if (runningItems.length === 0) return null;
			const runningCount = runningItems.length;
			const tint = "#8b5cf6";
			const trigger = h$1(Button, {
				variant: "pill",
				title: t("subagent.triggerTitle"),
				className: "agy-btn agy-subagent-chain",
				style: {
					padding: "2px 8px",
					fontSize: "11px",
					gap: "4px"
				},
				...open ? {} : {},
				onClick: () => {
					if (openOrchestrationTab()) return;
					setOpen((v) => !v);
				}
			}, h$1("span", { style: {
				color: tint,
				fontSize: "11px"
			} }, "●"), h$1("span", { style: {
				color: tint,
				fontWeight: 700,
				fontSize: "10.5px"
			} }, String(runningCount)));
			let panel = null;
			if (open) {
				const rect = triggerRef.current?.getBoundingClientRect?.();
				const top = rect === void 0 ? 64 : Math.round(rect.bottom + 6);
				const viewportWidth = win$1.innerWidth ?? 1024;
				const right = rect === void 0 ? 16 : Math.max(8, Math.round(viewportWidth - rect.right));
				panel = portalToBody(h$1("div", {
					ref: (el) => {
						panelRef.current = el;
					},
					role: "dialog",
					style: {
						position: "fixed",
						top: `${top}px`,
						right: `${right}px`,
						zIndex: 2147483e3,
						background: "var(--agy-bg-header)",
						border: "1px solid var(--agy-border-card)",
						borderRadius: "8px",
						boxShadow: "var(--agy-shadow-card)",
						maxHeight: "60vh",
						overflow: "auto"
					}
				}, h$1("div", { style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: "8px",
					padding: "7px 8px 0"
				} }, h$1("strong", { style: {
					fontSize: "11.5px",
					color: "var(--agy-text-primary)"
				} }, `${t("subagent.title")} · ${runningCount}`), h$1("button", {
					type: "button",
					style: {
						background: "transparent",
						border: "none",
						color: "var(--agy-text-secondary)",
						cursor: "pointer",
						fontSize: "11px"
					},
					onClick: () => setOpen(false)
				}, t("console.close"))), renderSubagentList(t, runningItems, Date.now())));
			}
			return h$1("span", {
				ref: (el) => {
					triggerRef.current = el;
				},
				style: {
					display: "inline-flex",
					alignItems: "center"
				}
			}, trigger, panel);
		}
		//#endregion
		//#region src/client/sections/OrchestrationButton.ts
		const PLANNER = "#8b5cf6";
		const EXECUTOR = "#10b981";
		const LABEL = {
			planner: "规划",
			executor: "执行",
			unknown: "模型"
		};
		/**
		* The chip: seat and workload once a turn has run, and a plain "编排" entry
		* before that. It deliberately stays visible on any host with a right Sidebar —
		* the page has its own empty state, and a control that only appears after the
		* fact is a control nobody finds.
		*/
		function OrchestrationButton(props) {
			const { status } = useAgyStatus();
			const sessionId = typeof props.sessionId === "string" ? props.sessionId : "";
			const visible = isUiVisible(status, "showOrchestration") && canOpenOrchestrationTab(status);
			const { snapshot, unavailable } = useOrchestration(sessionId, visible);
			if (!visible) return null;
			const liveRunning = Math.max(0, Math.floor(props.liveRunning ?? 0));
			const style = {
				padding: "2px 8px",
				fontSize: "11px",
				gap: "4px"
			};
			const open = () => {
				openOrchestrationTab();
			};
			const count = (n) => h$1("span", { style: {
				color: EXECUTOR,
				fontSize: "10.5px",
				fontWeight: 700
			} }, String(n));
			const orchLabel = (() => {
				const v = props.t("orch.btn");
				return v === "orch.btn" ? "编排" : v;
			})();
			if (snapshot === null) return h$1(Button, {
				variant: "pill",
				title: unavailable ? "打开编排页（宿主暂未提供编排数据，可能需要重启 DSH）" : liveRunning > 0 ? `打开编排页 · ${liveRunning} 个子代理/后台任务运行中` : "打开编排页（本轮还没有数据）",
				className: "agy-btn agy-orchestration-btn",
				style,
				onClick: open
			}, h$1("span", { style: {
				color: liveRunning > 0 ? EXECUTOR : "var(--agy-text-secondary)",
				fontSize: "11px"
			} }, liveRunning > 0 ? "◐" : "◈"), h$1("span", { style: {
				color: "var(--agy-text-secondary)",
				fontSize: "10.5px"
			} }, orchLabel), liveRunning > 0 ? count(liveRunning) : null);
			const seats = snapshot.seats;
			const live = snapshot.live;
			const active = live ? seats.find((s) => s.role === "executor") ?? seats.find((s) => s.role === "planner") ?? seats[0] : seats[0];
			const color = active === void 0 ? "var(--agy-text-secondary)" : active.role === "planner" ? PLANNER : active.role === "executor" ? EXECUTOR : "var(--agy-text-secondary)";
			const title = active === void 0 ? "打开编排页" : `${LABEL[active.role] ?? "模型"}: ${active.model} · ${active.calls} 次调用 · 本轮 ${active.inputTokens}→${active.outputTokens} tokens`;
			const running = Math.max(snapshot.subagents.filter((s) => s.running).length, liveRunning);
			return h$1(Button, {
				variant: "pill",
				title,
				className: "agy-btn agy-orchestration-btn",
				style,
				onClick: open
			}, h$1("span", {
				style: {
					color,
					fontSize: "11px"
				},
				title: live ? "本轮进行中" : "上一轮已结束"
			}, live ? "◐" : "◈"), h$1("span", { style: {
				color: "var(--agy-text-secondary)",
				fontSize: "10.5px"
			} }, active === void 0 ? orchLabel : LABEL[active.role] ?? orchLabel), active !== void 0 && active.short !== "" ? h$1("span", { style: {
				color,
				fontWeight: 700,
				fontSize: "10.5px"
			} }, active.short) : null, running > 0 ? count(running) : null);
		}
		//#endregion
		//#region src/client/sections/SessionStatus.ts
		/** Brand names used by the console's per-family rows, so both agree verbatim. */
		const FAMILY_LABEL = {
			google: "Gemini",
			argon: "Argon",
			anthropic: "Claude",
			openai: "GPT-OSS"
		};
		/**
		* Decide what the badge may claim.
		*
		* With a session view, the answer is exactly that view (family-correct). A
		* conversation whose view has not answered yet claims NOTHING — no alias, no
		* percentage — instead of falling back to another family's pointer. Only a
		* caller with no session context at all (settings preview, older host) falls
		* back to the `google` readout, which is what this badge showed historically.
		*/
		function resolveBadgeReadout(input) {
			const { pool, accounts, view, sessionScoped, now } = input;
			if (view !== null) return {
				account: view.accountId === null ? void 0 : accounts.find((a) => a.id === view.accountId),
				accountId: view.accountId,
				percent: view.percent,
				window: view.window,
				family: view.family,
				model: view.model,
				source: view.source,
				eligible: view.eligible,
				cooling: view.cooling,
				stale: view.stale,
				...view.routeTier !== void 0 ? { routeTier: view.routeTier } : {},
				...view.fallback !== void 0 ? { fallback: view.fallback } : {},
				...view.creditsBalance !== void 0 ? { creditsBalance: view.creditsBalance } : {},
				...view.alias !== "" ? { alias: view.alias } : {}
			};
			const empty = {
				account: void 0,
				accountId: null,
				percent: null,
				window: "none",
				family: null,
				model: "",
				source: "none",
				eligible: false,
				cooling: false,
				stale: false
			};
			if (sessionScoped) return empty;
			const rawId = pool?.activeAccountId ?? pool?.lastActiveAccountId ?? pool?.activeAccountIds?.google ?? pool?.primaryAccountId;
			const account = rawId === void 0 ? void 0 : accounts.find((a) => a.id === rawId);
			if (account === void 0) return empty;
			const gFrac = account.quotas?.google?.remainingFraction;
			return {
				account,
				accountId: account.id,
				percent: typeof gFrac === "number" && Number.isFinite(gFrac) ? Math.max(0, Math.min(100, Math.round(gFrac * 100))) : null,
				window: "five-hour",
				family: "google",
				model: "",
				source: "legacy",
				eligible: account.enabled === true && !isAccountCriticalAuth(account),
				cooling: isFamilyCooling(account, "google", now),
				stale: false
			};
		}
		const closeConsoleModal = () => {
			agyModalStore.setOpen(false);
		};
		function HeaderBadge({ hostId, sessionId, t }) {
			const { status } = useAgyStatus();
			const view = useSessionView(sessionId);
			const [, setTimeTick] = useState$1(0);
			useEffect$1(() => {
				const timer = setInterval(() => setTimeTick((n) => n + 1), 3e4);
				return () => clearInterval(timer);
			}, []);
			if (!isUiVisible(status, "showHeaderBadge")) return null;
			const pool = status?.pool;
			const subSessions = status?.subagents ?? [];
			const subItems = (sessionId !== "" ? subSessions.find((s) => s.session === sessionId) : void 0)?.items ?? [];
			const realSubItems = subItems.filter(isRealSubagentItem);
			const accounts = pool?.accounts ?? [];
			const now = Date.now();
			const readout = resolveBadgeReadout({
				pool,
				accounts,
				view,
				sessionScoped: sessionId !== "",
				now
			});
			const activeAcc = readout.account;
			const activeAuthRequired = activeAcc ? isAccountCriticalAuth(activeAcc) : false;
			const health = resolveConsoleHealth(status, now);
			const tier = readout.routeTier ?? (status?.authMode === "gemini_api_key" ? "gemini_api_key" : "pool_free");
			const isKeyTier = tier === "gemini_api_key";
			const isCreditsTier = tier === "pool_credits";
			const isGeminiKey = status?.authMode === "gemini_api_key" || isKeyTier;
			const color = status === null ? "#64748b" : status.dormantReason ? "#f59e0b" : activeAuthRequired ? "#ef4444" : readout.cooling ? "#f59e0b" : health.color;
			const displayAlias = isKeyTier ? readout.alias || "Gemini Key" : accountDisplayAlias$1(t, activeAcc, activeAcc ? accounts.indexOf(activeAcc) : -1);
			const activePct = isKeyTier || isCreditsTier ? null : readout.percent;
			const tierPillText = isCreditsTier ? typeof readout.creditsBalance === "number" ? `${t("status.tierCredits")} ${readout.creditsBalance}` : t("status.tierCredits") : isKeyTier && readout.fallback === true ? t("status.tierKeyFallback") : null;
			const showPct = activePct !== null && (view !== null || readout.eligible);
			const inUseLabel = readout.source === "predicted" ? t("account.predictedInUse") : t("status.inUse");
			const windowLabel = readout.window === "weekly" ? t("quota.weekly") : readout.window === "five-hour" ? t("quota.fiveHour") : "";
			const detail = isKeyTier && readout.eligible ? ` · ${displayAlias}${tierPillText ? ` (${tierPillText})` : ""}${readout.model ? ` · ${t("header.model")}: ${readout.model}` : ""}` : !isGeminiKey && activeAcc !== void 0 && readout.eligible ? ` · ${inUseLabel}: ${displayAlias}${activeAcc.email ? ` (${activeAcc.email})` : ""}${tierPillText ? ` · ${tierPillText}` : ""}${showPct ? ` · ${windowLabel} ${activePct}%` : ""}${readout.stale ? ` · ${t("header.quotaStale")}` : ""}${readout.model ? ` · ${t("header.model")}: ${readout.model}` : ""}` : !isGeminiKey && readout.family !== null && readout.accountId === null ? ` · ${t("header.familyNoAccount", { family: FAMILY_LABEL[readout.family] ?? readout.family })}` : "";
			const keyCount = status?.geminiKeyPool?.keys.length ?? (status?.geminiApiKey?.configured ? 1 : 0);
			const badgeTitle = status === null ? t("header.badgeLoading") : `${t("header.badgeTitle", { count: isKeyTier ? keyCount : accounts.length })}${detail}`;
			const buttonLabel = status === null ? "AGY" : displayAlias ? `AGY · ${displayAlias}` : `AGY (${accounts.length})`;
			const pctColor = activePct === null ? void 0 : readout.stale ? "var(--agy-text-secondary)" : activePct <= 20 ? "#ef4444" : activePct <= 50 ? "#f59e0b" : "#10b981";
			const badge = h$1(Button, {
				variant: "pill",
				title: badgeTitle,
				className: "agy-btn agy-session-status-btn",
				onClick: () => {
					modalHostManager.claim(hostId);
					agyModalStore.setOpen(true);
				}
			}, h$1("span", { style: {
				display: "inline-block",
				width: "7px",
				height: "7px",
				borderRadius: "50%",
				background: color,
				flexShrink: 0
			} }), h$1("span", { className: "agy-session-status-label" }, buttonLabel), tierPillText ? h$1("span", {
				className: "agy-session-status-label",
				style: {
					fontSize: "10px",
					fontWeight: 700,
					padding: "0 4px",
					borderRadius: "4px",
					background: isCreditsTier ? "rgba(139, 92, 246, 0.16)" : "rgba(245, 158, 11, 0.16)",
					color: isCreditsTier ? "#8b5cf6" : "#d97706"
				}
			}, tierPillText) : null, showPct ? h$1("span", {
				className: "agy-session-status-label",
				style: {
					color: pctColor,
					fontWeight: 700,
					fontSize: "10.5px"
				}
			}, `${activePct}%`) : null);
			return h$1("div", { style: {
				display: "inline-flex",
				alignItems: "center",
				gap: "6px"
			} }, badge, h$1(OrchestrationButton, {
				t,
				sessionId,
				liveRunning: subItems.filter((i) => i.running).length
			}), h$1(SubagentControl, {
				t,
				items: realSubItems
			}));
		}
		function createSessionStatus(locale, SettingsSection) {
			return function AgySessionStatus(props) {
				const hostIdRef = useRef(null);
				if (hostIdRef.current === null) hostIdRef.current = "host_" + Math.random().toString(36).slice(2);
				const hostId = hostIdRef.current;
				const [isPrimaryHost, setIsPrimaryHost] = useState$1(() => {
					if (modalHostManager.activeId === null) {
						modalHostManager.activeId = hostId;
						return true;
					}
					return modalHostManager.activeId === hostId;
				});
				useEffect$1(() => {
					return modalHostManager.register(hostId, setIsPrimaryHost);
				}, [hostId]);
				const [isModalOpen, setIsModalOpen] = useState$1(agyModalStore.open);
				useEffect$1(() => {
					return agyModalStore.subscribe(() => {
						setIsModalOpen(agyModalStore.open);
					});
				}, []);
				const t = useAgyTranslation(locale);
				const sessionId = props?.sessionId ?? "";
				const modalPortal = isPrimaryHost && isModalOpen ? portalToBody(h$1(ConsoleDialog, {
					t,
					SettingsSection
				})) : null;
				return h$1("div", { style: {
					display: "inline-flex",
					alignItems: "center",
					gap: "6px"
				} }, h$1(HeaderBadge, {
					hostId,
					sessionId,
					t
				}), modalPortal);
			};
		}
		function ConsoleDialogHeading({ t }) {
			const { status } = useAgyStatus();
			const health = resolveConsoleHealth(status);
			const badgeLabel = health.isReady ? t("status.ready") : health.state === "warn" ? t("status.cooldown") : t("status.needsAuth");
			return h$1("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: "8px",
				minWidth: 0,
				flexWrap: "wrap"
			} }, agyIcon(18), h$1("strong", {
				id: "agy-console-title",
				style: {
					fontSize: "14.5px",
					fontWeight: 700,
					color: "var(--agy-text-primary)"
				}
			}, t("console.title")), status !== null ? h$1("span", { style: health.isReady ? S.badgeReady : S.badgeUnready }, h$1("span", { style: {
				display: "inline-block",
				width: "6px",
				height: "6px",
				borderRadius: "50%",
				background: health.color
			} }), badgeLabel) : null);
		}
		function ConsoleDialog({ t, SettingsSection }) {
			return h$1(Modal, {
				heading: h$1(ConsoleDialogHeading, { t }),
				closeLabel: t("console.close"),
				ariaLabelledby: "agy-console-title",
				onClose: closeConsoleModal,
				children: h$1(SettingsSection, {
					isModal: true,
					onClose: closeConsoleModal
				})
			});
		}
		//#endregion
		//#region src/client/index.ts
		const name = "dsh-agy-link-client";
		const inject = ["slots", "locale"];
		function apply(ctx) {
			setClientContext(ctx);
			setServicesContext(ctx);
			injectGlobalStyles();
			ctx.effect(() => {
				ensureStatusPolling();
				return () => {
					disposeStatusPolling();
				};
			}, "agy-link: status polling");
			const locale = ctx.locale;
			bindTranslator(ctx);
			ctx.effect(() => {
				const safeAddLanguage = (lang) => {
					try {
						const snapshotLocales = typeof locale?.getSnapshot === "function" ? locale.getSnapshot()?.locales : void 0;
						const list = Array.isArray(snapshotLocales) ? snapshotLocales : typeof locale?.localeList === "function" ? locale.localeList() : [];
						if (Array.isArray(list) && list.some((l) => l?.id?.toLowerCase() === lang.id.toLowerCase())) return () => {};
						return locale.addLanguage(lang);
					} catch (err) {
						const message = String(err?.message || err);
						if (/already registered/i.test(message)) return () => {};
						throw err;
					}
				};
				const safeRegister = (ns, langOrDicts, dict) => {
					try {
						return locale.register(ns, langOrDicts, dict);
					} catch (err) {
						const message = String(err?.message || err);
						if (/already has locale/i.test(message)) return () => {};
						throw err;
					}
				};
				const disposePtBR = safeAddLanguage({
					id: "pt-BR",
					label: "Português (Brasil)",
					fallback: "en"
				});
				const disposeEs = safeAddLanguage({
					id: "es",
					label: "Español",
					fallback: "en"
				});
				const disposeZh = safeRegister(NS, "zh", zh);
				const disposeEn = safeRegister(NS, "en", en);
				const disposePtBRDictionary = safeRegister(NS, "pt-BR", ptBR);
				const disposeEsDictionary = safeRegister(NS, "es", es);
				return () => {
					disposeEsDictionary();
					disposePtBRDictionary();
					disposeEn();
					disposeZh();
					disposeEs();
					disposePtBR();
				};
			}, "agy-link: locale dictionaries");
			const AgySettingsSection = createSettingsSection(locale);
			const AgySessionStatus = createSessionStatus(locale, AgySettingsSection);
			ctx.slots.inject("conversation.session.header.actions", () => {
				return ctx.slots.register({
					name: "conversation.session.header.actions",
					id: "agy-link-status",
					order: 10,
					label: () => locale.bind(NS)("section.label"),
					locale: NS,
					inject: (sessionId) => ({ sessionId })
				}, AgySessionStatus);
			});
			ctx.slots.inject("settings.section", () => {
				return ctx.slots.register({
					name: "settings.section",
					id: "agy-link",
					order: 20,
					label: () => locale.bind(NS)("section.label"),
					locale: NS
				}, AgySettingsSection);
			});
			ctx.slots.inject("plugins.bundle.config", () => {
				return ctx.slots.register({
					name: "plugins.bundle.config",
					key: "dsh-agy-link",
					locale: NS
				}, (ownerProps) => {
					if (ownerProps?.view === "summary") return null;
					return h$1(AgySettingsSection, { isModal: false });
				});
			});
			ctx.slots.inject("plugins.row.config", () => {
				return ctx.slots.register({
					name: "plugins.row.config",
					key: "dsh-agy-link#agy-link",
					locale: NS
				}, (ownerProps) => {
					if (ownerProps?.view === "summary") return null;
					return h$1(AgySettingsSection, { isModal: false });
				});
			});
			ctx.effect(() => {
				ensureScrollListener();
				return () => {
					disposeScrollListener();
					agyModalStore.open = false;
					setOverlaySuspended(false);
					if (typeof document !== "undefined" && document.documentElement) document.documentElement.classList.remove("agy-modal-open");
				};
			});
			try {
				installAgyToolView(ctx);
			} catch (err) {
				console.warn("[dsh-agy-link] agy tool view registration failed:", err);
			}
			try {
				installOrchestrationTab(ctx);
			} catch (err) {
				console.warn("[dsh-agy-link] orchestration tab registration failed:", err);
			}
			ctx.effect(() => installAutoExpandReasoning());
			ctx.effect(() => installMermaidRendering());
			ctx.effect(() => installImageEnhancer(ctx));
			ctx.effect(() => installAgentEmbedRenderer());
			ctx.effect(() => installDecisionChips());
			ctx.effect(() => installCompactionCard());
			ctx.effect(() => {
				try {
					const dispose = installTranslationUi(ctx, NS);
					let disposeAcp = () => {};
					try {
						disposeAcp = installAcpCards(ctx, NS);
					} catch (e) {
						console.warn("[dsh-agy-link] ACP cards unavailable:", e);
					}
					let disposeBtw = () => {};
					try {
						disposeBtw = installBtwUi(ctx, NS);
					} catch (e) {
						console.warn("[dsh-agy-link] btw UI unavailable:", e);
					}
					let disposeSlash = () => {};
					try {
						disposeSlash = installAgySlashUi(ctx, NS);
					} catch (e) {
						console.warn("[dsh-agy-link] slash UI unavailable:", e);
					}
					return () => {
						disposeSlash();
						disposeBtw();
						disposeAcp();
						dispose();
					};
				} catch (e) {
					console.warn("[dsh-agy-link] translation UI unavailable:", e);
					return () => {};
				}
			});
			ctx.effect(() => installSidebarMediaPreviews(ctx), "agy-link: sidebar media previews");
			ctx.effect(() => installSettingsNavIcon(ctx, () => locale.bind(NS)("section.label")));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	}
});
