#!/bin/bash
A=com.kahwety.kahwety; O=probe_out.txt; : > $O
adb install probe.apk; adb shell pm grant $A android.permission.POST_NOTIFICATIONS; adb shell monkey -p $A -c android.intent.category.LAUNCHER 1
sleep 40; S=$(adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*' | head -1); adb forward tcp:9222 localabstract:$S; sleep 3
timeout 400 node tool/probe/cdp.js >> $O 2>&1
adb exec-out screencap -p > probe.png; adb logcat -d | grep -iE "flutter" | tail -20 > probe_log.txt; cat $O
