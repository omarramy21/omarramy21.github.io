#!/bin/bash
# بناء نسخة ويندوز (Electron) لبرمجني وفرجني.
# محتاج: node + npm، و NSIS (makensis) لعمل المثبت. اختياري: 7z لفحص الناتج.
set -euo pipefail
cd "$(dirname "$0")"

# بايثون (Pyodide) موجود في ../web فقط — ننسخه جوه app وقت البناء
if [ ! -d app/pyodide ]; then
  cp -r ../web/pyodide app/pyodide
  echo "copied pyodide into app/"
fi

npm install --no-audit --no-fund

# 1) تنزيل Electron ل ويندوز 64
VER=$(node -p "require('electron/package.json').version")
mkdir -p dist
if [ ! -d dist/Barmegny-win32-x64 ]; then
  curl -sSL -o dist/electron-win.zip "https://github.com/electron/electron/releases/download/v$VER/electron-v$VER-win32-x64.zip"
  mkdir -p dist/Barmegny-win32-x64
  ( cd dist/Barmegny-win32-x64 && unzip -q ../electron-win.zip )
fi

# 2) حط ملفات التطبيق جوه resources/app
APP=dist/Barmegny-win32-x64
rm -rf "$APP/resources/app" "$APP/resources/default_app.asar"
mkdir -p "$APP/resources/app/build"
cp main.js preload.js "$APP/resources/app/"
cp build/icon.ico "$APP/resources/app/build/icon.ico"
cp -r app "$APP/resources/app/app"
node -e '
const fs=require("fs");
const p=JSON.parse(fs.readFileSync("package.json","utf8"));
fs.writeFileSync(process.argv[1]+"/resources/app/package.json", JSON.stringify({
  name:p.name, productName:p.productName, version:p.version, main:"main.js",
  description:p.description, author:p.author, license:p.license
}, null, 2));
' "$APP"

# 3) اسم التنفيذي + الأيقونة ومعلومات الإصدار
[ -f "$APP/Barmegny.exe" ] || mv "$APP/electron.exe" "$APP/Barmegny.exe"
node scripts/set-exe.mjs "$APP/Barmegny.exe" build/icon.ico

# 4) المثبت
if command -v makensis >/dev/null 2>&1; then
  makensis installer.nsi
  echo "installer: dist/Barmegny-Windows-Setup-*.exe"
else
  echo "makensis مش موجود — النسخة القابلة للتشغيل جاهزة في $APP"
fi
