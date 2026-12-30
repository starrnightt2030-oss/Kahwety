import 'dart:async';
import 'dart:convert';

import 'package:file_selector/file_selector.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';

import 'prayer_alerts.dart';
import 'updater.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await SystemChrome.setPreferredOrientations([DeviceOrientation.portraitUp]);
  await SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);
  runApp(const KahwetyApp());
}

class KahwetyApp extends StatelessWidget {
  const KahwetyApp({super.key});

  @override
  Widget build(BuildContext context) => const MaterialApp(
        title: 'حكاوي القهاوي',
        debugShowCheckedModeBanner: false,
        home: Directionality(textDirection: TextDirection.rtl, child: StartPage()),
      );
}

const _ground = Color(0xFF0F3637);
const _gold = Color(0xFFF3BF4A);

/// أول شاشة: بتتأكد إن اللعبة على آخر تحديث قبل ما تفتح.
class StartPage extends StatefulWidget {
  const StartPage({super.key});

  @override
  State<StartPage> createState() => _StartPageState();
}

class _StartPageState extends State<StartPage> {
  final _updater = Updater();
  bool _prepared = false;
  double? _progress;
  String _text = 'بنفتح القهوة..';
  String? _button;
  VoidCallback? _action;
  bool _skip = false;

  @override
  void initState() {
    super.initState();
    _run();
  }

  Future<void> _run() async {
    setState(() {
      _text = 'بنفتح القهوة..';
      _button = null;
      _skip = false;
      _progress = null;
    });
    try {
      if (!_prepared) {
        await _updater.prepare();
        _prepared = true;
      }
      final state = await _updater.update((p) {
        if (!mounted) return;
        setState(() {
          _progress = p;
          _text = 'تحديث جديد بينزل.. ${(p * 100).round()}%';
        });
      });
      await _open(state);
    } on NeedsNewApp {
      _ask('فيه نسخة جديدة من التطبيق نفسه. نزّلها وتقدّمك هيفضل زي ما هو.', 'نزّل النسخة الجديدة',
          () => launchUrl(Uri.parse(apkUrl), mode: LaunchMode.externalApplication));
    } catch (_) {
      if (!_prepared) {
        _ask('حصلت مشكلة وإحنا بنفتح القهوة. جرّب تاني.', 'جرّب تاني', _run);
        return;
      }
      _ask('النت وقف والتحديث لسه بيكمل. العب دلوقتي، والتحديث هيكمّل من مكان ما وقف.', 'العب دلوقتي',
          () => _open(UpdateState.unreachable));
      setState(() => _skip = true);
    }
  }

  Future<void> _open(UpdateState state) async {
    if (!mounted) return;
    await Navigator.of(context).pushReplacement(PageRouteBuilder<void>(
      pageBuilder: (_, __, ___) => GamePage(updater: _updater, state: state),
      transitionDuration: Duration.zero,
    ));
  }

  void _ask(String text, String button, VoidCallback action) {
    if (!mounted) return;
    setState(() {
      _text = text;
      _button = button;
      _action = action;
      _progress = null;
    });
  }

  @override
  Widget build(BuildContext context) => Scaffold(
        backgroundColor: _ground,
        body: Center(
          child: Padding(
            padding: const EdgeInsets.all(32),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Image.asset('assets/game/a/hm_title.png', width: 280),
              const SizedBox(height: 36),
              Text(_text,
                  textAlign: TextAlign.center,
                  style: const TextStyle(color: Color(0xFFFFF3DA), fontSize: 18, height: 1.6)),
              const SizedBox(height: 20),
              if (_button == null)
                ClipRRect(
                  borderRadius: BorderRadius.circular(8),
                  child: LinearProgressIndicator(
                      value: _progress, minHeight: 12, color: _gold, backgroundColor: const Color(0xFF092829)),
                )
              else
                FilledButton(
                  style: FilledButton.styleFrom(
                      backgroundColor: const Color(0xFFD1452F), minimumSize: const Size(220, 56)),
                  onPressed: _action,
                  child: Text(_button!, style: const TextStyle(fontSize: 18)),
                ),
              if (_skip)
                TextButton(
                  onPressed: _run,
                  child: const Text('كمّل التحديث', style: TextStyle(color: _gold, fontSize: 17)),
                ),
            ]),
          ),
        ),
      );
}

/// اللعبة نفسها صفحات محلية، وبتتعرض هنا من غير نت.
class GamePage extends StatefulWidget {
  const GamePage({super.key, required this.updater, required this.state});

  final Updater updater;
  final UpdateState state;

  @override
  State<GamePage> createState() => _GamePageState();
}

class _GamePageState extends State<GamePage> with WidgetsBindingObserver {
  final _alerts = PrayerAlerts();
  late final WebViewController _web;
  bool _ready = false;

  // الراديو اللايف: صفحة البث الرسمية بتاعة ماسبيرو، بتتفتح فوق اللعبة وممكن تتصغّر وتفضل شغالة.
  WebViewController? _radio;
  String _radioName = '';
  bool _radioOpen = false;

  // صفحات البث الرسمية بس. أي لينك تاني مابيتفتحش جوه التطبيق.
  static const _stations = [
    'maspero.eg', '9090.fm', '95-fm.com', 'radiohits882.com', 'nilefm.com', 'youtube.com', //
  ];
  static bool _allowed(String host) => _stations.any((s) => host == s || host.endsWith('.$s'));

  /// روابط التواصل بتفتح في واتساب أو فيسبوك، والدومينات دي بس هي المسموحة.
  void _openOut(String url) {
    final u = Uri.tryParse(url);
    if (u == null || u.scheme != 'https') return;
    const ok = ['wa.me', 'facebook.com', 'www.facebook.com', 'm.facebook.com', 'fb.com'];
    if (ok.contains(u.host)) launchUrl(u, mode: LaunchMode.externalApplication);
  }

  void _radioMessage(String message) {
    if (message == 'stop') return _closeRadio();
    final data = jsonDecode(message) as Map<String, dynamic>;
    final uri = Uri.parse(data['url'] as String);
    if (uri.scheme != 'https' || !_allowed(uri.host)) return;
    final radio = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(Colors.white)
      ..setNavigationDelegate(NavigationDelegate(
        onNavigationRequest: (r) =>
            !r.isMainFrame || _allowed(Uri.tryParse(r.url)?.host ?? '')
                ? NavigationDecision.navigate
                : NavigationDecision.prevent,
      ));
    final platform = radio.platform;
    if (platform is AndroidWebViewController) platform.setMediaPlaybackRequiresUserGesture(false);
    radio.loadRequest(uri);
    setState(() {
      _radio = radio;
      _radioName = data['name'] as String? ?? '';
      _radioOpen = true;
    });
    _web.runJavaScript('window.__live && __live(true)');
  }

  void _closeRadio() {
    _radio?.loadRequest(Uri.parse('about:blank'));
    setState(() {
      _radio = null;
      _radioOpen = false;
    });
    _web.runJavaScript('window.__live && __live(false)');
  }

  Future<List<String>> _pickSongs(FileSelectorParams params) async {
    final files = await openFiles(acceptedTypeGroups: const [
      XTypeGroup(label: 'audio', mimeTypes: ['audio/*'], extensions: ['mp3', 'm4a', 'ogg', 'wav']),
    ]);
    return [for (final f in files) Uri.file(f.path).toString()];
  }

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _web = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(_ground)
      ..enableZoom(false)
      ..setNavigationDelegate(NavigationDelegate(
        onPageFinished: (url) {
          if (!url.startsWith('file:')) return;
          if (mounted) setState(() => _ready = true);
          _tell(widget.state.name, widget.updater.build);
        },
        // اللعبة محلية بالكامل، فأي لينك خارجي مايتفتحش جواها.
        onNavigationRequest: (r) => r.url.startsWith('file:') || r.url == 'about:blank' || r.url.startsWith('data:')
            ? NavigationDecision.navigate
            : NavigationDecision.prevent,
      ))
      ..addJavaScriptChannel('Kahwety', onMessageReceived: (m) => _alerts.schedule(m.message))
      ..addJavaScriptChannel('KahwetyUpdate', onMessageReceived: (m) => m.message == 'go' ? _restart() : _check(asked: true))
      ..addJavaScriptChannel('KahwetyOpen', onMessageReceived: (m) => _openOut(m.message))
      ..addJavaScriptChannel('KahwetyRadio2', onMessageReceived: (m) => _radioMessage(m.message));
    final platform = _web.platform;
    if (platform is AndroidWebViewController) {
      platform.setMediaPlaybackRequiresUserGesture(false);
      platform.setTextZoom(100);
      platform.setOnShowFileSelector(_pickSongs);
    }
    // الصفحة ليها نفس الاسم كل مرة، فبنمسح الكاش عشان النسخة الجديدة هي اللي تفتح.
    _web.clearCache().whenComplete(() => _web.loadFile(widget.updater.index.path));
    _checks = Timer.periodic(const Duration(minutes: 10), (_) => _check());
  }

  Timer? _checks;
  DateTime _last = DateTime.now();

  void _tell(String state, int build) => _web.runJavaScript("window.__upd && __upd('$state', $build)");

  /// اللعبة ممكن تفضل مفتوحة أيام، فبندوّر على الجديد كل ما ترجعلها وكل 10 دقايق.
  Future<void> _check({bool asked = false}) async {
    if (!_ready || (!asked && DateTime.now().difference(_last) < const Duration(minutes: 2))) return;
    _last = DateTime.now();
    final now = await widget.updater.latest();
    if (!mounted) return;
    if (now != null && now > widget.updater.build) {
      _tell('available', now);
    } else if (asked) {
      _tell(now == null ? 'unreachable' : 'latest', widget.updater.build);
    }
  }

  Future<void> _restart() async {
    await _web.loadHtmlString('<body style="background:#0F3637"></body>');
    if (!mounted) return;
    await Navigator.of(context).pushReplacement(PageRouteBuilder<void>(
      pageBuilder: (_, __, ___) => const Directionality(textDirection: TextDirection.rtl, child: StartPage()),
      transitionDuration: Duration.zero,
    ));
  }

  @override
  void dispose() {
    _checks?.cancel();
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (!_ready) return;
    final front = state == AppLifecycleState.resumed;
    _web.runJavaScript('window.__bg && __bg(${!front});${front ? 'window.__native && __native();' : ''}');
    if (front) {
      SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);
      _check();
    }
  }

  Future<void> _back() async {
    if (_radioOpen) return setState(() => _radioOpen = false);
    final handled = await _web.runJavaScriptReturningResult('!!(window.__back && __back())');
    if (handled.toString() != 'true') await SystemNavigator.pop();
  }

  @override
  Widget build(BuildContext context) => PopScope(
        canPop: false,
        onPopInvokedWithResult: (didPop, _) {
          if (!didPop) _back();
        },
        child: Scaffold(
          backgroundColor: _ground,
          body: SafeArea(
            child: Stack(clipBehavior: Clip.hardEdge, children: [
              WebViewWidget(controller: _web),
              if (_radio != null) _radioSheet(context),
              if (!_ready)
                const ColoredBox(
                  color: _ground,
                  child: Center(child: CircularProgressIndicator(color: _gold)),
                ),
            ]),
          ),
        ),
      );

  /// لما بتتصغّر بتتحرك برّه الشاشة بس، عشان الصوت مايقفش.
  Widget _radioSheet(BuildContext context) {
    final size = MediaQuery.sizeOf(context);
    return Positioned(
      left: _radioOpen ? 0 : size.width * 2,
      width: size.width,
      bottom: 0,
      height: size.height * .72,
      child: Material(
        color: const Color(0xFF6B3416),
        elevation: 12,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
        clipBehavior: Clip.antiAlias,
        child: Directionality(
          textDirection: TextDirection.rtl,
          child: Column(children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 10, 12, 10),
              child: Row(children: [
                const Icon(Icons.radio, color: _gold),
                const SizedBox(width: 10),
                Expanded(
                    child: Text(_radioName,
                        style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold))),
                FilledButton(
                    style: FilledButton.styleFrom(backgroundColor: _gold, foregroundColor: Colors.black),
                    onPressed: () => setState(() => _radioOpen = false),
                    child: const Text('كمّل لعب')),
                const SizedBox(width: 8),
                IconButton(
                    onPressed: _closeRadio, tooltip: 'اقفل', icon: const Icon(Icons.close, color: Colors.white)),
              ]),
            ),
            const Padding(
              padding: EdgeInsets.only(bottom: 8),
              child: Text('دوس تشغيل في الصفحة، وبعدها كمّل لعب والصوت هيفضل شغال',
                  style: TextStyle(color: Color(0xFFFFE2A0), fontSize: 13)),
            ),
            Expanded(child: WebViewWidget(controller: _radio!)),
          ]),
        ),
      ),
    );
  }
}
