# مصادر برمجني وفرجني

المجلد ده فيه كود التطبيق كامل عشان أي حد (أو أي agent) يقدر يبني أي نسخة من الأول من غير ما يعيد كتابة حاجة.

```
app-src/
  web/       ملفات الموقع اللي شغالة على https://omarramy21.github.io/
  android/   مشروع أندرويد كامل (Gradle + WebView shell)
  windows/   مشروع Electron لنسخة الويندوز
```

## اللي مش موجود هنا — عن قصد

- **مفتاح توقيع أندرويد (keystore) وباسورده.** مش في الريبو العام ومينفعش يتحط فيه. محفوظ في درايف عمر الخاص (ملف `Barmegny Android signing key (3.7).zip` جوه حساب oramy2128@gmail.com، مش مشترك). من غيره مينفعش تعمل تحديث يتركب فوق النسخة المثبتة.
- **مكتبات وأدوات:** `node_modules`, `dist/`, مخرجات Gradle، الـAPK نفسه، Android SDK، JDK.
- **توكنات:** أي توكن مستخدم في الرفع بيتمسح بعد الاستخدام.

## web/ — الموقع

الملفات دي هي اللي بتتخدم على دومين المشروع. النشر = push على فرع `main` في ريبو `omarramy21/omarramy21.github.io` (GitHub Pages بيبني تلقائي، بياخد ٦٠-٩٠ ثانية).

- `index.html` + `app.v2.js` + `features.v9.js` + `app.css` = التطبيق نفسه.
- `videos.js` = خريطة فيديو الشرح لكل درس (١٩ مفتاح). الفيديوهات نفسها مش في الريبو، بتتستضاف في `/videos/` على نفس الموقع.
- `sw.v9.js` = service worker (أوفلاين). لو عدّلت ملف، ارفع `VERSION` جواه و`?v=` في `index.html`.
- `pyodide/` = بايثون في المتصفح. المجلدين التانيين بياخدوا نسخة منه وقت البناء.

## android/ — مشروع أندرويد

WebView shell حوالين نفس ملفات الويب. الحزمة `com.omar.barmegny`، minSdk 24، targetSdk 34.

محتاج: JDK 17 + Android SDK Platform 34 + build-tools 34.0.0 + Gradle 8.7.

```bash
export JAVA_HOME=/path/to/jdk17
export ANDROID_HOME=/path/to/android-sdk
export BM_KEYSTORE=/path/to/barmegny.jks
export BM_KEYALIAS=barmegny
export BM_STOREPASS='...'   # باسورد المفتاح
export BM_KEYPASS="$BM_STOREPASS"
bash build.sh                # بياخد pyodide من ../web ويبني APK موقّع
```

المخرج: `app/build/outputs/apk/release/app-release.apk`.

- الإصدار الحالي: `versionName "3.7"` / `versionCode 10` (في `app/build.gradle`).
- **كل نسخة جاية لازم تتوقّع بنفس المفتاح** و`versionCode` يزيد، وإلا المستخدم لازم يشيل النسخة القديمة.
- الجسر بين الويب وأندرويد اسمه `AndroidApp` (في `native.js`): `appVersion()`, `getDailyHour()`, `setDailyHour(h)`. لو غيّرت الأسماء في الويب، عدّل `AppBridge.java`.
- التذكير اليومي: `Reminder.java` + `ReminderReceiver` + `BootReceiver` (بيعيد الجدولة بعد ريستارت الجهاز).
- الصور/الكاميرا: `MainActivity.onShowFileChooser` + `onActivityResult`.

## windows/ — نسخة الويندوز (Electron)

```bash
npm install            # electron + resedit
bash build.sh          # بياخد pyodide من ../web، بيبني الملفات، وبيعمل installer بـmakensis
```

- `main.js` = نافذة Electron + بروتوكول `bm://` لملفات التطبيق + المنيو العربي + حفظ حجم النافذة.
- `app/` = نسخة التطبيق اللي بتتحزم جوه البرنامج (نفس ملفات web بس بمسارات بايثون محلية).
- `installer.nsi` = سكريبت مثبت ويندوز (NSIS، تسطيب للمستخدم من غير أدمن).
- الإصدار الحالي: `1.1.1`.
- المثبت مش موقّع رقمياً، فويندوز بيطلع تحذير SmartScreen أول مرة.
