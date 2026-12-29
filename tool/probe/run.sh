#!/bin/bash
# بيشغّل التطبيق على محاكي أندرويد ويجرّب كل محطة
set -x
adb install -r probe.apk
adb logcat -c
adb shell pm grant com.kahwety.kahwety android.permission.POST_NOTIFICATIONS || true
adb shell monkey -p com.kahwety.kahwety -c android.intent.category.LAUNCHER 1
for i in $(seq 1 60); do sleep 3; S=$(adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*' | head -1); [ -n "$S" ] && break; done
echo "socket $S"
adb forward tcp:9222 localabstract:$S
sleep 5
node tool/probe/cdp.js > probe_out.txt 2>&1 || true
adb exec-out screencap -p > probe.png
adb logcat -d | grep -iE "chromium|media|exoplayer|cr_|flutter|cleartext" | tail -200 > probe_log.txt
cat probe_out.txt
