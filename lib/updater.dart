import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:crypto/crypto.dart';
import 'package:flutter/services.dart';
import 'package:path_provider/path_provider.dart';

/// رقم التطبيق نفسه. بيزيد لما كود فلاتر يتغير، وساعتها لازم APK جديد.
const kShell = 5;
const _repo = 'starrnightt2030-oss/Kahwety';

/// نفس ملف التحديث من 3 أماكن، عشان لو شبكة قافلة واحد فيهم الباقي يشتغل.
const _manifests = [
  'https://raw.githubusercontent.com/$_repo/live/manifest.json',
  'https://api.github.com/repos/$_repo/contents/manifest.json?ref=live',
  'https://cdn.jsdelivr.net/gh/$_repo@live/manifest.json',
];
const apkUrl = 'https://github.com/starrnightt2030-oss/Kahwety/releases/download/test/kahwety.apk';

class NeedsNewApp implements Exception {}

class _Manifest {
  _Manifest(this.raw)
      : build = raw['build'] as int,
        minShell = raw['minShell'] as int,
        base = raw['base'] as String,
        pack = raw['pack'] as String?,
        files = (raw['files'] as Map<String, dynamic>).map((k, v) => MapEntry(k, (v as List).cast<Object>()));

  factory _Manifest.parse(String s) => _Manifest(jsonDecode(s) as Map<String, dynamic>);

  final Map<String, dynamic> raw;
  final int build, minShell;
  final String base;

  /// رابط اللعبة كلها في ملف واحد، للتحديثات الكبيرة.
  final String? pack;
  final Map<String, List<Object>> files;
}

/// نتيجة آخر محاولة تحديث، وبتتعرض للاعب جوه اللعبة.
enum UpdateState { latest, updated, unreachable }

/// بيخلي ملفات اللعبة على الموبايل زي آخر نسخة، وبينزّل اللي اتغير بس.
class Updater {
  late final Directory _dir;

  File get index => File('${_dir.path}/index.html');
  File get _installed => File('${_dir.path}/manifest.json');

  Future<void> prepare() async {
    _dir = Directory('${(await getApplicationSupportDirectory()).path}/game');
    await _extra();
    final bundled = await rootBundle.loadString('assets/game/manifest.json');
    final mine = _read();
    if (mine != null && mine.build >= _Manifest.parse(bundled).build) return;
    // أول تشغيل، أو APK أحدث من اللي متنزل: ننسخ اللعبة اللي جوه التطبيق.
    for (final name in _Manifest.parse(bundled).files.keys) {
      final data = await rootBundle.load('assets/game/$name');
      await _write(File('${_dir.path}/$name'), data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes));
    }
    await _write(_installed, utf8.encode(bundled));
  }

  /// نسخة خاصة ممكن يكون جواها ملف أصوات صاحبها. النسخة العامة مافيهاش الملف ده.
  Future<void> _extra() async {
    final to = File('${_dir.path}/mykit.js');
    try {
      final data = await rootBundle.load('assets/game/mykit.js');
      if (to.existsSync() && to.lengthSync() == data.lengthInBytes) return;
      await _write(to, data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes));
    } catch (_) {
      // مفيش ملف خاص، وده الطبيعي.
    }
  }

  int get build => _read()?.build ?? 0;

  /// رقم آخر نسخة على السيرفر، أو null لو مفيش سيرفر بيرد.
  Future<int?> latest() async => (await _find())?.build;

  /// بنسأل الأماكن كلها مع بعض وناخد أعلى نسخة. بعد أول رد بنستنى الباقي ثانية ونص بس.
  Future<_Manifest?> _find() {
    final done = Completer<_Manifest?>();
    _Manifest? best;
    var left = _manifests.length;
    void finish() {
      if (!done.isCompleted) done.complete(best);
    }

    for (final url in _manifests) {
      _get('$url${url.contains('?') ? '&' : '?'}t=${DateTime.now().millisecondsSinceEpoch}', const Duration(seconds: 12))
          .then((data) {
        final m = _Manifest.parse(utf8.decode(data));
        if (best == null || m.build > best!.build) best = m;
        Timer(const Duration(milliseconds: 1500), finish);
      }).catchError((Object _) {}).whenComplete(() {
        if (--left == 0) finish();
      });
    }
    return done.future;
  }

  Future<UpdateState> update(void Function(double) progress) async {
    final next = await _find();
    if (next == null) return UpdateState.unreachable;
    if (next.minShell > kShell) throw NeedsNewApp();
    final mine = _read();
    if (mine != null && next.build <= mine.build) return UpdateState.latest;

    final changed = next.files.entries.where((e) => mine?.files[e.key]?.first != e.value.first).toList();
    final total = changed.fold<int>(1, (a, e) => a + (e.value[1] as int));
    final commit = next.base.split('/').lastWhere((x) => x.isNotEmpty);
    final hosts = [next.base, 'https://cdn.jsdelivr.net/gh/$_repo@$commit/'];
    var done = 0;
    progress(0);
    // كله ينزل ويتراجع الأول على جنب، وبعدها يتنقل مرة واحدة، فمفيش نسخة ناقصة.
    // ولو النت قطع، اللي نزل بيفضل والمرة الجاية بنكمّل عليه.
    final fresh = Directory('${_dir.path}.new');
    // تحديث كبير: ملف واحد بدل مئات الملفات. ولو ماكملش بنرجع للملفات واحد واحد.
    final pack = next.pack;
    if (pack != null && changed.length > 25) {
      try {
        await _unpack(pack, {for (final e in changed) e.key: e.value.first}, fresh, progress);
      } catch (_) {}
    }
    for (var i = 0; i < changed.length; i += 6) {
      await Future.wait(changed.skip(i).take(6).map((e) async {
        final want = e.value.first, to = File('${fresh.path}/${e.key}');
        if (!to.existsSync() || sha256.convert(to.readAsBytesSync()).toString() != want) {
          await _write(to, await _file(hosts, e.key, want));
        }
        done += e.value[1] as int;
        progress(done / total);
      }));
    }
    if (_installed.existsSync()) _installed.deleteSync();
    for (final e in changed) {
      final to = File('${_dir.path}/${e.key}')..parent.createSync(recursive: true);
      File('${fresh.path}/${e.key}').renameSync(to.path);
    }
    await _write(_installed, utf8.encode(jsonEncode(next.raw)));
    if (fresh.existsSync()) fresh.deleteSync(recursive: true);
    return UpdateState.updated;
  }

  /// الملف الواحد: طول الفهرس (4 بايت)، وبعده الفهرس JSON، وبعده الملفات ورا بعض.
  Future<void> _unpack(String url, Map<String, Object> want, Directory to, void Function(double) progress) async {
    final data = await _get(url, const Duration(minutes: 6), onData: (got, all) {
      if (all > 0) progress((got / all).clamp(0, 1).toDouble());
    });
    final bytes = Uint8List.fromList(data);
    final n = ByteData.sublistView(bytes, 0, 4).getUint32(0);
    final list = jsonDecode(utf8.decode(Uint8List.sublistView(bytes, 4, 4 + n))) as List<dynamic>;
    var at = 4 + n;
    for (final e in list) {
      final name = (e as List<dynamic>)[0] as String, size = e[1] as int;
      final part = Uint8List.sublistView(bytes, at, at + size);
      at += size;
      if (want.containsKey(name) && sha256.convert(part).toString() == want[name]) {
        await _write(File('${to.path}/$name'), part);
      }
    }
  }

  /// بيجرّب المكانين 3 مرات، وبيبدأ المرة الجاية باللي رد آخر مرة.
  Future<List<int>> _file(List<String> hosts, String name, Object want) async {
    final path = name.split('/').map(Uri.encodeComponent).join('/');
    Object? last;
    for (var k = 0; k < 3 * hosts.length; k++) {
      final host = hosts.first;
      try {
        final data = await _get('$host$path', const Duration(seconds: 40));
        if (sha256.convert(data).toString() == want) return data;
        last = const FormatException('file does not match');
      } catch (e) {
        last = e;
        await Future<void>.delayed(Duration(milliseconds: 400 * (k + 1)));
      }
      if (hosts.first == host) hosts.add(hosts.removeAt(0));
    }
    throw HttpException('$last');
  }

  _Manifest? _read() {
    try {
      return _Manifest.parse(_installed.readAsStringSync());
    } catch (_) {
      return null;
    }
  }

  Future<void> _write(File f, List<int> data) async {
    await f.parent.create(recursive: true);
    await f.writeAsBytes(data, flush: true);
  }

  final HttpClient _client = HttpClient()
    ..connectionTimeout = const Duration(seconds: 12)
    ..maxConnectionsPerHost = 6;

  Future<List<int>> _get(String url, Duration limit, {void Function(int got, int all)? onData}) async {
    return () async {
        final req = await _client.getUrl(Uri.parse(url));
        req.headers.set(HttpHeaders.userAgentHeader, 'kahwety');
        if (url.contains('api.github.com')) req.headers.set(HttpHeaders.acceptHeader, 'application/vnd.github.raw+json');
        final res = await req.close();
        if (res.statusCode != 200) {
          await res.drain<void>();
          throw HttpException('${res.statusCode}');
        }
        final out = BytesBuilder(copy: false);
        await for (final b in res.timeout(const Duration(seconds: 30))) {
          out.add(b);
          onData?.call(out.length, res.contentLength);
        }
        return out.takeBytes();
      }()
        .timeout(limit);
  }
}
