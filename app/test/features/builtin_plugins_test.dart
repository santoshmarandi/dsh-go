import 'dart:convert';
import 'dart:io';

import 'package:dsh_app/links/page_links.dart';
import 'package:dsh_app/state/agy_link_state.dart';
import 'package:dsh_app/state/chrome_cdp_state.dart';
import 'package:dsh_app/state/connection_state.dart';
import 'package:dsh_app/ui/features/agy_link_page.dart';
import 'package:dsh_app/ui/features/chrome_cdp_page.dart';
import 'package:dsh_app/ui/features/feature_catalog.dart';
import 'package:dsh_app/ui/settings/index/settings_pages.dart';
import 'package:dsh_client/dsh_client.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

import '../shell/golden_harness.dart' show goldenApp;

class _FakeAgyLink extends AgyLinkController {
  _FakeAgyLink(this._initial);
  final AgyLinkState _initial;
  final List<(String key, Object? value)> configUpdates = [];

  @override
  AgyLinkState build() => _initial;

  @override
  Future<void> refresh({bool quiet = false}) async {}

  @override
  Future<bool> setConfig(String key, Object? value, {bool refreshModels = false}) async {
    configUpdates.add((key, value));
    final snap = state.snapshot;
    if (snap != null && key == 'enabled' && value is bool) {
      state = AgyLinkState(
        supported: true,
        snapshot: AgyStatusSnapshot(
          enabled: value,
          authMode: snap.authMode,
          accounts: snap.accounts,
          catalogModels: snap.catalogModels,
          selectedModels: snap.selectedModels,
        ),
      );
    }
    return true;
  }
}

void main() {
  test('catalog and settings index expose both built-in plugins', () {
    const idleCdp = ChromeCdpStatus();
    expect(idleCdp.port, 9222);

    final items = {
      for (final s in featureSections)
        for (final i in s.items) i.id: i,
    };
    expect(items['chrome-cdp']?.native!(null), isA<ChromeCdpPage>());
    expect(items['agy-link']?.native!(null), isA<AgyLinkPage>());
    expect(pageForId('chrome-cdp', null), isA<ChromeCdpPage>());
    expect(pageForId('agy-link', null), isA<AgyLinkPage>());
    expect(SettingsIndex.pageForLink('chrome-cdp')?.id, SettingsPageId.chromeCdp);
    expect(SettingsIndex.pageForLink('agy-link')?.id, SettingsPageId.agyLink);
  });

  test('AgyStatusSnapshot parses pool, accounts, quotas, keys, and models', () {
    final snap = AgyStatusSnapshot.fromJson({
      'enabled': true,
      'bin': '/data/data/org.chromium.chrome/dsh/agy',
      'version': '0.6.139',
      'authMode': 'google_pool',
      'poolFallbackOrder': 'credits_then_key',
      'poolSelectionPolicy': 'expiry_first',
      'permissionMode': 'skip',
      'transport': 'acp',
      'defaultModel': 'gemini-2.5-pro',
      'pool': {
        'activeAccountIds': {'gemini': 'acc-1'},
        'primaryAccountId': 'acc-1',
        'accounts': [
          {
            'id': 'acc-1',
            'alias': 'Main',
            'email': 'main@example.com',
            'enabled': true,
            'planTier': 'PRO',
            'quotas': {
              'gemini': {'remainingFraction': 0.75, 'weeklyFraction': 0.9},
            },
            'cooldowns': <String, Object?>{},
          },
        ],
      },
      'geminiKeyPool': {
        'activeKeyId': 'k1',
        'keys': [
          {'id': 'k1', 'alias': 'Backup', 'masked': 'AIza***1234', 'enabled': true},
        ],
      },
      'catalogModels': [
        {
          'id': 'gemini-2.5-pro',
          'name': 'Gemini 2.5 Pro',
          'efforts': ['low', 'high'],
        },
      ],
      'selectedModels': ['gemini-2.5-pro'],
      'poolAuth': {'phase': 'idle'},
    });

    expect(snap.enabled, isTrue);
    expect(snap.accounts, hasLength(1));
    expect(snap.accounts.single.displayName, 'Main');
    expect(snap.accounts.single.primary, isTrue);
    expect(snap.accounts.single.quotas['gemini']?.remainingPct, 75);
    expect(snap.accounts.single.quotas['gemini']?.weeklyPct, 90);
    expect(snap.geminiKeys.single.masked, 'AIza***1234');
    expect(snap.geminiKeys.single.active, isTrue);
    expect(snap.catalogModels.single.efforts, ['low', 'high']);
    expect(snap.activeAccountIds['gemini'], 'acc-1');
  });

  test('AgyLinkController reads status and posts config updates over HTTP carrier', () async {
    final prevOverrides = HttpOverrides.current;
    HttpOverrides.global = null;
    addTearDown(() => HttpOverrides.global = prevOverrides);

    final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
    addTearDown(server.close);
    var enabled = true;
    server.listen((req) async {
      if (req.uri.path == '/plugins/agy-link/status') {
        req.response
          ..statusCode = 200
          ..headers.contentType = ContentType.json
          ..write(
            jsonEncode({
              'enabled': enabled,
              'authMode': 'google_pool',
              'pool': {
                'accounts': [
                  {'id': 'a1', 'alias': 'Work', 'enabled': true},
                ],
              },
            }),
          );
        await req.response.close();
        return;
      }
      if (req.uri.path == '/plugins/agy-link/config' && req.method == 'POST') {
        final body = jsonDecode(await utf8.decoder.bind(req).join()) as Map<String, dynamic>;
        if (body['key'] == 'enabled' && body['value'] is bool) {
          enabled = body['value'] as bool;
        }
        req.response
          ..statusCode = 200
          ..headers.contentType = ContentType.json
          ..write(jsonEncode({'ok': true}));
        await req.response.close();
        return;
      }
      if (req.uri.path == '/plugins/agy-link/pool/complete-add' && req.method == 'POST') {
        req.response
          ..statusCode = 400
          ..headers.contentType = ContentType.json
          ..write(jsonEncode({'ok': false, 'phase': 'idle', 'code': 'no_active_flow'}));
        await req.response.close();
        return;
      }
      if (req.uri.path == '/plugins/agy-link/cli/install' && req.method == 'POST') {
        req.response
          ..statusCode = 200
          ..headers.contentType = ContentType.json
          ..write(jsonEncode({'ok': true, 'bin': '/root/.local/bin/agy', 'version': '1.5.25'}));
        await req.response.close();
        return;
      }
      req.response.statusCode = 404;
      await req.response.close();
    });

    final conn = DshConnection(Uri.parse('http://127.0.0.1:${server.port}'));
    addTearDown(conn.close);
    final client = DshClient(conn);
    final container = ProviderContainer(
      overrides: [
        activeConnectionProvider.overrideWithValue(
          AsyncData(HostConnection(client: client, isLocal: true)),
        ),
      ],
    );
    addTearDown(container.dispose);

    await container.read(agyLinkProvider.notifier).refresh();
    expect(container.read(agyLinkProvider).supported, isTrue);
    expect(container.read(agyLinkProvider).snapshot?.accounts.single.alias, 'Work');

    final ok = await container.read(agyLinkProvider.notifier).setConfig('enabled', false);
    expect(ok, isTrue);
    expect(container.read(agyLinkProvider).snapshot?.enabled, isFalse);

    final addOk = await container.read(agyLinkProvider.notifier).completeAddAccount('bad');
    expect(addOk, isFalse);
    expect(container.read(agyLinkProvider).error, 'no_active_flow');

    final installRes = await container.read(agyLinkProvider.notifier).installCli();
    expect(installRes?['ok'], isTrue);
    expect(installRes?['version'], '1.5.25');
  });

  testWidgets(
    'ChromeCdpController and ChromeCdpPage talk to dsh/cdp channel',
    variant: TargetPlatformVariant.only(TargetPlatform.android),
    (tester) async {
      var forwarding = false;
    final messenger = TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger;
    const channel = MethodChannel('dsh/cdp');
    messenger.setMockMethodCallHandler(channel, (call) async {
      switch (call.method) {
        case 'status':
        case 'probe':
          return <String, Object?>{
            'forwarding': forwarding,
            'port': 9222,
            'targetSocket': 'chrome_devtools_remote',
            'adbPaired': true,
            'cdpReachable': forwarding,
            'browser': forwarding ? 'Chrome/131.0' : null,
            'tabs': forwarding
                ? [
                    {'id': 't1', 'title': 'Example Tab', 'url': 'https://example.com'},
                  ]
                : <Object?>[],
          };
        case 'startForward':
          forwarding = true;
          return <String, Object?>{
            'forwarding': true,
            'port': 9222,
            'targetSocket': 'chrome_devtools_remote',
            'adbPaired': true,
            'cdpReachable': true,
            'browser': 'Chrome/131.0',
            'tabs': [
              {'id': 't1', 'title': 'Example Tab', 'url': 'https://example.com'},
            ],
          };
        case 'stopForward':
          forwarding = false;
          return <String, Object?>{'forwarding': false, 'port': 9222, 'adbPaired': true, 'cdpReachable': false};
      }
      return null;
    });
    addTearDown(() => messenger.setMockMethodCallHandler(channel, null));

    await tester.pumpWidget(goldenApp(brightness: Brightness.light, home: const ChromeCdpPage()));
    await tester.pumpAndSettle();

    expect(find.text('Chrome/131.0'), findsNothing);
    await tester.tap(find.text('启动内置 ADB 转发'));
    await tester.pumpAndSettle();

    expect(find.text('Chrome/131.0'), findsOneWidget);
    expect(find.text('Example Tab'), findsOneWidget);
    expect(find.text('停止内置 ADB 转发'), findsOneWidget);
  });

  testWidgets('AgyLinkPage renders account pool and toggles enabled switch', (tester) async {
    final controller = _FakeAgyLink(
      const AgyLinkState(
        supported: true,
        snapshot: AgyStatusSnapshot(
          enabled: true,
          version: '0.6.139',
          authMode: 'google_pool',
          accounts: [
            AgyAccountInfo(
              id: 'acc-1',
              alias: 'Primary Account',
              email: 'primary@example.com',
              primary: true,
              quotas: {'google': AgyFamilyQuota(remainingFraction: 0.85)},
            ),
          ],
          catalogModels: [AgyModelInfo(id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro')],
          selectedModels: ['gemini-2.5-pro'],
        ),
      ),
    );

    await tester.pumpWidget(
      goldenApp(
        brightness: Brightness.light,
        overrides: [agyLinkProvider.overrideWith(() => controller)],
        home: const AgyLinkPage(),
      ),
    );
    await tester.pumpAndSettle();

    expect(find.text('Antigravity'), findsWidgets);
    expect(find.text('安装 Antigravity CLI (agy)'), findsOneWidget);
    expect(find.text('Primary Account'), findsOneWidget);
    expect(find.text('主账号 · G:85%'), findsOneWidget);

    await tester.tap(find.byType(Switch).first);
    await tester.pumpAndSettle();
    expect(controller.configUpdates, contains(('enabled', false)));
  });
}
