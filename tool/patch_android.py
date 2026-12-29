"""بيظبط مشروع الأندرويد اللي بيطلعه `flutter create`: الاسم والأذونات والتوقيع والأيقونة."""
import pathlib
import re
import shutil

root = pathlib.Path(__file__).resolve().parent.parent
app = root / 'android' / 'app'

m = app / 'src/main/AndroidManifest.xml'
s = m.read_text()
s = re.sub(r'android:label="[^"]*"', 'android:label="حكاوي القهاوي"', s, count=1)
if 'POST_NOTIFICATIONS' not in s:
    perms = ''.join(f'    <uses-permission android:name="android.permission.{p}"/>\n'
                    for p in ('INTERNET', 'POST_NOTIFICATIONS', 'RECEIVE_BOOT_COMPLETED', 'SCHEDULE_EXACT_ALARM', 'VIBRATE'))
    s = s.replace('    <application', perms + '    <application', 1)
    pkg = 'com.dexterous.flutterlocalnotifications'
    s = s.replace('    </application>', f'''        <receiver android:exported="false" android:name="{pkg}.ScheduledNotificationReceiver"/>
        <receiver android:exported="false" android:name="{pkg}.ScheduledNotificationBootReceiver">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED"/>
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED"/>
            </intent-filter>
        </receiver>
    </application>''', 1)
# إذاعة القرآن بتتحوّل لرابط http من عند السيرفر بتاعها، فبنسمح بالدومين ده بس
x = app / 'src/main/res/xml'
x.mkdir(parents=True, exist_ok=True)
(x / 'network_security_config.xml').write_text('''<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <base-config cleartextTrafficPermitted="false"/>
    <domain-config cleartextTrafficPermitted="true">
        <domain includeSubdomains="true">radiojar.com</domain>
    </domain-config>
</network-security-config>
''')
if 'networkSecurityConfig' not in s:
    s = s.replace('<application', '<application android:networkSecurityConfig="@xml/network_security_config"', 1)
m.write_text(s)

g = app / 'build.gradle.kts'
s = g.read_text()
if 'coreLibraryDesugaring' not in s:
    s, n = re.subn(r'compileOptions \{', 'compileOptions {\n        isCoreLibraryDesugaringEnabled = true', s, count=1)
    assert n, 'compileOptions not found'
    s += '\ndependencies {\n    coreLibraryDesugaring("com.android.tools:desugar_jdk_libs:2.1.4")\n}\n'
if 'signingConfigs {' not in s:
    s, n = re.subn(r'(\n    buildTypes \{)', r'''
    signingConfigs {
        create("shared") {
            storeFile = file("../../tool/test-signing.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
    }
\1''', s, count=1)
    assert n, 'buildTypes not found'
    s, n = re.subn(r'signingConfigs\.getByName\("debug"\)', 'signingConfigs.getByName("shared")', s)
    assert n, 'release signing line not found'
g.write_text(s)

for icon in (root / 'tool/icons').glob('mipmap-*'):
    (app / 'src/main/res' / icon.name).mkdir(parents=True, exist_ok=True)
    for f in icon.iterdir():
        shutil.copy(f, app / 'src/main/res' / icon.name / f.name)
for d in ('drawable', 'drawable-v21'):
    f = app / 'src/main/res' / d / 'launch_background.xml'
    if f.exists():
        f.write_text('<?xml version="1.0" encoding="utf-8"?>\n<layer-list xmlns:android="http://schemas.android.com/apk/res/android">\n'
                     '    <item><color android:color="#0F3637"/></item>\n</layer-list>\n')
# من غير القواعد دي R8 بيمسح أنواع Gson، والتذكير المحفوظ بيوقّع التطبيق بعد التحديث أو إعادة التشغيل
(app / 'proguard-rules.pro').write_text('''-keepattributes Signature,InnerClasses,EnclosingMethod,*Annotation*
-keep class com.dexterous.** { *; }
-keep class com.google.gson.** { *; }
-keep class com.google.gson.reflect.TypeToken { *; }
-keep class * extends com.google.gson.reflect.TypeToken
-keep class * implements com.google.gson.TypeAdapterFactory
-keep class * implements com.google.gson.JsonSerializer
-keep class * implements com.google.gson.JsonDeserializer
''')
print('android project ready')
