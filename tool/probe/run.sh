#!/bin/bash
# بيجرّب التحديث على محاكي أندرويد: نسخة قديمة، نسخة جديدة، والسيرفر الأساسي مقفول
A=com.kahwety.kahwety; O=probe_out.txt; : > $O
adb root; sleep 4; adb wait-for-device
B() { adb shell "cat /data/user/0/$A/files/game/manifest.json" 2>/dev/null | head -c 14; }
go() { adb shell monkey -p $A -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1; }
until_new() { for i in $(seq 1 40); do sleep 3; b=$(B); case "$b" in *":5"|*":5,"*|*":17"*|"") ;; *) break;; esac; done; echo "$1 => $b after $((i*3))s" >> $O; }
adb install old.apk; go; sleep 12; echo "old apk first: $(B)" >> $O; until_new "OLD shell update"; adb exec-out screencap -p > old.png
echo "--- install new over old" >> $O; adb install -r -d probe.apk >> $O 2>&1; echo "after reinstall (not opened): $(B)" >> $O
adb uninstall $A; adb install probe.apk; go; until_new "NEW shell update"; sleep 6; adb exec-out screencap -p > new.png
S=$(adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*' | head -1); adb forward tcp:9222 localabstract:$S; sleep 3
timeout 150 node tool/probe/cdp.js >> $O 2>&1
adb exec-out screencap -p > avail.png
echo "--- raw blocked" >> $O; adb shell am force-stop $A; adb shell pm clear $A >/dev/null; adb shell iptables -I OUTPUT -d 185.199.108.0/22 -j REJECT; go; until_new "RAW BLOCKED update"; adb exec-out screencap -p > blocked.png
echo "--- offline" >> $O; adb shell am force-stop $A; adb shell pm clear $A >/dev/null; adb shell svc wifi disable; adb shell svc data disable; sleep 3; go; sleep 30; echo "offline build $(B)" >> $O; adb exec-out screencap -p > offline.png
adb logcat -d | grep -iE "flutter|AndroidRuntime|FATAL" | tail -60 > probe_log.txt
cat $O
