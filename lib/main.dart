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

  @override
  void initState() {
    super.initState();
    _run();
  }

  Future<void> _run() async {
    setState(() {
      _text = 'بنفتح القهوة..';
      _button = null;
      _progress = null;
    });
    try {
      if (!_prepared) {
        await _updater.prepare();
        _prepared = true;
      }
      await _updater.update((p) {
        if (!mounted) return;
        setState(() {
          _progress = p;
          _text = 'تحديث جديد بينزل.. ${(p * 100).round()}%';
        });
      });
      if (!mounted) return;
      await Navigator.of(context).pushReplacement(PageRouteBuilder<void>(
        pageBuilder: (_, __, ___) => GamePage(index: _updater.index.path),
        transitionDuration: Duration.zero,
      ));
    } on NeedsNewApp {
      _ask('فيه نسخة جديدة من التطبيق نفسه. نزّلها وتقدّمك هيفضل زي ما هو.', 'نزّل النسخة الجديدة',
          () => launchUrl(Uri.parse(apkUrl), mode: LaunchMode.externalApplication));
    } catch (_) {
      _ask('التحديث ماكملش. اتأكد من النت وجرّب تاني.', 'جرّب تاني', _run);
    }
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
            ]),
          ),
        ),
      );
}

/// اللعبة نفسها صفحات محلية، وبتتعرض هنا من غير نت.
class GamePage extends StatefulWidget {
  const GamePage({super.key, required this.index});

  final String index;

  @override
  State<GamePage> createState() => _GamePageState();
}

class _GamePageState extends State<GamePage> with WidgetsBindingObserver {
  final _alerts = PrayerAlerts();
  late final WebViewController _web;
  bool _ready = false;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _web = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(_ground)
      ..enableZoom(false)
      ..setNavigationDelegate(NavigationDelegate(
        onPageFinished: (_) {
          if (mounted) setState(() => _ready = true);
        },
        // اللعبة محلية بالكامل، فأي لينك خارجي مايتفتحش جواها.
        onNavigationRequest: (r) => r.url.startsWith('file:') || r.url == 'about:blank'
            ? NavigationDecision.navigate
            : NavigationDecision.prevent,
      ))
      ..addJavaScriptChannel('Kahwety', onMessageReceived: (m) => _alerts.schedule(m.message));
    final platform = _web.platform;
    if (platform is AndroidWebViewController) {
      platform.setMediaPlaybackRequiresUserGesture(false);
      platform.setTextZoom(100);
    }
    _web.loadFile(widget.index);
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (!_ready) return;
    final front = state == AppLifecycleState.resumed;
    _web.runJavaScript('window.__bg && __bg(${!front});${front ? 'window.__native && __native();' : ''}');
    if (front) SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);
  }

  Future<void> _back() async {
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
            child: Stack(children: [
              WebViewWidget(controller: _web),
              if (!_ready)
                const ColoredBox(
                  color: _ground,
                  child: Center(child: CircularProgressIndicator(color: _gold)),
                ),
            ]),
          ),
        ),
      );
}
