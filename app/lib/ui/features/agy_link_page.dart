import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../l10n/l10n.dart';
import '../../state/agy_link_state.dart';
import '../common/app_dialog.dart';
import '../common/app_sheet.dart';
import '../common/list_page_row.dart';
import '../common/segmented_pill.dart';
import '../common/status_chip.dart';
import '../shell/page_frame.dart';
import '../theme/app_icons.dart';
import '../theme/theme.dart';
import '../web/dsh_web_launcher.dart';
import '../web/web_target.dart';
import 'feature_widgets.dart';

class AgyLinkPage extends ConsumerWidget {
  const AgyLinkPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final zh = context.l10n.localeName.startsWith('zh');
    final st = ref.watch(agyLinkProvider);
    final ctrl = ref.read(agyLinkProvider.notifier);
    final colors = DshColors.of(context);

    String t(String zhText, String enText) => zh ? zhText : enText;

    if (st.loading && st.snapshot == null) {
      return AppPage.list(
        title: 'Antigravity',
        children: const [SizedBox(height: 48), FeatureLoading()],
      );
    }

    if (!st.supported) {
      return AppPage.list(
        title: 'Antigravity',
        children: [
          const SizedBox(height: 24),
          FeatureMessage(
            icon: AppIcons.bot,
            title: t('当前主机未启用 Antigravity', 'Antigravity not active on this host'),
            body: t(
              '本机引擎在正常启动时已内置 agy-link；远程主机需安装或启用 dsh-agy-link。',
              'Local engine ships agy-link built in; remote hosts need dsh-agy-link enabled.',
            ),
            action: (t('重试', 'Retry'), () => unawaited(ctrl.refresh())),
          ),
        ],
      );
    }

    final s = st.snapshot;
    if (s == null) {
      return AppPage.list(
        title: 'Antigravity',
        children: [
          const SizedBox(height: 24),
          FeatureMessage(
            icon: AppIcons.error,
            title: t('读取 Antigravity 状态失败', 'Could not read Antigravity status'),
            body: st.error,
            action: (t('重试', 'Retry'), () => unawaited(ctrl.refresh())),
          ),
        ],
      );
    }

    final statusTone = !s.enabled
        ? StatusTone.idle
        : s.ready
            ? StatusTone.ok
            : StatusTone.warn;
    final statusLabel = !s.enabled
        ? t('已停用', 'Disabled')
        : s.ready
            ? (s.version != null ? 'agy ${s.version}' : t('就绪', 'Ready'))
            : t('待配置', 'Setup');

    return AppPage.list(
      title: 'Antigravity',
      subtitle: Text(
        t('Google Antigravity 多账号池 · 配额监控 · ACP/CLI 桥接', 'Multi-account pool · Quota monitor · ACP/CLI bridge'),
      ),
      children: [
        if (st.error case final err?)
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
            child: ListPageCard(
              margin: EdgeInsets.zero,
              children: [
                ListPageRow(
                  icon: AppIcons.error,
                  iconColor: colors.danger,
                  title: t('操作失败', 'Action error'),
                  subtitle: err,
                  subtitleMaxLines: 3,
                ),
              ],
            ),
          ),
        Padding(
          padding: const EdgeInsets.only(bottom: 24),
          child: ListPageCard(
            title: t('运行状态', 'Status'),
            children: [
              ListPageRow(
                icon: AppIcons.bot,
                title: t('插件与 CLI 状态', 'Bridge & CLI Status'),
                subtitle: s.dormantReason ??
                    (s.bin != null ? s.bin! : t('已加载', 'Loaded')),
                subtitleColor: s.dormantReason != null ? colors.warning : null,
                subtitleMaxLines: 2,
                trailing: StatusChip(label: statusLabel, tone: statusTone),
                onTap: st.busy ? null : () => unawaited(ctrl.refresh()),
              ),
              if (s.bin == null)
                ListPageRow(
                  icon: AppIcons.add,
                  title: t('安装 Antigravity CLI (agy)', 'Install Antigravity CLI (agy)'),
                  subtitle: t('从官方源自动下载并配置适配当前架构的 agy 可执行文件 (~99 MB)', 'Download official agy CLI binary for this device (~99 MB)'),
                  trailing: st.busy
                      ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                      : null,
                  onTap: st.busy
                      ? null
                      : () async {
                          final res = await ctrl.installCli();
                          if (context.mounted) {
                            ScaffoldMessenger.maybeOf(context)?.showSnackBar(
                              SnackBar(
                                content: Text(
                                  res?['ok'] == true
                                      ? t('agy CLI 安装完成 (${res?['version'] ?? ''})', 'Installed agy CLI (${res?['version'] ?? ''})')
                                      : (ref.read(agyLinkProvider).error ?? t('安装 agy CLI 失败', 'Failed to install agy CLI')),
                                ),
                              ),
                            );
                          }
                        },
                ),
              ListPageRow(
                icon: AppIcons.power,
                title: t('启用 Antigravity 模型', 'Enable Antigravity Provider'),
                trailing: Switch.adaptive(
                  value: s.enabled,
                  onChanged: st.busy ? null : (v) => unawaited(ctrl.setConfig('enabled', v, refreshModels: true)),
                ),
                onTap: st.busy ? null : () => unawaited(ctrl.setConfig('enabled', !s.enabled, refreshModels: true)),
              ),
              ListPageRow(
                icon: AppIcons.webApp,
                title: t('在 DSH Web 控制台打开', 'Open Full Web Console'),
                subtitle: t('使用完整的网页端 4 标签控制台、生图、/tsl 与编排器', 'Open full 4-tab console, image tools, /tsl & orchestrator in DSH Web'),
                chevron: true,
                onTap: () => openDshWeb(context, ref, target: const DshWebTarget(pluginItem: ['Antigravity', 'agy-link'])),
              ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.only(bottom: 24),
          child: ListPageCard(
            title: t('账号池 (${s.accounts.length})', 'Account Pool (${s.accounts.length})'),
            children: [
              for (final acc in s.accounts)
                _AccountRow(
                  account: acc,
                  activeGoogle: s.activeAccountIds['google'] == acc.id,
                  activeClaude: s.activeAccountIds['anthropic'] == acc.id,
                  busy: st.busy,
                  zh: zh,
                  onTap: () => _showAccountActions(context, ref, acc, zh),
                ),
              ListPageRow(
                icon: AppIcons.add,
                title: t('添加 Google 账号 (OAuth 登录)', 'Add Google Account (OAuth)'),
                subtitle: t('拉起 Google 授权页并在完成后粘贴回调链接/授权码', 'Open Google login and complete with redirect URL or code'),
                onTap: st.busy ? null : () => _startOAuthAdd(context, ref, zh),
              ),
              ListPageRow(
                icon: AppIcons.paste,
                title: t('导入 Refresh Token / Token JSON', 'Import Refresh Token / JSON'),
                onTap: st.busy ? null : () => _showImportTokenDialog(context, ref, zh),
              ),
              ListPageRow(
                icon: AppIcons.refresh,
                title: s.quotaRefreshAll ? t('正在同步配额…', 'Syncing quotas…') : t('刷新全部账号配额', 'Refresh All Quotas'),
                onTap: st.busy ? null : () => unawaited(ctrl.refreshQuota()),
              ),
              ListPageRow(
                icon: AppIcons.play,
                title: s.warmupRunning ? t('正在预热…', 'Warming up…') : t('一键预热全部账号', 'Warmup All Accounts'),
                onTap: st.busy ? null : () => unawaited(ctrl.warmup(all: true, force: true)),
              ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.only(bottom: 24),
          child: ListPageCard(
            title: t('鉴权与 Gemini API Key (${s.geminiKeys.length})', 'Auth Mode & Gemini API Keys (${s.geminiKeys.length})'),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
                child: SegmentedPill<String>(
                  segments: [
                    PillSegment('google_pool', t('账号池', 'Pool')),
                    PillSegment('pool_fallback', t('池+Key回退', 'Fallback')),
                    PillSegment('gemini_api_key', 'API Key'),
                  ],
                  selected: s.authMode,
                  onChanged: st.busy ? null : (v) => unawaited(ctrl.setConfig('authMode', v, refreshModels: true)),
                ),
              ),
              for (final k in s.geminiKeys)
                ListPageRow(
                  icon: AppIcons.providers,
                  title: k.alias.isNotEmpty ? k.alias : k.id,
                  subtitle: '${k.masked}${k.baseUrl.isNotEmpty ? ' · ${k.baseUrl}' : ''}',
                  trailing: StatusChip(
                    label: k.active ? t('当前', 'Active') : (k.enabled ? t('启用', 'On') : t('停用', 'Off')),
                    tone: k.active ? StatusTone.ok : (k.enabled ? StatusTone.busy : StatusTone.idle),
                  ),
                  onTap: st.busy ? null : () => _showGeminiKeyActions(context, ref, k, zh),
                ),
              ListPageRow(
                icon: AppIcons.add,
                title: t('添加 Gemini API Key', 'Add Gemini API Key'),
                onTap: st.busy ? null : () => _showAddGeminiKeyDialog(context, ref, zh),
              ),
              ListPageRow(
                icon: AppIcons.link,
                title: t('Gemini Base URL', 'Gemini Base URL'),
                value: s.geminiBaseUrl.isEmpty ? t('默认', 'Default') : s.geminiBaseUrl,
                onTap: st.busy
                    ? null
                    : () => _promptText(
                          context,
                          title: 'Gemini Base URL',
                          initial: s.geminiBaseUrl,
                          hint: 'https://generativelanguage.googleapis.com',
                          onSave: (val) => ctrl.setConfig('geminiBaseUrl', val.trim()),
                        ),
              ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.only(bottom: 24),
          child: ListPageCard(
            title: t('模型与运行模式', 'Models & Execution'),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 10, 16, 6),
                child: SegmentedPill<String>(
                  segments: const [
                    PillSegment('acp', 'ACP (Persistent)'),
                    PillSegment('cli', 'CLI (-p)'),
                  ],
                  selected: s.transport,
                  onChanged: st.busy ? null : (v) => unawaited(ctrl.setConfig('transport', v)),
                ),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 6, 16, 10),
                child: SegmentedPill<String>(
                  segments: [
                    PillSegment('skip', 'Skip'),
                    PillSegment('auto', 'Auto'),
                    PillSegment('accept-edits', 'Edits'),
                    PillSegment('plan', 'Plan'),
                  ],
                  selected: s.permissionMode,
                  onChanged: st.busy ? null : (v) => unawaited(ctrl.setConfig('permissionMode', v)),
                ),
              ),
              ListPageRow(
                icon: AppIcons.model,
                title: t('可用模型目录与勾选', 'Model Catalog & Allowlist'),
                value: '${s.catalogModels.length}',
                subtitle: s.selectedModels.isEmpty
                    ? t('当前显示全部发现的模型', 'Showing all discovered models')
                    : t('已限定 ${s.selectedModels.length} 个模型', '${s.selectedModels.length} models pinned'),
                chevron: true,
                onTap: st.busy ? null : () => _showModelAllowlistSheet(context, ref, s, zh),
              ),
              ListPageRow(
                icon: AppIcons.configure,
                title: t('自定义 agy 可执行路径', 'Custom agy Binary Path'),
                value: s.bin ?? t('自动探测', 'Auto'),
                onTap: st.busy
                    ? null
                    : () => _promptText(
                          context,
                          title: t('设置 agyBin 路径', 'Set agyBin Path'),
                          initial: s.bin ?? '',
                          hint: '/usr/local/bin/agy',
                          onSave: (val) => ctrl.setConfig('agyBin', val.trim(), refreshModels: true),
                        ),
              ),
              ListPageRow(
                icon: AppIcons.swap,
                title: t('跨账号模型并集路由 (poolWideCatalog)', 'Pool-Wide Model Catalog'),
                trailing: Switch.adaptive(
                  value: s.poolWideCatalog,
                  onChanged: st.busy ? null : (v) => unawaited(ctrl.setConfig('poolWideCatalog', v, refreshModels: true)),
                ),
                onTap: st.busy ? null : () => unawaited(ctrl.setConfig('poolWideCatalog', !s.poolWideCatalog, refreshModels: true)),
              ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.only(bottom: 24),
          child: ListPageCard(
            title: t('功能开关与生态同步', 'Features & Ecosystem'),
            children: [
              _toggleRow(t('反向 MCP 桥接 (mcpBridge)', 'MCP Bridge'), s.mcpBridge, st.busy, (v) => ctrl.setConfig('mcpBridge', v)),
              _toggleRow(t('对话内生图工具 (agy_image)', 'Image Tool (agy_image)'), s.imageTool, st.busy, (v) => ctrl.setConfig('imageTool', v)),
              _toggleRow(t('agy_ask 辅助调用工具', 'Ask Tool (agy_ask)'), s.askTool, st.busy, (v) => ctrl.setConfig('askTool', v)),
              _toggleRow(t('/tsl 大白话翻译命令', '/tsl Plain Translation'), s.tslEnabled, st.busy, (v) => ctrl.setConfig('tslEnabled', v)),
              _toggleRow(t('回复后自动翻译 (autoTranslate)', 'Auto Translate Turns'), s.autoTranslate, st.busy, (v) => ctrl.setConfig('autoTranslate', v)),
              _toggleRow(t('/atw 旁路提问卡片', '/atw Side Question'), s.btwEnabled, st.busy, (v) => ctrl.setConfig('btwEnabled', v)),
              _toggleRow(t('a* 快捷斜杠命令 (/aplan 等)', '/a* Slash Commands'), s.slashCommandsEnabled, st.busy, (v) => ctrl.setConfig('slashCommandsEnabled', v)),
              _toggleRow(t('Orchestrator 编排面板', 'Orchestrator Panel'), s.showOrchestration, st.busy, (v) => ctrl.setConfig('showOrchestration', v, refreshModels: true)),
              _toggleRow(t('到重置窗口自动预热 (autoWarmup)', 'Auto Warmup'), s.autoWarmup, st.busy, (v) => ctrl.setConfig('autoWarmup', v)),
              ListPageRow(
                icon: AppIcons.refresh,
                title: t('立即同步多账号定制生态', 'Sync Account Customizations'),
                subtitle: t('把主账号的 skills/mcp/rules 白名单镜像到隔离账号目录', 'Mirror allowlisted skills/mcp/rules to isolated pool accounts'),
                onTap: st.busy
                    ? null
                    : () async {
                        final res = await ctrl.syncEcosystem();
                        if (context.mounted) {
                          ScaffoldMessenger.maybeOf(context)?.showSnackBar(
                            SnackBar(
                              content: Text(
                                res?['ok'] == true
                                    ? t('定制生态同步完成', 'Ecosystem synced')
                                    : (res?['error']?.toString() ?? t('同步失败', 'Sync failed')),
                              ),
                            ),
                          );
                        }
                      },
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _toggleRow(String title, bool value, bool busy, Future<bool> Function(bool) onChanged) => ListPageRow(
    title: title,
    trailing: Switch.adaptive(
      value: value,
      onChanged: busy ? null : (v) => unawaited(onChanged(v)),
    ),
    onTap: busy ? null : () => unawaited(onChanged(!value)),
  );

  Future<void> _startOAuthAdd(BuildContext context, WidgetRef ref, bool zh) async {
    final ctrl = ref.read(agyLinkProvider.notifier);
    final beforeCount = ref.read(agyLinkProvider).snapshot?.accounts.length ?? 0;
    final url = await ctrl.beginAddAccount();
    if (!context.mounted) return;
    if (url == null || url.isEmpty) {
      ScaffoldMessenger.maybeOf(context)?.showSnackBar(
        SnackBar(content: Text(ref.read(agyLinkProvider).error ?? (zh ? '无法启动 OAuth 登录' : 'Failed to start OAuth'))),
      );
      return;
    }
    unawaited(launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication));
    final submitted = await showAppDialog<String>(
      context: context,
      builder: (_) => _OAuthLoginDialog(url: url, zh: zh, initialAccountCount: beforeCount),
    );
    if (!context.mounted) return;
    if (submitted == '__auto_done__') {
      ScaffoldMessenger.maybeOf(context)?.showSnackBar(
        SnackBar(content: Text(zh ? '账号添加成功' : 'Account added')),
      );
      return;
    }
    if (submitted != null && submitted.isNotEmpty) {
      final ok = await ctrl.completeAddAccount(submitted);
      if (!context.mounted) return;
      final afterCount = ref.read(agyLinkProvider).snapshot?.accounts.length ?? 0;
      final succeeded = ok || afterCount > beforeCount;
      ScaffoldMessenger.maybeOf(context)?.showSnackBar(
        SnackBar(content: Text(succeeded ? (zh ? '账号添加成功' : 'Account added') : (ref.read(agyLinkProvider).error ?? (zh ? '授权失败' : 'Auth failed')))),
      );
    }
  }

  Future<void> _showImportTokenDialog(BuildContext context, WidgetRef ref, bool zh) async {
    final tokenCtrl = TextEditingController();
    final aliasCtrl = TextEditingController();
    final ok = await showAppDialog<bool>(
      context: context,
      builder: (dialog) => AlertDialog(
        title: Text(zh ? '导入 Refresh Token' : 'Import Refresh Token'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: aliasCtrl,
              decoration: InputDecoration(labelText: zh ? '别名 (可选)' : 'Alias (optional)'),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: tokenCtrl,
              maxLines: 3,
              decoration: InputDecoration(labelText: 'Refresh Token / Token JSON'),
            ),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(dialog, false), child: Text(zh ? '取消' : 'Cancel')),
          FilledButton(onPressed: () => Navigator.pop(dialog, true), child: Text(zh ? '导入' : 'Import')),
        ],
      ),
    );
    final token = tokenCtrl.text.trim();
    final alias = aliasCtrl.text.trim();
    unawaited(Future<void>.delayed(const Duration(milliseconds: 450), tokenCtrl.dispose));
    unawaited(Future<void>.delayed(const Duration(milliseconds: 450), aliasCtrl.dispose));
    if (ok == true && token.isNotEmpty) {
      final success = await ref.read(agyLinkProvider.notifier).importRefreshToken(token, alias: alias.isEmpty ? null : alias);
      if (context.mounted) {
        ScaffoldMessenger.maybeOf(context)?.showSnackBar(
          SnackBar(content: Text(success ? (zh ? '导入成功' : 'Imported') : (ref.read(agyLinkProvider).error ?? (zh ? '导入失败' : 'Import failed')))),
        );
      }
    }
  }

  Future<void> _showAddGeminiKeyDialog(BuildContext context, WidgetRef ref, bool zh) async {
    final keyCtrl = TextEditingController();
    final aliasCtrl = TextEditingController();
    final ok = await showAppDialog<bool>(
      context: context,
      builder: (dialog) => AlertDialog(
        title: Text(zh ? '添加 Gemini API Key' : 'Add Gemini API Key'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(controller: aliasCtrl, decoration: InputDecoration(labelText: zh ? '别名 (可选)' : 'Alias (optional)')),
            const SizedBox(height: 8),
            TextField(controller: keyCtrl, obscureText: true, decoration: const InputDecoration(labelText: 'AIza...')),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(dialog, false), child: Text(zh ? '取消' : 'Cancel')),
          FilledButton(onPressed: () => Navigator.pop(dialog, true), child: Text(zh ? '保存' : 'Save')),
        ],
      ),
    );
    final apiKey = keyCtrl.text.trim();
    final alias = aliasCtrl.text.trim();
    unawaited(Future<void>.delayed(const Duration(milliseconds: 450), keyCtrl.dispose));
    unawaited(Future<void>.delayed(const Duration(milliseconds: 450), aliasCtrl.dispose));
    if (ok == true && apiKey.isNotEmpty) {
      await ref.read(agyLinkProvider.notifier).geminiKeyAction('add', {
        'apiKey': apiKey,
        if (alias.isNotEmpty) 'alias': alias,
      });
    }
  }

  Future<void> _showGeminiKeyActions(BuildContext context, WidgetRef ref, AgyGeminiKeyInfo keyInfo, bool zh) async {
    final ctrl = ref.read(agyLinkProvider.notifier);
    await showAppSheet<void>(
      context,
      builder: (sheet) => ListView(
        shrinkWrap: true,
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
        children: [
          ListPageCard(
            title: keyInfo.alias.isNotEmpty ? keyInfo.alias : keyInfo.masked,
            children: [
              ListPageRow(
                icon: AppIcons.done,
                title: zh ? '设为当前 Key' : 'Set Active Key',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.geminiKeyAction('set-active', {'id': keyInfo.id}));
                },
              ),
              ListPageRow(
                icon: AppIcons.power,
                title: keyInfo.enabled ? (zh ? '停用' : 'Disable') : (zh ? '启用' : 'Enable'),
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.geminiKeyAction('enable', {'id': keyInfo.id, 'enabled': !keyInfo.enabled}));
                },
              ),
              ListPageRow(
                icon: AppIcons.delete,
                danger: true,
                title: zh ? '删除' : 'Remove',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.geminiKeyAction('remove', {'id': keyInfo.id}));
                },
              ),
            ],
          ),
        ],
      ),
    );
  }

  Future<void> _showAccountActions(BuildContext context, WidgetRef ref, AgyAccountInfo acc, bool zh) async {
    final ctrl = ref.read(agyLinkProvider.notifier);
    await showAppSheet<void>(
      context,
      builder: (sheet) => ListView(
        shrinkWrap: true,
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
        children: [
          ListPageCard(
            title: acc.displayName,
            children: [
              ListPageRow(
                icon: AppIcons.done,
                title: zh ? '设为 Gemini 当前账号' : 'Set Active (Gemini)',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.setActiveAccount(acc.id, family: 'google'));
                },
              ),
              ListPageRow(
                icon: AppIcons.done,
                title: zh ? '设为 Claude 当前账号' : 'Set Active (Claude)',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.setActiveAccount(acc.id, family: 'anthropic'));
                },
              ),
              ListPageRow(
                icon: AppIcons.pin,
                title: zh ? '设为主优先账号 (Primary)' : 'Set Primary Account',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.setPrimaryAccount(acc.id));
                },
              ),
              ListPageRow(
                icon: AppIcons.refresh,
                title: zh ? '刷新此账号配额' : 'Refresh Quota',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.refreshQuota(id: acc.id));
                },
              ),
              ListPageRow(
                icon: AppIcons.play,
                title: zh ? '预热此账号' : 'Warmup Account',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.warmup(id: acc.id, force: true));
                },
              ),
              if (acc.cooldownReasons.isNotEmpty)
                ListPageRow(
                  icon: AppIcons.clear,
                  title: zh ? '清除冷却状态' : 'Clear Cooldown',
                  onTap: () {
                    Navigator.pop(sheet);
                    unawaited(ctrl.clearCooldown(id: acc.id));
                  },
                ),
              ListPageRow(
                icon: AppIcons.rename,
                title: zh ? '修改别名' : 'Rename Alias',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(
                    _promptText(
                      context,
                      title: zh ? '修改账号别名' : 'Rename Alias',
                      initial: acc.alias,
                      hint: 'Account alias',
                      onSave: (val) => ctrl.setAccountAlias(acc.id, val.trim()),
                    ),
                  );
                },
              ),
              ListPageRow(
                icon: AppIcons.link,
                title: zh ? '设置账号专属代理' : 'Set Account Proxy',
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(
                    _promptText(
                      context,
                      title: zh ? '账号代理 URL (留空清除)' : 'Proxy URL (empty to clear)',
                      initial: acc.proxyUrl,
                      hint: 'http://127.0.0.1:7890',
                      onSave: (val) => ctrl.setAccountProxy(acc.id, val.trim()),
                    ),
                  );
                },
              ),
              ListPageRow(
                icon: AppIcons.power,
                title: acc.enabled ? (zh ? '停用此账号' : 'Disable Account') : (zh ? '启用此账号' : 'Enable Account'),
                onTap: () {
                  Navigator.pop(sheet);
                  unawaited(ctrl.setAccountEnabled(acc.id, !acc.enabled));
                },
              ),
              if (!acc.primary)
                ListPageRow(
                  icon: AppIcons.delete,
                  danger: true,
                  title: zh ? '移除此账号' : 'Remove Account',
                  onTap: () {
                    Navigator.pop(sheet);
                    unawaited(ctrl.removeAccount(acc.id));
                  },
                ),
            ],
          ),
        ],
      ),
    );
  }

  Future<void> _showModelAllowlistSheet(BuildContext context, WidgetRef ref, AgyStatusSnapshot s, bool zh) async {
    final selected = s.selectedModels.toSet();
    await showAppSheet<void>(
      context,
      heightFactor: 0.72,
      builder: (sheet) => StatefulBuilder(
        builder: (ctx, setModalState) => Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 14, 16, 8),
              child: Row(
                children: [
                  Expanded(
                    child: Text(
                      zh ? '模型允许清单 (留空 = 全部显示)' : 'Model Allowlist (empty = all)',
                      style: Theme.of(ctx).textTheme.titleMedium,
                    ),
                  ),
                  TextButton(
                    onPressed: () {
                      setModalState(() => selected.clear());
                    },
                    child: Text(zh ? '清空' : 'Clear'),
                  ),
                  FilledButton(
                    onPressed: () {
                      Navigator.pop(sheet);
                      unawaited(
                        ref.read(agyLinkProvider.notifier).setConfig(
                          'selectedModels',
                          selected.toList(),
                          refreshModels: true,
                        ),
                      );
                    },
                    child: Text(zh ? '保存' : 'Save'),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                children: [
                  for (final m in s.catalogModels)
                    CheckboxListTile(
                      value: selected.contains(m.id),
                      title: Text(m.name),
                      subtitle: Text(m.id),
                      onChanged: (checked) {
                        setModalState(() {
                          if (checked == true) {
                            selected.add(m.id);
                          } else {
                            selected.remove(m.id);
                          }
                        });
                      },
                    ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _promptText(
    BuildContext context, {
    required String title,
    required String initial,
    required String hint,
    required Future<void> Function(String value) onSave,
  }) async {
    final zh = context.l10n.localeName.startsWith('zh');
    final controller = TextEditingController(text: initial);
    final res = await showAppDialog<String>(
      context: context,
      builder: (dialog) => AlertDialog(
        title: Text(title),
        content: TextField(
          controller: controller,
          decoration: InputDecoration(hintText: hint),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(dialog), child: Text(zh ? '取消' : 'Cancel')),
          FilledButton(onPressed: () => Navigator.pop(dialog, controller.text), child: Text(zh ? '保存' : 'Save')),
        ],
      ),
    );
    unawaited(Future<void>.delayed(const Duration(milliseconds: 450), controller.dispose));
    if (res != null) {
      await onSave(res);
    }
  }
}

class _OAuthLoginDialog extends ConsumerStatefulWidget {
  const _OAuthLoginDialog({
    required this.url,
    required this.zh,
    required this.initialAccountCount,
  });

  final String url;
  final bool zh;
  final int initialAccountCount;

  @override
  ConsumerState<_OAuthLoginDialog> createState() => _OAuthLoginDialogState();
}

class _OAuthLoginDialogState extends ConsumerState<_OAuthLoginDialog> {
  final TextEditingController _controller = TextEditingController();
  Timer? _pollTimer;
  bool _closed = false;

  @override
  void initState() {
    super.initState();
    _pollTimer = Timer.periodic(const Duration(milliseconds: 1500), (_) {
      if (!mounted || _closed) return;
      unawaited(_checkAutoComplete());
    });
  }

  Future<void> _checkAutoComplete() async {
    await ref.read(agyLinkProvider.notifier).refresh(quiet: true);
    if (!mounted || _closed) return;
    final snap = ref.read(agyLinkProvider).snapshot;
    if (snap == null) return;
    final done = snap.poolAuth.phase == 'done' || snap.accounts.length > widget.initialAccountCount;
    if (done) {
      _closed = true;
      _pollTimer?.cancel();
      Navigator.of(context).pop('__auto_done__');
    }
  }

  @override
  void dispose() {
    _pollTimer?.cancel();
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final zh = widget.zh;
    final phase = ref.watch(agyLinkProvider.select((s) => s.snapshot?.poolAuth.phase ?? 'waiting'));
    return AlertDialog(
      title: Text(zh ? '完成 Google OAuth 登录' : 'Complete Google OAuth'),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            phase == 'exchanging'
                ? (zh ? '已捕获回调，正在交换令牌…' : 'Callback received, exchanging tokens…')
                : (zh
                    ? '已在浏览器打开授权页；在浏览器完成登录会自动同步，也可手动粘贴回调 URL 或授权码：'
                    : 'Browser opened for Google sign-in. Completing in Chrome will sync automatically, or paste the redirect URL / code below:'),
          ),
          const SizedBox(height: 10),
          TextButton.icon(
            onPressed: () => unawaited(Clipboard.setData(ClipboardData(text: widget.url))),
            icon: const Icon(AppIcons.copy, size: 16),
            label: Text(zh ? '复制授权链接' : 'Copy OAuth URL'),
          ),
          TextField(
            controller: _controller,
            decoration: InputDecoration(
              hintText: 'http://localhost:.../?code=...',
              labelText: zh ? '回调 URL 或授权码' : 'Callback URL or code',
            ),
          ),
        ],
      ),
      actions: [
        TextButton(
          onPressed: () {
            _closed = true;
            _pollTimer?.cancel();
            unawaited(ref.read(agyLinkProvider.notifier).cancelAddAccount());
            Navigator.pop(context);
          },
          child: Text(zh ? '取消' : 'Cancel'),
        ),
        FilledButton(
          onPressed: () {
            _closed = true;
            _pollTimer?.cancel();
            Navigator.pop(context, _controller.text.trim());
          },
          child: Text(zh ? '提交' : 'Submit'),
        ),
      ],
    );
  }
}

class _AccountRow extends StatelessWidget {
  const _AccountRow({
    required this.account,
    required this.activeGoogle,
    required this.activeClaude,
    required this.busy,
    required this.zh,
    required this.onTap,
  });

  final AgyAccountInfo account;
  final bool activeGoogle;
  final bool activeClaude;
  final bool busy;
  final bool zh;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final colors = DshColors.of(context);
    final parts = <String>[];
    if (account.primary) parts.add(zh ? '主账号' : 'Primary');
    if (activeGoogle) parts.add('Gemini');
    if (activeClaude) parts.add('Claude');
    if (account.planTier.isNotEmpty && account.planTier != 'unknown') parts.add(account.planTier.toUpperCase());

    final gQuota = account.quotas['google']?.remainingPct;
    final cQuota = account.quotas['anthropic']?.remainingPct;
    final qSummary = [
      if (gQuota != null) 'G:$gQuota%',
      if (cQuota != null) 'C:$cQuota%',
    ].join(' · ');

    final sub = account.authError.isNotEmpty
        ? account.authError
        : account.cooldownReasons.isNotEmpty
            ? account.cooldownReasons.values.first
            : [if (parts.isNotEmpty) parts.join(' · '), if (qSummary.isNotEmpty) qSummary].join(' · ');

    return ListPageRow(
      icon: AppIcons.bot,
      title: account.displayName,
      subtitle: sub.isNotEmpty ? sub : (account.email.isNotEmpty ? account.email : account.id),
      subtitleColor: account.authError.isNotEmpty
          ? colors.danger
          : account.cooldownReasons.isNotEmpty
              ? colors.warning
              : null,
      trailing: StatusChip(
        label: !account.enabled
            ? (zh ? '停用' : 'Off')
            : account.authError.isNotEmpty
                ? (zh ? '需登录' : 'Auth')
                : account.cooldownReasons.isNotEmpty
                    ? (zh ? '冷却' : 'Cool')
                    : (zh ? '正常' : 'OK'),
        tone: !account.enabled
            ? StatusTone.idle
            : account.authError.isNotEmpty
                ? StatusTone.error
                : account.cooldownReasons.isNotEmpty
                    ? StatusTone.warn
                    : StatusTone.ok,
      ),
      chevron: true,
      onTap: busy ? null : onTap,
    );
  }
}
