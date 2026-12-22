/* برمجني وفرجني — فيديو الشرح لكل درس
   ------------------------------------------------------------------
   المفاتيح بالشكل ده: <كود الكورس>:<رقم الدرس>
   الدروس الموجودة في الكود:
     py:1 py:2 py:3 py:4 py:5 py:6 py:7 py:8
     js:1 js:2 js:3
     html:1 html:2 html:3
     css:1 css:2 css:3
   والمشاريع:
     proj:calc   proj:guess
   القيمة: رابط الفيديو، أو كائن {url, poster, sec}
   - ملفات الفيديو: /videos/<الكورس>-<الرقم>.mp4   مثال: /videos/py-1.mp4
   - صور الغلاف:   /videos/<الكورس>-<الرقم>.jpg   مثال: /videos/py-1.jpg
     (بتتحط لوحدها؛ لو مش عايز غلاف لدرس معين اكتب poster:false)
   الفيديو بـpreload=none، يعني مفيش أي تحميل غير لما المستخدم يدوس play.
   لو الخريطة فاضية {} مفيش أي فيديو هيظهر ومفيش أي حاجة هتتغير.
   ------------------------------------------------------------------ */
window.LESSON_VIDEOS = {
  "py:1": { url: "https://omarramy21.github.io/videos/py-1.mp4", poster: "https://omarramy21.github.io/videos/py-1.jpg", sec: 47, w: 1080, h: 1920 },
  "py:2": { url: "https://omarramy21.github.io/videos/py-2.mp4", poster: "https://omarramy21.github.io/videos/py-2.jpg", sec: 40, w: 1080, h: 1920 },
  "py:3": { url: "https://omarramy21.github.io/videos/py-3.mp4", poster: "https://omarramy21.github.io/videos/py-3.jpg", sec: 45, w: 1080, h: 1920 },
  "py:4": { url: "https://omarramy21.github.io/videos/py-4.mp4", poster: "https://omarramy21.github.io/videos/py-4.jpg", sec: 41, w: 1080, h: 1920 },
  "py:5": { url: "https://omarramy21.github.io/videos/py-5.mp4", poster: "https://omarramy21.github.io/videos/py-5.jpg", sec: 41, w: 1080, h: 1920 },
  "py:6": { url: "https://omarramy21.github.io/videos/py-6.mp4", poster: "https://omarramy21.github.io/videos/py-6.jpg", sec: 38, w: 1080, h: 1920 },
  "py:7": { url: "https://omarramy21.github.io/videos/py-7.mp4", poster: "https://omarramy21.github.io/videos/py-7.jpg", sec: 40, w: 1080, h: 1920 },
  "py:8": { url: "https://omarramy21.github.io/videos/py-8.mp4", poster: "https://omarramy21.github.io/videos/py-8.jpg", sec: 40, w: 1080, h: 1920 },
  "js:1": { url: "https://omarramy21.github.io/videos/js-1.mp4", poster: "https://omarramy21.github.io/videos/js-1.jpg", sec: 38, w: 1080, h: 1920 },
  "js:2": { url: "https://omarramy21.github.io/videos/js-2.mp4", poster: "https://omarramy21.github.io/videos/js-2.jpg", sec: 35, w: 1080, h: 1920 },
  "js:3": { url: "https://omarramy21.github.io/videos/js-3.mp4", poster: "https://omarramy21.github.io/videos/js-3.jpg", sec: 34, w: 1080, h: 1920 },
  "html:1": { url: "https://omarramy21.github.io/videos/html-1.mp4", poster: "https://omarramy21.github.io/videos/html-1.jpg", sec: 42, w: 1080, h: 1920 },
  "html:2": { url: "https://omarramy21.github.io/videos/html-2.mp4", poster: "https://omarramy21.github.io/videos/html-2.jpg", sec: 35, w: 1080, h: 1920 },
  "html:3": { url: "https://omarramy21.github.io/videos/html-3.mp4", poster: "https://omarramy21.github.io/videos/html-3.jpg", sec: 36, w: 1080, h: 1920 },
  "css:1": { url: "https://omarramy21.github.io/videos/css-1.mp4", poster: "https://omarramy21.github.io/videos/css-1.jpg", sec: 33, w: 1080, h: 1920 },
  "css:2": { url: "https://omarramy21.github.io/videos/css-2.mp4", poster: "https://omarramy21.github.io/videos/css-2.jpg", sec: 37, w: 1080, h: 1920 },
  "css:3": { url: "https://omarramy21.github.io/videos/css-3.mp4", poster: "https://omarramy21.github.io/videos/css-3.jpg", sec: 36, w: 1080, h: 1920 },
  "proj:calc": { url: "https://omarramy21.github.io/videos/proj-calc.mp4", poster: "https://omarramy21.github.io/videos/proj-calc.jpg", sec: 37, w: 1080, h: 1920 },
  "proj:guess": { url: "https://omarramy21.github.io/videos/proj-guess.mp4", poster: "https://omarramy21.github.io/videos/proj-guess.jpg", sec: 33, w: 1080, h: 1920 }
};

(function () {
  /* روابط مطلقة عشان تشتغل زي ما هي على الويب والآيفون وأندرويد وويندوز */
  var DIR = 'https://omarramy21.github.io/videos/';

  function base(courseId, lessonId) {
    return String(courseId) + '-' + String(lessonId);
  }

  function fmt(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' + s : s);
  }

  window.bmVideoFor = function (courseId, lessonId) {
    var map = window.LESSON_VIDEOS || {};
    var v = map[String(courseId) + ':' + String(lessonId)];
    if (!v) return null;
    if (typeof v === 'string') v = { url: v };
    var name = base(courseId, lessonId);
    return {
      url: v.url || DIR + name + '.mp4',
      poster: v.poster === false ? null : v.poster || DIR + name + '.jpg',
      sec: v.sec || 0,
      w: v.w || 0,
      h: v.h || 0
    };
  };

  /* بيرجع عنصر جاهز للإضافة، أو null لو الدرس ملوش فيديو */
  window.bmVideoBlock = function (courseId, lessonId) {
    var info = window.bmVideoFor(courseId, lessonId);
    if (!info) return null;

    var wrap = document.createElement('div');
    wrap.className = 'vidbox';

    var bar = document.createElement('div');
    bar.className = 'vidbar';

    var label = document.createElement('span');
    label.textContent = 'فيديو الشرح' + (info.sec ? ' · ' + fmt(info.sec) : '');

    var link = document.createElement('a');
    link.href = info.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'الفيديو مش شغال؟ افتحه لوحده';

    bar.appendChild(label);
    bar.appendChild(link);

    var vid = document.createElement('video');
    vid.className = 'vid';
    vid.controls = true;
    vid.preload = 'none'; /* مفيش تحميل غير لما يدوس play */
    vid.playsInline = true;
    vid.setAttribute('playsinline', '');
    vid.setAttribute('webkit-playsinline', '');
    if (info.poster) vid.poster = info.poster;
    if (info.w && info.h) {
      /* مقاس الفيديو الأصلي (ممكن يكون طولي من موبايل) عشان يظهر بمقاسه الصح */
      vid.width = info.w;
      vid.height = info.h;
    }
    vid.src = info.url;

    wrap.appendChild(bar);
    wrap.appendChild(vid);
    return wrap;
  };
})();
