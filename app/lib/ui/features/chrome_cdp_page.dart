import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../l10n/l10n.dart';
import '../../plugins/seams/seams.dart';
import '../../state/chrome_cdp_state.dart';
import '../common/list_page_row.dart';
import '../common/status_chip.dart';
import '../phone/phone_control_screen.dart';
import '../shell/page_frame.dart';
import '../theme/app_icons.dart';
import '../theme/theme.dart';

class ChromeCdpPage extends ConsumerWidget {
  const ChromeCdpPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final zh = context.l10n.localeName.startsWith('zh');
    final st = ref.watch(chromeCdpProvider);
    final ctrl = ref.read(chromeCdpProvider.notifier);
    final colors = DshColors.of(context);
    final isAndroid = !kIsWeb && defaultTargetPlatform == TargetPlatform.android;

    String t(String zhText, String enText) => zh ? zhText : enText;

    final statusLabel = st.cdpReachable
        ? (st.browser ?? 'Chrome CDP')
        : st.forwarding
            ? t('隧道已开启 · 等待 Chrome', 'Tunnel active · Waiting for Chrome')
            : t('未连接', 'Disconnected');

    return AppPage.list(
      title: 'Chrome CDP',
      subtitle: Text(
        t('直接通过 Chrome DevTools Protocol 控制浏览器标签页', 'Direct Chrome DevTools Protocol browser control'),
      ),
      children: [
        Padding(
          padding: const EdgeInsets.only(bottom: 24),
          child: ListPageCard(
            title: t('连接状态', 'Connection'),
            children: [
              ListPageRow(
                icon: AppIcons.browser,
                title: t('CDP 服务状态', 'CDP Status'),
                subtitle: st.cdpReachable
                    ? '${t('已连接', 'Connected')} · http://127.0.0.1:${st.port} (${st.tabs.length} ${t('个标签页', 'tabs')})'
                    : (st.error ?? 'http://127.0.0.1:${st.port}'),
                subtitleColor: st.error != null && !st.cdpReachable ? colors.warning : null,
                trailing: StatusChip(
                  label: statusLabel,
                  tone: st.cdpReachable ? StatusTone.ok : (st.forwarding ? StatusTone.busy : StatusTone.idle),
                ),
                onTap: st.loading ? null : () => unawaited(ctrl.refresh()),
              ),
              if (isAndroid) ...[
                ListPageRow(
                  icon: AppIcons.link,
                  title: st.forwarding ? t('停止内置 ADB 转发', 'Stop Built-in ADB Forward') : t('启动内置 ADB 转发', 'Start Built-in ADB Forward'),
                  subtitle: st.adbPaired
                      ? t('复用无线调试配对将 127.0.0.1:${st.port} 转发到 ${st.targetSocket}', 'Tunnel 127.0.0.1:${st.port} -> localabstract:${st.targetSocket} via Wireless ADB')
                      : t('需先在「手机操控」中完成无线调试配对，或在 Termux 手动执行 adb forward', 'Pair Wireless Debugging in Phone Control first, or run adb forward in Termux'),
                  trailing: st.loading
                      ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                      : null,
                  onTap: st.loading
                      ? null
                      : () async {
                          if (st.forwarding) {
                            await ctrl.stopForward();
                          } else {
                            final ok = await ctrl.startForward(port: st.port, socket: st.targetSocket);
                            if (!ok && context.mounted) {
                              ScaffoldMessenger.maybeOf(context)?.showSnackBar(
                                SnackBar(content: Text(ref.read(chromeCdpProvider).error ?? t('启动转发失败', 'Failed to start forwarder'))),
                              );
                            }
                          }
                        },
                ),
                if (!st.adbPaired)
                  ListPageRow(
                    icon: AppIcons.phoneControl,
                    title: t('前往无线调试配对', 'Open Phone Control (ADB Pairing)'),
                    subtitle: t('在手机操控设置中配对本机无线调试后即可一键转发 Chrome CDP', 'Pair local Wireless Debugging to enable one-tap Chrome CDP forwarding'),
                    chevron: true,
                    onTap: () => Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => const PhoneControlScreen())),
                  ),
              ],
              ListPageRow(
                icon: AppIcons.copy,
                title: t('复制 Termux / ADB 转发命令', 'Copy ADB Forward Command'),
                subtitle: 'adb forward tcp:${st.port} localabstract:${st.targetSocket}',
                onTap: () {
                  unawaited(Clipboard.setData(ClipboardData(text: 'adb forward tcp:${st.port} localabstract:${st.targetSocket}')));
                  ScaffoldMessenger.maybeOf(context)?.showSnackBar(
                    SnackBar(content: Text(t('已复制 adb forward 命令', 'Copied adb forward command'))),
                  );
                },
              ),
              ListPageRow(
                icon: AppIcons.refresh,
                title: t('刷新检测', 'Refresh Probe'),
                onTap: st.loading ? null : () => unawaited(ctrl.refresh()),
              ),
            ],
          ),
        ),
        if (st.tabs.isNotEmpty)
          Padding(
            padding: const EdgeInsets.only(bottom: 24),
            child: ListPageCard(
              title: t('已打开的 Chrome 标签页 (${st.tabs.length})', 'Open Chrome Tabs (${st.tabs.length})'),
              children: [
                for (final tab in st.tabs.take(12))
                  ListPageRow(
                    icon: AppIcons.webApp,
                    title: tab.title.isNotEmpty ? tab.title : '(untitled)',
                    subtitle: tab.url.isNotEmpty ? tab.url : tab.id,
                  ),
              ],
            ),
          ),
        const Padding(
          padding: EdgeInsets.only(bottom: 24),
          child: PluginSeat(
            slot: Slots.dshGoPanel,
            placement: SeatPlacement.row,
            package: 'local-chrome-cdp',
            cell: 'cdpPanel',
          ),
        ),
        Padding(
          padding: const EdgeInsets.only(bottom: 24),
          child: ListPageCard(
            title: t('内置 CDP 工具集', 'Built-in CDP Tools'),
            children: [
              ListPageRow(
                icon: AppIcons.tool,
                title: 'cdp_tabs · cdp_open · cdp_navigate',
                subtitle: t('列出标签页、新建/切换/关闭标签页、导航与等待加载完成', 'List, open, focus, close, and navigate Chrome tabs'),
              ),
              ListPageRow(
                icon: AppIcons.tool,
                title: 'cdp_snapshot · cdp_click · cdp_type',
                subtitle: t('读取页面可见文本与交互元素选择器、点击和输入提交', 'Read visible DOM text & interactive selectors, click and type'),
              ),
              ListPageRow(
                icon: AppIcons.tool,
                title: 'cdp_eval · cdp_screenshot',
                subtitle: t('在页面执行 JS 并返回结果、抓取当前标签页截图并同步 HUD', 'Evaluate JS in page and capture JPEG screenshots with live HUD'),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
