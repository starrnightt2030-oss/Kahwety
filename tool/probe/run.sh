#!/bin/bash
A=com.kahwety.kahwety; O=probe_out.txt; head -8 verify.txt > $O; tail -2 verify.txt >> $O
adb install probe.apk; adb shell pm grant $A android.permission.POST_NOTIFICATIONS; adb shell monkey -p $A -c android.intent.category.LAUNCHER 1; sleep 60; timeout 50 adb exec-out screencap -p > first.png; adb shell am force-stop $A
echo "install over: $(adb install -r own.apk 2>&1 | tail -1)" >> $O; adb shell monkey -p $A -c android.intent.category.LAUNCHER 1; sleep 40
adb logcat -d | grep -iE "lowmemorykiller|lmkd|kahwety.*(died|kill|has died|crash)|Process .*kahwety|am_kill|am_proc_died|Render process|tombstone|signal [0-9]+|OutOfMemory" | tail -25 | cut -c1-230 >> $O; timeout 60 adb shell dumpsys meminfo $A | grep -E "TOTAL PSS|TOTAL" | head -3 >> $O; adb shell pidof $A | sed 's/^/alive pid /' >> $O; S=$(adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*' | head -1); adb forward tcp:9222 localabstract:$S; sleep 3
if [ -z "$S" ]; then echo 'no webview, starting again' >> $O; adb shell monkey -p $A -c android.intent.category.LAUNCHER 1; sleep 30; S=$(adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*' | head -1); adb forward tcp:9222 localabstract:$S; sleep 3; fi
timeout 500 node tool/probe/cdp.js >> $O 2>&1
timeout 60 adb exec-out screencap -p > probe.png; adb logcat -d | grep -iE "flutter|AndroidRuntime|FATAL" | tail -40 > probe_log.txt; cat $O

adb logcat -d | grep -iE "lowmemorykiller|lmkd|kahwety.*(died|kill)|Render process|tombstone|OutOfMemory" | tail -12 | cut -c1-230 >> $O
