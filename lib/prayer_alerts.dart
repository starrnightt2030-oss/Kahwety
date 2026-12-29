import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:timezone/timezone.dart' as tz;

/// بيستقبل مواعيد الصلاة من اللعبة ويجدول إشعاراتها، فتطلع والتطبيق مقفول.
class PrayerAlerts {
  final _plugin = FlutterLocalNotificationsPlugin();
  Future<void>? _setup;
  Future<void> _queue = Future.value();

  Future<void> _init() async {
    await _plugin.initialize(const InitializationSettings(
      android: AndroidInitializationSettings('@mipmap/ic_launcher'),
    ));
    await _android?.requestNotificationsPermission();
  }

  AndroidFlutterLocalNotificationsPlugin? get _android =>
      _plugin.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>();

  Future<void> schedule(String message) =>
      _queue = _queue.then((_) => _schedule(message)).catchError((Object e) => debugPrint('prayer alerts: $e'));

  Future<void> _schedule(String message) async {
    await (_setup ??= _init());
    await _plugin.cancelAll();
    final list = (jsonDecode(message) as Map<String, dynamic>)['pray'] as List<dynamic>;
    // الدقيقة بالظبط محتاجة إذن من النظام. من غيره الإشعار ممكن يتأخر شوية.
    final exact = await _android?.canScheduleExactNotifications() ?? false;
    final now = DateTime.now();
    for (var i = 0; i < list.length; i++) {
      final p = list[i] as Map<String, dynamic>;
      final at = DateTime.fromMillisecondsSinceEpoch(p['t'] as int);
      if (!at.isAfter(now)) continue;
      await _plugin.zonedSchedule(
        i,
        'حان وقت صلاة ${p['n']}',
        '${p['c']} بتوقيت ${p['g']}. القهوة مستنياك بعد الصلاة.',
        tz.TZDateTime.from(at, tz.UTC),
        const NotificationDetails(
          android: AndroidNotificationDetails(
            'prayer',
            'مواقيت الصلاة',
            channelDescription: 'تذكير بوقت كل صلاة',
            importance: Importance.high,
            priority: Priority.high,
            category: AndroidNotificationCategory.reminder,
          ),
        ),
        androidScheduleMode:
            exact ? AndroidScheduleMode.exactAllowWhileIdle : AndroidScheduleMode.inexactAllowWhileIdle,
        uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
      );
    }
  }
}
