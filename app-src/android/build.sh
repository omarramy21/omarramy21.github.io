#!/bin/bash
# بناء APK لبرمجني وفرجني.
# محتاج: JAVA_HOME (JDK 17)، ANDROID_HOME (Platform 34 + build-tools 34.0.0)، gradle 8.7،
#        BM_KEYSTORE / BM_KEYALIAS / BM_STOREPASS / BM_KEYPASS (مفتاح التوقيع — مش في الريبو).
set -euo pipefail
cd "$(dirname "$0")"

# بايثون (Pyodide) موجود في ../web فقط — ننسخه جوه assets وقت البناء
if [ ! -d app/src/main/assets/pyodide ]; then
  mkdir -p app/src/main/assets
  cp -r ../web/pyodide app/src/main/assets/pyodide
  echo "copied pyodide into assets"
fi

gradle --no-daemon assembleRelease

echo "APK: app/build/outputs/apk/release/app-release.apk"
