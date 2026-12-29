import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';

import 'prayer_alerts.dart';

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
        home: GamePage(),
      );
}

/// اللعبة نفسها ملفات جوه assets/game، وبتتعرض هنا من غير نت.
class GamePage extends StatefulWidget {
  const GamePage({super.key});

  @override
  State<GamePage> createState() => _GamePageState();
}

class _GamePageState extends State<GamePage> with WidgetsBindingObserver {
  static const _ground = Color(0xFF0F3637);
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
    _web.loadFlutterAsset('assets/game/index.html');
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
                  child: Center(child: CircularProgressIndicator(color: Color(0xFFF3BF4A))),
                ),
            ]),
          ),
        ),
      );
}
