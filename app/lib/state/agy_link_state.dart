import 'dart:async';
import 'dart:convert';

import 'package:dsh_client/dsh_client.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'connection_state.dart';
import 'models_state.dart';

@immutable
class AgyFamilyQuota {
  const AgyFamilyQuota({
    this.remainingFraction,
    this.resetTime,
    this.weeklyFraction,
    this.weeklyResetTime,
  });

  final double? remainingFraction;
  final String? resetTime;
  final double? weeklyFraction;
  final String? weeklyResetTime;

  int? get remainingPct => remainingFraction == null ? null : (remainingFraction! * 100).round().clamp(0, 100);
  int? get weeklyPct => weeklyFraction == null ? null : (weeklyFraction! * 100).round().clamp(0, 100);

  static AgyFamilyQuota? fromJson(Object? raw) {
    if (raw is! Map) return null;
    double? numOpt(Object? v) => v is num ? v.toDouble() : null;
    String? strOpt(Object? v) => v is String && v.isNotEmpty ? v : null;
    return AgyFamilyQuota(
      remainingFraction: numOpt(raw['remainingFraction']),
      resetTime: strOpt(raw['resetTime']),
      weeklyFraction: numOpt(raw['weeklyFraction']),
      weeklyResetTime: strOpt(raw['weeklyResetTime']),
    );
  }
}

@immutable
class AgyAccountInfo {
  const AgyAccountInfo({
    required this.id,
    required this.alias,
    this.email = '',
    this.enabled = true,
    this.primary = false,
    this.planTier = '',
    this.authError = '',
    this.proxyUrl = '',
    this.quotas = const {},
    this.cooldownReasons = const {},
  });

  final String id;
  final String alias;
  final String email;
  final bool enabled;
  final bool primary;
  final String planTier;
  final String authError;
  final String proxyUrl;
  final Map<String, AgyFamilyQuota> quotas;
  final Map<String, String> cooldownReasons;

  String get displayName => alias.trim().isNotEmpty ? alias.trim() : (email.trim().isNotEmpty ? email.trim() : id);
}

@immutable
class AgyGeminiKeyInfo {
  const AgyGeminiKeyInfo({
    required this.id,
    required this.alias,
    required this.masked,
    this.enabled = true,
    this.active = false,
    this.baseUrl = '',
  });

  final String id;
  final String alias;
  final String masked;
  final bool enabled;
  final bool active;
  final String baseUrl;
}

@immutable
class AgyModelInfo {
  const AgyModelInfo({required this.id, required this.name, this.efforts = const []});

  final String id;
  final String name;
  final List<String> efforts;
}

@immutable
class AgyPoolAuthStatus {
  const AgyPoolAuthStatus({this.phase = 'idle', this.url, this.error});

  final String phase;
  final String? url;
  final String? error;
}

@immutable
class AgyStatusSnapshot {
  const AgyStatusSnapshot({
    this.enabled = true,
    this.bin,
    this.version,
    this.dormantReason,
    this.authMode = 'google_pool',
    this.poolFallbackOrder = 'credits_then_key',
    this.poolSelectionPolicy = 'expiry_first',
    this.permissionMode = 'skip',
    this.transport = 'acp',
    this.defaultModel = '',
    this.defaultEffort = '',
    this.geminiBaseUrl = '',
    this.geminiKeys = const [],
    this.accounts = const [],
    this.activeAccountIds = const {},
    this.primaryAccountId,
    this.catalogModels = const [],
    this.selectedModels = const [],
    this.hiddenModels = const [],
    this.poolWideCatalog = false,
    this.showHeaderBadge = true,
    this.showTranslateAction = true,
    this.showOrchestration = true,
    this.orchestratorPlannerModel = '',
    this.orchestratorExecutorModel = '',
    this.btwEnabled = true,
    this.tslEnabled = true,
    this.autoTranslate = false,
    this.translateDisplay = 'card',
    this.translateTargetLanguage = '',
    this.slashCommandsEnabled = true,
    this.imageTool = true,
    this.askTool = true,
    this.mcpBridge = true,
    this.syncAccountCustomizations = false,
    this.autoWarmup = false,
    this.quotaRefreshAll = false,
    this.warmupRunning = false,
    this.poolAuth = const AgyPoolAuthStatus(),
  });

  final bool enabled;
  final String? bin;
  final String? version;
  final String? dormantReason;
  final String authMode;
  final String poolFallbackOrder;
  final String poolSelectionPolicy;
  final String permissionMode;
  final String transport;
  final String defaultModel;
  final String defaultEffort;
  final String geminiBaseUrl;
  final List<AgyGeminiKeyInfo> geminiKeys;
  final List<AgyAccountInfo> accounts;
  final Map<String, String> activeAccountIds;
  final String? primaryAccountId;
  final List<AgyModelInfo> catalogModels;
  final List<String> selectedModels;
  final List<String> hiddenModels;
  final bool poolWideCatalog;
  final bool showHeaderBadge;
  final bool showTranslateAction;
  final bool showOrchestration;
  final String orchestratorPlannerModel;
  final String orchestratorExecutorModel;
  final bool btwEnabled;
  final bool tslEnabled;
  final bool autoTranslate;
  final String translateDisplay;
  final String translateTargetLanguage;
  final bool slashCommandsEnabled;
  final bool imageTool;
  final bool askTool;
  final bool mcpBridge;
  final bool syncAccountCustomizations;
  final bool autoWarmup;
  final bool quotaRefreshAll;
  final bool warmupRunning;
  final AgyPoolAuthStatus poolAuth;

  bool get ready =>
      enabled &&
      (authMode == 'gemini_api_key' ? geminiKeys.any((k) => k.enabled) : (dormantReason == null && accounts.any((a) => a.enabled)));

  static AgyStatusSnapshot fromJson(Map<String, dynamic> json) {
    String str(String k, [String d = '']) => json[k] is String ? json[k] as String : d;
    String? strOpt(String k) => json[k] is String && (json[k] as String).isNotEmpty ? json[k] as String : null;
    bool flag(String k, bool d) => json[k] is bool ? json[k] as bool : d;
    List<String> strList(String k) =>
        json[k] is List ? [for (final v in json[k] as List) if (v is String) v] : const [];

    final poolMap = json['pool'] is Map ? json['pool'] as Map : const {};
    final primaryId = poolMap['primaryAccountId'] is String ? poolMap['primaryAccountId'] as String : null;
    final activeMap = <String, String>{};
    if (poolMap['activeAccountIds'] is Map) {
      for (final entry in (poolMap['activeAccountIds'] as Map).entries) {
        if (entry.key is String && entry.value is String) {
          activeMap[entry.key as String] = entry.value as String;
        }
      }
    }

    final accounts = <AgyAccountInfo>[];
    if (poolMap['accounts'] is List) {
      for (final item in poolMap['accounts'] as List) {
        if (item is! Map) continue;
        final id = '${item['id'] ?? ''}';
        if (id.isEmpty) continue;
        final quotas = <String, AgyFamilyQuota>{};
        if (item['quotas'] is Map) {
          for (final q in (item['quotas'] as Map).entries) {
            final parsed = AgyFamilyQuota.fromJson(q.value);
            if (q.key is String && parsed != null) quotas[q.key as String] = parsed;
          }
        }
        final cooldowns = <String, String>{};
        if (item['cooldowns'] is Map) {
          for (final c in (item['cooldowns'] as Map).entries) {
            if (c.key is String && c.value is Map) {
              final until = ((c.value as Map)['cooldownUntil'] as num?)?.toInt() ?? 0;
              if (until > DateTime.now().millisecondsSinceEpoch) {
                cooldowns[c.key as String] = '${(c.value as Map)['reason'] ?? 'Cooldown'}';
              }
            }
          }
        }
        accounts.add(
          AgyAccountInfo(
            id: id,
            alias: '${item['alias'] ?? ''}',
            email: '${item['email'] ?? ''}',
            enabled: item['enabled'] != false,
            primary: primaryId == id,
            planTier: '${item['planTier'] ?? ''}',
            authError: '${item['authError'] ?? ''}',
            proxyUrl: '${item['proxyUrl'] ?? ''}',
            quotas: quotas,
            cooldownReasons: cooldowns,
          ),
        );
      }
    }

    final keyPool = json['geminiKeyPool'] is Map ? json['geminiKeyPool'] as Map : const {};
    final activeKeyId = keyPool['activeKeyId'] ?? keyPool['resolvedActiveKeyId'];
    final geminiKeys = <AgyGeminiKeyInfo>[];
    if (keyPool['keys'] is List) {
      for (final k in keyPool['keys'] as List) {
        if (k is! Map) continue;
        final id = '${k['id'] ?? ''}';
        if (id.isEmpty) continue;
        geminiKeys.add(
          AgyGeminiKeyInfo(
            id: id,
            alias: '${k['alias'] ?? id}',
            masked: '${k['masked'] ?? ''}',
            enabled: k['enabled'] != false,
            active: id == activeKeyId,
            baseUrl: '${k['baseUrl'] ?? ''}',
          ),
        );
      }
    }

    final models = <AgyModelInfo>[];
    if (json['catalogModels'] is List) {
      for (final m in json['catalogModels'] as List) {
        if (m is! Map) continue;
        final id = '${m['id'] ?? ''}';
        if (id.isEmpty) continue;
        models.add(
          AgyModelInfo(
            id: id,
            name: '${m['name'] ?? id}',
            efforts: m['efforts'] is List ? [for (final e in m['efforts'] as List) if (e is String) e] : const [],
          ),
        );
      }
    }

    final poolAuthMap = json['poolAuth'] is Map ? json['poolAuth'] as Map : const {};
    final warmupMap = json['warmupState'] is Map ? json['warmupState'] as Map : const {};

    return AgyStatusSnapshot(
      enabled: flag('enabled', true),
      bin: strOpt('bin'),
      version: strOpt('version'),
      dormantReason: strOpt('dormantReason'),
      authMode: str('authMode', 'google_pool'),
      poolFallbackOrder: str('poolFallbackOrder', 'credits_then_key'),
      poolSelectionPolicy: str('poolSelectionPolicy', 'expiry_first'),
      permissionMode: str('permissionMode', 'skip'),
      transport: str('transport', 'acp'),
      defaultModel: str('defaultModel'),
      defaultEffort: str('defaultEffort'),
      geminiBaseUrl: str('geminiBaseUrl'),
      geminiKeys: geminiKeys,
      accounts: accounts,
      activeAccountIds: activeMap,
      primaryAccountId: primaryId,
      catalogModels: models,
      selectedModels: strList('selectedModels'),
      hiddenModels: strList('hiddenModels'),
      poolWideCatalog: flag('poolWideCatalog', false),
      showHeaderBadge: flag('showHeaderBadge', true),
      showTranslateAction: flag('showTranslateAction', true),
      showOrchestration: flag('showOrchestration', true),
      orchestratorPlannerModel: str('orchestratorPlannerModel'),
      orchestratorExecutorModel: str('orchestratorExecutorModel'),
      btwEnabled: flag('btwEnabled', true),
      tslEnabled: flag('tslEnabled', true),
      autoTranslate: flag('autoTranslate', false),
      translateDisplay: str('translateDisplay', 'card'),
      translateTargetLanguage: str('translateTargetLanguage'),
      slashCommandsEnabled: flag('slashCommandsEnabled', true),
      imageTool: flag('imageTool', true),
      askTool: flag('askTool', true),
      mcpBridge: flag('mcpBridge', true),
      syncAccountCustomizations: flag('syncAccountCustomizations', false),
      autoWarmup: flag('autoWarmup', false),
      quotaRefreshAll: flag('quotaRefreshAll', false),
      warmupRunning: warmupMap['running'] == true,
      poolAuth: AgyPoolAuthStatus(
        phase: poolAuthMap['phase'] is String ? poolAuthMap['phase'] as String : 'idle',
        url: poolAuthMap['url'] is String ? poolAuthMap['url'] as String : null,
        error: poolAuthMap['error'] is String ? poolAuthMap['error'] as String : null,
      ),
    );
  }
}

@immutable
class AgyLinkState {
  const AgyLinkState({
    this.loading = false,
    this.busy = false,
    this.supported = true,
    this.snapshot,
    this.error,
  });

  final bool loading;
  final bool busy;
  final bool supported;
  final AgyStatusSnapshot? snapshot;
  final String? error;

  AgyLinkState copyWith({
    bool? loading,
    bool? busy,
    bool? supported,
    AgyStatusSnapshot? snapshot,
    bool clearSnapshot = false,
    String? error,
    bool clearError = false,
  }) => AgyLinkState(
    loading: loading ?? this.loading,
    busy: busy ?? this.busy,
    supported: supported ?? this.supported,
    snapshot: clearSnapshot ? null : (snapshot ?? this.snapshot),
    error: clearError ? null : (error ?? this.error),
  );
}

class AgyLinkController extends Notifier<AgyLinkState> {
  @override
  AgyLinkState build() {
    final client = ref.watch(activeConnectionProvider.select((c) => c.value?.client));
    if (client != null) {
      unawaited(Future.microtask(refresh));
    }
    return const AgyLinkState();
  }

  DshConnection? _httpConn() {
    final client = ref.read(activeConnectionProvider).value?.client;
    final carrier = client?.carrier;
    if (carrier is DshHttpCarrier) return carrier.connection;
    return null;
  }

  Future<void> refresh({bool quiet = false}) async {
    final conn = _httpConn();
    if (conn == null) {
      state = const AgyLinkState(supported: false);
      return;
    }
    if (!quiet) {
      state = state.copyWith(loading: true, clearError: true);
    }
    try {
      final res = await conn.get('/plugins/agy-link/status', timeout: const Duration(seconds: 8));
      if (!ref.mounted) return;
      if (res.statusCode == 404) {
        state = const AgyLinkState(loading: false, supported: false);
        return;
      }
      if (res.statusCode < 200 || res.statusCode >= 300) {
        state = state.copyWith(loading: false, error: 'HTTP ${res.statusCode}');
        return;
      }
      final body = jsonDecode(res.text);
      if (body is! Map<String, dynamic>) {
        state = state.copyWith(loading: false, error: 'Invalid status payload');
        return;
      }
      state = AgyLinkState(
        loading: false,
        busy: state.busy,
        supported: true,
        snapshot: AgyStatusSnapshot.fromJson(body),
      );
    } catch (e) {
      if (!ref.mounted) return;
      state = state.copyWith(loading: false, error: '$e');
    }
  }

  Future<Map<String, dynamic>?> _post(String path, Map<String, Object?> payload, {bool refreshModels = false}) async {
    final conn = _httpConn();
    if (conn == null) return null;
    state = state.copyWith(busy: true, clearError: true);
    try {
      final res = await conn.postJson(path, payload, timeout: const Duration(seconds: 20));
      if (!ref.mounted) return null;
      final decoded = res.text.trim().isNotEmpty ? jsonDecode(res.text) : <String, dynamic>{};
      final map = decoded is Map<String, dynamic> ? decoded : <String, dynamic>{};
      if (res.statusCode < 200 || res.statusCode >= 300 || map['ok'] == false) {
        final msg = map['error']?.toString() ?? map['code']?.toString() ?? 'Request failed (HTTP ${res.statusCode})';
        state = state.copyWith(busy: false, error: msg);
        return map;
      }
      await refresh(quiet: true);
      if (refreshModels) {
        ref.invalidate(modelCatalogProvider);
      }
      if (ref.mounted) state = state.copyWith(busy: false);
      return map;
    } catch (e) {
      if (!ref.mounted) return null;
      state = state.copyWith(busy: false, error: '$e');
      return null;
    }
  }

  Future<bool> setConfig(String key, Object? value, {bool refreshModels = false}) async {
    final res = await _post('/plugins/agy-link/config', {'key': key, 'value': value}, refreshModels: refreshModels);
    return res != null && res['error'] == null;
  }

  Future<String?> beginAddAccount({String? alias, String? accountId, String? proxyUrl}) async {
    final res = await _post('/plugins/agy-link/pool/begin-add', {
      'alias': ?alias,
      'accountId': ?accountId,
      'proxyUrl': ?proxyUrl,
    });
    return res?['url'] as String?;
  }

  Future<bool> completeAddAccount(String code) async {
    final res = await _post('/plugins/agy-link/pool/complete-add', {'code': code}, refreshModels: true);
    return res?['ok'] == true;
  }

  Future<void> cancelAddAccount() async {
    await _post('/plugins/agy-link/pool/cancel-add', const {});
  }

  Future<bool> importRefreshToken(String token, {String? alias, String? proxyUrl}) async {
    final res = await _post('/plugins/agy-link/pool/import', {
      'token': token,
      'alias': ?alias,
      'proxyUrl': ?proxyUrl,
    }, refreshModels: true);
    return res?['ok'] == true;
  }

  Future<void> setAccountEnabled(String id, bool enabled) =>
      _post('/plugins/agy-link/pool/enable', {'id': id, 'enabled': enabled}, refreshModels: true);

  Future<void> setPrimaryAccount(String id) =>
      _post('/plugins/agy-link/pool/primary', {'id': id}, refreshModels: true);

  Future<void> setActiveAccount(String id, {String family = 'google'}) =>
      _post('/plugins/agy-link/pool/set-active', {'id': id, 'family': family}, refreshModels: true);

  Future<void> setAccountAlias(String id, String alias) =>
      _post('/plugins/agy-link/pool/alias', {'id': id, 'alias': alias});

  Future<void> setAccountProxy(String id, String proxyUrl) =>
      _post('/plugins/agy-link/pool/proxy', {'id': id, 'proxyUrl': proxyUrl});

  Future<void> removeAccount(String id) =>
      _post('/plugins/agy-link/pool/remove', {'id': id}, refreshModels: true);

  Future<void> clearCooldown({String? id, String? family}) =>
      _post('/plugins/agy-link/pool/clear-cooldown', {'id': ?id, 'family': ?family}, refreshModels: true);

  Future<void> refreshQuota({String? id}) =>
      _post('/plugins/agy-link/pool/refresh-quota', {'id': ?id});

  Future<void> warmup({String? id, bool all = false, bool force = true}) =>
      _post('/plugins/agy-link/pool/warmup', {
        'id': ?id,
        if (id == null && all) 'all': true,
        'force': force,
      });

  Future<bool> geminiKeyAction(String action, Map<String, Object?> payload) async {
    final res = await _post('/plugins/agy-link/config/gemini-key', {'action': action, ...payload}, refreshModels: true);
    return res != null && res['error'] == null;
  }

  Future<bool> setLegacyGeminiKey({String? apiKey, String? baseUrl, String? authMode, bool clear = false}) async {
    final res = await _post('/plugins/agy-link/config/gemini-key', {
      'apiKey': ?apiKey,
      'baseUrl': ?baseUrl,
      'authMode': ?authMode,
      if (clear) 'clear': true,
    }, refreshModels: true);
    return res != null && res['error'] == null;
  }

  Future<Map<String, dynamic>?> syncEcosystem() => _post('/plugins/agy-link/ecosystem/sync', const {});

  Future<Map<String, dynamic>?> installCli() async {
    final conn = _httpConn();
    if (conn == null) return null;
    state = state.copyWith(busy: true, clearError: true);
    try {
      final res = await conn.postJson('/plugins/agy-link/cli/install', const {}, timeout: const Duration(minutes: 5));
      if (!ref.mounted) return null;
      final decoded = res.text.trim().isNotEmpty ? jsonDecode(res.text) : <String, dynamic>{};
      final map = decoded is Map<String, dynamic> ? decoded : <String, dynamic>{};
      if (res.statusCode < 200 || res.statusCode >= 300 || map['ok'] == false) {
        final msg = map['error']?.toString() ?? map['code']?.toString() ?? 'Install failed (HTTP ${res.statusCode})';
        state = state.copyWith(busy: false, error: msg);
        return map;
      }
      await refresh(quiet: true);
      ref.invalidate(modelCatalogProvider);
      if (ref.mounted) state = state.copyWith(busy: false);
      return map;
    } catch (e) {
      if (!ref.mounted) return null;
      state = state.copyWith(busy: false, error: '$e');
      return null;
    }
  }
}

final agyLinkProvider = NotifierProvider<AgyLinkController, AgyLinkState>(AgyLinkController.new);
