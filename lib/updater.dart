import 'dart:convert';
import 'dart:io';

import 'package:crypto/crypto.dart';
import 'package:flutter/services.dart';
import 'package:path_provider/path_provider.dart';

/// رقم التطبيق نفسه. بيزيد لما كود فلاتر يتغير، وساعتها لازم APK جديد.
const kShell = 2;
const _live = 'https://raw.githubusercontent.com/starrnightt2030-oss/Kahwety/live/manifest.json';
const apkUrl = 'https://github.com/starrnightt2030-oss/Kahwety/releases/download/test/kahwety.apk';

class NeedsNewApp implements Exception {}

class _Manifest {
  _Manifest(this.raw)
      : build = raw['build'] as int,
        minShell = raw['minShell'] as int,
        base = raw['base'] as String,
        files = (raw['files'] as Map<String, dynamic>).map((k, v) => MapEntry(k, (v as List).cast<Object>()));

  factory _Manifest.parse(String s) => _Manifest(jsonDecode(s) as Map<String, dynamic>);

  final Map<String, dynamic> raw;
  final int build, minShell;
  final String base;
  final Map<String, List<Object>> files;
}

/// بيخلي ملفات اللعبة على الموبايل زي آخر نسخة، وبينزّل اللي اتغير بس.
class Updater {
  late final Directory _dir;

  File get index => File('${_dir.path}/index.html');
  File get _installed => File('${_dir.path}/manifest.json');

  Future<void> prepare() async {
    _dir = Directory('${(await getApplicationSupportDirectory()).path}/game');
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

  /// بترجع true لو نزل تحديث. من غير نت بترجع false واللعبة تفتح باللي عندها.
  Future<bool> update(void Function(double) progress) async {
    final _Manifest next;
    final String text;
    try {
      text = utf8.decode(await _get('$_live?t=${DateTime.now().millisecondsSinceEpoch}', const Duration(seconds: 7)));
      next = _Manifest.parse(text);
    } catch (_) {
      return false;
    }
    if (next.minShell > kShell) throw NeedsNewApp();
    final mine = _read();
    if (mine != null && next.build <= mine.build) return false;

    final changed = next.files.entries.where((e) => mine?.files[e.key]?.first != e.value.first).toList();
    final total = changed.fold<int>(1, (a, e) => a + (e.value[1] as int));
    var done = 0;
    progress(0);
    final fresh = Directory('${_dir.path}.new');
    if (fresh.existsSync()) fresh.deleteSync(recursive: true);
    // كله ينزل ويتراجع الأول على جنب، وبعدها يتنقل مرة واحدة، فمفيش نسخة ناقصة.
    for (var i = 0; i < changed.length; i += 4) {
      await Future.wait(changed.skip(i).take(4).map((e) async {
        final path = e.key.split('/').map(Uri.encodeComponent).join('/');
        final data = await _get('${next.base}$path', const Duration(seconds: 40));
        if (sha256.convert(data).toString() != e.value.first) throw const FormatException('file does not match');
        await _write(File('${fresh.path}/${e.key}'), data);
        done += data.length;
        progress(done / total);
      }));
    }
    if (_installed.existsSync()) _installed.deleteSync();
    for (final e in changed) {
      final to = File('${_dir.path}/${e.key}')..parent.createSync(recursive: true);
      File('${fresh.path}/${e.key}').renameSync(to.path);
    }
    await _write(_installed, utf8.encode(text));
    if (fresh.existsSync()) fresh.deleteSync(recursive: true);
    return true;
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

  Future<List<int>> _get(String url, Duration limit) async {
    final client = HttpClient()..connectionTimeout = const Duration(seconds: 7);
    try {
      return await () async {
        final res = await (await client.getUrl(Uri.parse(url))).close();
        if (res.statusCode != 200) throw HttpException('${res.statusCode}');
        return res.fold<List<int>>(<int>[], (a, b) => a..addAll(b));
      }()
          .timeout(limit);
    } finally {
      client.close(force: true);
    }
  }
}
