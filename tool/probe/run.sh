#!/bin/bash
A=com.kahwety.kahwety; O=probe_out.txt; head -8 verify.txt > $O; tail -2 verify.txt >> $O
adb install probe.apk; adb shell pm grant $A android.permission.POST_NOTIFICATIONS; adb shell monkey -p $A -c android.intent.category.LAUNCHER 1; sleep 45; adb shell am force-stop $A
echo "install over: $(adb install -r own.apk 2>&1 | tail -1)" >> $O; adb shell monkey -p $A -c android.intent.category.LAUNCHER 1; sleep 40
adb shell pidof $A | sed 's/^/alive pid /' >> $O; S=$(adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*' | head -1); adb forward tcp:9222 localabstract:$S; sleep 3
timeout 400 node tool/probe/cdp.js >> $O 2>&1
adb exec-out screencap -p > probe.png; adb logcat -d | grep -iE "flutter|AndroidRuntime|FATAL" | tail -40 > probe_log.txt; cat $O
