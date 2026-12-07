import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Live snapshot of the built-in Chrome CDP bridge and probed browser tabs.
@immutable
class ChromeCdpStatus {
  const ChromeCdpStatus({
    this.loading = false,
    this.forwarding = false,
    this.port = 9222,
    this.targetSocket = 'chrome_devtools_remote',
    this.adbPaired = false,
    this.cdpReachable = false,
    this.browser,
    this.tabs = const [],
    this.error,
  });

  final bool loading;
  final bool forwarding;
  final int port;
  final String targetSocket;
  final bool adbPaired;
  final bool cdpReachable;
  final String? browser;
  final List<ChromeCdpTab> tabs;
  final String? error;

  ChromeCdpStatus copyWith({
    bool? loading,
    bool? forwarding,
    int? port,
    String? targetSocket,
    bool? adbPaired,
    bool? cdpReachable,
    String? browser,
    bool clearBrowser = false,
    List<ChromeCdpTab>? tabs,
    String? error,
    bool clearError = false,
  }) => ChromeCdpStatus(
    loading: loading ?? this.loading,
    forwarding: forwarding ?? this.forwarding,
    port: port ?? this.port,
    targetSocket: targetSocket ?? this.targetSocket,
    adbPaired: adbPaired ?? this.adbPaired,
    cdpReachable: cdpReachable ?? this.cdpReachable,
    browser: clearBrowser ? null : (browser ?? this.browser),
    tabs: tabs ?? this.tabs,
    error: clearError ? null : (error ?? this.error),
  );
}

@immutable
class ChromeCdpTab {
  const ChromeCdpTab({required this.id, required this.title, required this.url});

  final String id;
  final String title;
  final String url;
}

class ChromeCdpController extends Notifier<ChromeCdpStatus> {
  static const _channel = MethodChannel('dsh/cdp');

  bool get _supportsChannel => !kIsWeb && defaultTargetPlatform == TargetPlatform.android;

  @override
  ChromeCdpStatus build() {
    if (_supportsChannel) {
      unawaited(Future.microtask(refresh));
    }
    return const ChromeCdpStatus();
  }

  Future<void> refresh() async {
    if (!_supportsChannel) return;
    state = state.copyWith(loading: true, clearError: true);
    try {
      final raw = await _channel.invokeMapMethod<Object?, Object?>('status');
      if (!ref.mounted) return;
      state = _parseStatus(raw);
    } on MissingPluginException {
      if (!ref.mounted) return;
      state = state.copyWith(loading: false);
    } catch (e) {
      if (!ref.mounted) return;
      state = state.copyWith(loading: false, error: '$e');
    }
  }

  Future<bool> startForward({int port = 9222, String socket = 'chrome_devtools_remote'}) async {
    if (!_supportsChannel) return false;
    state = state.copyWith(loading: true, clearError: true);
    try {
      final raw = await _channel.invokeMapMethod<Object?, Object?>('startForward', {
        'port': port,
        'socket': socket,
      });
      if (!ref.mounted) return false;
      final parsed = _parseStatus(raw);
      state = parsed;
      return raw?['ok'] == true || parsed.cdpReachable;
    } catch (e) {
      if (!ref.mounted) return false;
      state = state.copyWith(loading: false, error: '$e');
      return false;
    }
  }

  Future<void> stopForward() async {
    if (!_supportsChannel) return;
    state = state.copyWith(loading: true, clearError: true);
    try {
      final raw = await _channel.invokeMapMethod<Object?, Object?>('stopForward');
      if (!ref.mounted) return;
      state = _parseStatus(raw);
    } catch (e) {
      if (!ref.mounted) return;
      state = state.copyWith(loading: false, error: '$e');
    }
  }

  ChromeCdpStatus _parseStatus(Map<Object?, Object?>? raw) {
    if (raw == null) return state.copyWith(loading: false);
    final rawTabs = raw['tabs'] is List ? raw['tabs'] as List : const [];
    final tabs = <ChromeCdpTab>[
      for (final item in rawTabs)
        if (item is Map)
          ChromeCdpTab(
            id: '${item['id'] ?? ''}',
            title: '${item['title'] ?? ''}',
            url: '${item['url'] ?? ''}',
          ),
    ];
    final err = raw['error'];
    final browser = raw['browser'];
    return ChromeCdpStatus(
      loading: false,
      forwarding: raw['forwarding'] == true,
      port: (raw['port'] as num?)?.toInt() ?? 9222,
      targetSocket: raw['targetSocket'] is String ? raw['targetSocket'] as String : 'chrome_devtools_remote',
      adbPaired: raw['adbPaired'] == true,
      cdpReachable: raw['cdpReachable'] == true,
      browser: browser is String && browser.isNotEmpty ? browser : null,
      tabs: tabs,
      error: err is String && err.isNotEmpty ? err : null,
    );
  }
}

final chromeCdpProvider = NotifierProvider<ChromeCdpController, ChromeCdpStatus>(ChromeCdpController.new);
