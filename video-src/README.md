# video-src — مشروع فيديوهات شرح دروس «برمجني وفرجني»

هنا كل اللي محتاجه عشان تعيد بناء أي فيديو من الـ19 من الأول: سكربتات التوليد، الكروت والرسومات (HTML + مولّدها)، الخطوط، الإشعارات الجاهزة، مولّدات الموسيقى والمؤثرات، سكربتات الدروس، وخريطة الصوت.

الفيديوهات النهائية مكانها `/videos/` على الموقع (py-1.mp4 … proj-guess.mp4) — مش موجودة هنا.

## إيه اللي بيتبني إزاي

كل فيديو = 4 طبقات:

1. **المشاهد**: لقطات PNG من التطبيق الحقيقي (بتتاخد بمتصفح) + كروت مرسومة (HTML → PNG).
2. **الكلام المتحرك**: ملف ASS بيولّده `build_lesson.py` من نص الدرس نفسه، كلمة كلمة بألوان.
3. **الإشعار**: صورة PNG شفافة بتطلع من فوق في منتصف الفيديو.
4. **الصوت**: التعليق (WAV) + موسيقى + مؤثرات، بيتعملوا ميكس في بايثون.

الحاجات دي كلها بتتجمّع في تمريرة ffmpeg واحدة (zoompan + concat + overlay + ass) والناتج mp4.

## المتطلبات

- ffmpeg مبني بـ `libass` و`libharfbuzz` (عشان العربي يتشكّل صح).
- Google Chrome (لتوليد صور الكروت ولقطات التطبيق) — بيتكلم معاه عن طريق CDP من غير أي مكتبة زيادة.
- Node.js 20+ (بيستخدم `WebSocket` المدمج).
- Python 3.10+ مع `numpy` و`Pillow` (Pillow لازم يكون فيه `raqm`).
- خطوط: `fonts/` فيها Noto Kufi Arabic و Noto Sans Arabic — تركّبها في النظام:
  `cp fonts/*.ttf ~/.fonts/ && fc-cache -f`

## إعادة بناء فيديو واحد (مثال py-6)

```bash
# 0) الصوت: WAV واحد للدرس (شوف audio_map.json)
# 1) عدّل lessons_cfg.json: خلّي cfg["py-6"]["audio"] مسار الـWAV
# 2) لقطات التطبيق
node scripts/capture_many.mjs '[{"key":"py-6","course":"بايثون","idx":6,"ans":0}]'
# 3) كروت الدرس (HTML → PNG) + إشعار الدرس + كارت النهاية
python3 scripts/gen_cards.py          # يولّد cards/<key>/c*.html من specs.json
node scripts/render_all.mjs           # يحوّل كل الكروت لـ stills/<key>_c*.png
node scripts/render_notifs.mjs        # إشعارات كل الدروس → notifs/<key>.png
node scripts/render_end.mjs           # كارت النهاية → /tmp/end_generic.png
# 4) الفيديو
python3 scripts/build_lesson.py py-6  # الناتج: /tmp/py-6.mp4
```

المخرجات: `/tmp/<key>.mp4` — 1080×1920، 30fps، H.264 + AAC، faststart، من 5 لـ9 ميجا.

## الملفات

- `scripts/gen_cards.py` + `specs.json` — مولّد الكروت (رسومات SVG + كروت كود/نتيجة/مقارنة) لكل درس.
- `scripts/build_lesson.py` + `lessons_cfg.json` — التوقيت والتجميع والميكس لكل درس.
- `scripts/capture_many.mjs`, `scripts/cdp.mjs` — فتح التطبيق في Chrome وأخذ اللقطات (بيستنى تحميل الصفحة ويضغط على الإجابة الصح).
- `scripts/render_all.mjs`, `render_notifs.mjs`, `render_end.mjs` — HTML → PNG بمتصفح بستارة شفافة.
- `scripts/music2.py` — بيولّد الموسيقى (100 BPM، 50 ثانية) بـnumpy، مفيش أي ملف موسيقى بحقوق.
- `scripts/sfx.py` — المؤثرات (whoosh, pop, ding, buzz, boing, tada).
- `cards/` — مصادر HTML للكروت (الطابعة، التنصيص، Print/print، من غير تنصيص، كارت النهاية) + مجلدات كروت كل درس.
- `notifs/` — صور الإشعارات الجاهزة (شفافة).
- `audio_map.json` — أي ملف صوت بيخص أي درس + نص كل درس.

## ملاحظات مهمة

- **ممنوع** تحط إيموجي أو هزة (shake) — دي كانت نسخة v2 واترفضت. الستايل المعتمد: v3 بدون هزة وبدون إيموجي.
- الكلام على الشاشة بيتولّد من نص السكربت نفسه، فلو غيّرت النص لازم تعيد الصوت وتعيد البناء.
- تقسيم الجُمل بيتم على السكتات (`silencedetect`)؛ لو عدد المقاطع مش مساوي عدد الجُمل بيلجأ لتوزيع نسبي — بيتكتب في اللوج وقت البناء.
- إشعارات الدروس في `cards/notif/*.html` ونصها في `mkcfg2.py`.
- أسماء الملفات النهائية ثابتة: `py-1..8`, `html-1..3`, `css-1..3`, `js-1..3`, `proj-calc`, `proj-guess`.
