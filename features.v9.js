/* ============================================================
   برمجني وفرجني — الحاجات الجديدة (تصميم وبرمجة عمر رامي)
   features.js — بيتحمّل بعد app.js
   ============================================================ */
(function () {
  "use strict";
  var NODE = typeof window === "undefined";
  var F8 = {}; // الحاجات اللي بنتستها من غير متصفح

  /* ---------------- ثوابت ---------------- */
  var FB_KEY = "AIzaSyBH94hV3--QGA6rg0V1CsErJo_s2yb3-h8";
  var FB_PROJ = "barmegny";
  var AI_URL = "https://text.pollinations.ai/openai";
  var AI_MODEL = "openai-fast";
  var VOICE_DIR = "/assets/voice/";

  /* ============================================================
     0) أدوات صغيرة
     ============================================================ */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) {
      var k = arguments[i];
      if (k) parent.appendChild(k);
    }
    return parent;
  }
  function clear(n) {
    while (n && n.firstChild) n.removeChild(n.firstChild);
    return n;
  }
  function fmtInt(n) {
    return String(Math.round(Number(n) || 0));
  }
  function esc(s) {
    return String(s == null ? "" : s);
  }
  function store(k, v) {
    try {
      if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null");
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
    return null;
  }
  function storeRaw(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }

  /* ============================================================
     1) ستايل الشاشات الجديدة
     ============================================================ */
  var CSS = [
    ".bm8scr,.bm8scr *,.bm8scr *::before,.bm8scr *::after{box-sizing:border-box}",
    ".bm8lv{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}",
    ".bm8lv .bm8x{padding:8px 4px;font-size:15px}",
    ".bm8scr{position:fixed;inset:0;z-index:39;background:#10213f;color:#fff;overflow-y:auto;-webkit-overflow-scrolling:touch;direction:rtl;text-align:right;font-family:-apple-system,'SF Arabic',Segoe UI,Tahoma,Arial,sans-serif}",
    ".bm8wrap{max-width:640px;margin:0 auto;padding:max(10px,env(safe-area-inset-top)) 16px calc(112px + env(safe-area-inset-bottom));font-size:18px;line-height:1.85}",
    ".bm8h{display:flex;align-items:center;justify-content:space-between;gap:8px;position:sticky;top:0;z-index:3;background:#10213f;padding:6px 0 10px;border-bottom:1px solid #2a4573;margin-bottom:6px}",
    ".bm8h b{font-size:20px;line-height:1.3}",
    ".bm8h .bm8tools{display:flex;gap:6px;flex:none}",
    ".bm8x{min-height:44px;padding:8px 14px;border-radius:12px;border:2px solid #2a4573;background:#18305a;color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer;flex:none}",
    ".bm8x.p{border-color:#ffc928;background:#ffc928;color:#10213f}",
    ".bm8x.on{border-color:#ffc928;color:#ffc928;background:none}",
    ".bm8b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:12px 20px;border-radius:14px;border:2px solid #ffc928;background:none;color:#ffc928;font:inherit;font-weight:700;cursor:pointer}",
    ".bm8b.p{background:#ffc928;color:#10213f}",
    ".bm8b.wide{width:100%;margin:10px 0}",
    ".bm8b:disabled{opacity:.45}",
    ".bm8card{background:#18305a;border-radius:16px;padding:14px 16px;margin:12px 0;border:1px solid #2a4573}",
    ".bm8card.t{border-right:4px solid #17b6a3}",
    ".bm8mute{color:#b9c6de;font-size:15px}",
    ".bm8y{color:#ffc928}",
    ".bm8t{color:#17b6a3}",
    ".bm8pre{direction:ltr;text-align:left;background:#0a1630;border:1px solid #2a4573;border-radius:12px;padding:12px 14px;font:14px/26px ui-monospace,Menlo,monospace;overflow-x:auto;white-space:pre;margin:8px 0}",
    ".bm8grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}",
    ".bm8tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:96px;padding:12px 8px;border-radius:16px;border:2px solid #2a4573;background:#18305a;color:#fff;font:inherit;font-weight:700;font-size:16px;cursor:pointer;text-align:center;line-height:1.4}",
    ".bm8tile .ti{font-size:28px}",
    ".bm8in,.bm8ta{width:100%;padding:12px 14px;border-radius:12px;border:2px solid #2a4573;background:#18305a;color:#fff;font:16px -apple-system,'SF Arabic',Segoe UI,Tahoma,Arial,sans-serif;min-height:52px;margin:8px 0}",
    ".bm8ta{min-height:130px;line-height:1.7;resize:vertical}",
    ".bm8code{width:100%;min-height:150px;direction:ltr;text-align:left;padding:12px 14px;background:#0a1630;color:#fff;border:1px solid #2a4573;border-radius:12px;font:14px/24px ui-monospace,Menlo,monospace;resize:vertical}",
    ".bm8row{display:flex;gap:10px;align-items:center;margin:8px 0}",
    ".bm8row.wrap{flex-wrap:wrap}",
    ".bm8sp{flex:1}",
    ".bm8line{display:flex;gap:10px;align-items:baseline;direction:ltr;text-align:left;width:100%;padding:10px 12px;border-radius:10px;border:2px solid transparent;background:#0a1630;color:#fff;font:14px/24px ui-monospace,Menlo,monospace;cursor:pointer;margin:4px 0;white-space:pre-wrap;word-break:break-word}",
    ".bm8line .ln{color:#5d7bb0;font-size:12px;flex:none;min-width:18px;text-align:right}",
    ".bm8line.ok{border-color:#3ddc84;background:#14523a}",
    ".bm8line.bad{border-color:#ff6b6b;background:#5a2230}",
    ".bm8line.cur{border-color:#ffc928;background:#1b3a6b}",
    ".bm8line.past{opacity:.55}",
    ".bm8vars{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;min-height:56px}",
    ".bm8var{background:#18305a;border:2px solid #2a4573;border-radius:12px;padding:6px 12px;min-width:74px;text-align:center;transition:transform .18s,border-color .18s,background .18s}",
    ".bm8var b{display:block;font-size:13px;color:#b9c6de;font-weight:600;direction:ltr}",
    ".bm8var span{display:block;font:15px ui-monospace,Menlo,monospace;direction:ltr;color:#fff;word-break:break-all}",
    ".bm8var.chg{border-color:#ffc928;background:#2a4573;transform:scale(1.08)}",
    ".bm8out{direction:ltr;text-align:left;background:#0a1630;border:1px solid #2a4573;border-radius:12px;padding:10px 14px;font:14px/24px ui-monospace,Menlo,monospace;min-height:60px;white-space:pre-wrap;margin:8px 0}",
    ".bm8bar{height:10px;background:#18305a;border-radius:6px;overflow:hidden;margin:8px 0}",
    ".bm8bar i{display:block;height:100%;background:#ffc928;transition:width .25s linear}",
    ".bm8bar i.hot{background:#ff6b6b}",
    ".bm8stats{display:flex;gap:8px;margin:10px 0}",
    ".bm8st{flex:1;background:#18305a;border-radius:14px;padding:8px 4px;text-align:center;line-height:1.4}",
    ".bm8st b{display:block;font-size:20px;color:#ffc928}",
    ".bm8st span{font-size:12px;color:#b9c6de}",
    ".bm8me{background:#ffc928;color:#10213f;border-radius:14px;padding:10px 14px;margin:10px 0 10px 40px;font-weight:600}",
    ".bm8mascot{display:flex;gap:10px;align-items:flex-start;margin:12px 0}",
    ".bm8mascot img{width:46px;height:46px;border-radius:12px;border:2px solid #ffc928;flex:none;object-fit:cover}",
    ".bm8bub{background:#18305a;border-radius:14px;padding:10px 14px;line-height:1.7;white-space:pre-wrap;flex:1}",
    ".bm8bub.good{background:#14523a}",
    ".bm8bub.bad{background:#5a2230}",
    ".bm8spin{display:inline-block;width:18px;height:18px;border:3px solid #2a4573;border-top-color:#ffc928;border-radius:50%;animation:bm8spin .8s linear infinite;vertical-align:-3px}",
    "@keyframes bm8spin{to{transform:rotate(360deg)}}",
    ".bm8toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));background:#ffc928;color:#10213f;font-weight:700;padding:10px 18px;border-radius:24px;z-index:80;box-shadow:0 6px 18px #0008;font-size:16px}",
    ".bm8home{background:#18305a;border-radius:18px;padding:14px 16px;margin:14px 0;border:2px solid #17b6a3}",
    ".bm8home h3{margin:0 0 6px;font-size:20px;color:#ffc928}",
    ".bm8home .hrow{display:flex;gap:12px;align-items:center}",
    ".bm8home svg{flex:none}",
    ".bm8tag{display:inline-block;background:#2a4573;color:#dbe6f7;border-radius:10px;padding:2px 10px;font-size:13px;margin:2px 4px 2px 0}",
    ".bm8chatline{padding:6px 10px;border-radius:10px;background:#12244a;margin:4px 0;font-size:16px}",
    ".bm8chatline b{color:#ffc928;font-weight:700}",
    ".bm8cursor{font-size:13px;color:#b9c6de}",
    ".bm8ro{background:#5a2230;border:1px solid #ff6b6b;border-radius:12px;padding:10px 14px;margin:10px 0;font-size:16px}",
    ".bm8lock{filter:grayscale(1);opacity:.35}",
    ".bm8room{cursor:pointer}",
    ".bm8list{margin:8px 0;padding:0;list-style:none}",
    ".bm8list li{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid #2a4573;font-size:16px}",
    ".bm8list li b{color:#ffc928}",
    ".bm8mic2{border:2px solid #17b6a3;background:#12244a;color:#17b6a3;border-radius:50%;width:46px;height:46px;min-height:46px;font-size:19px;flex:none;cursor:pointer;padding:0}",
    ".bm8mic2.rec{background:#5a2230;border-color:#ff6b6b;color:#fff}",
    ".bm8mic{border:2px solid #17b6a3;color:#17b6a3;background:none;border-radius:50%;width:52px;height:52px;font-size:22px;flex:none;cursor:pointer}",
    ".bm8mic.rec{background:#5a2230;border-color:#ff6b6b;color:#fff}",
    ".bm8game{display:flex;flex-direction:column;gap:10px;align-items:stretch}",
    ".bm8choice{min-height:54px;padding:12px 16px;border-radius:14px;border:2px solid #2a4573;background:#18305a;color:#fff;font:inherit;font-weight:600;cursor:pointer;text-align:right}",
    ".bm8choice.ok{border-color:#3ddc84;background:#14523a}",
    ".bm8choice.no{border-color:#ff6b6b;background:#5a2230}",
    ".bm8center{text-align:center}",
    ".bm8big{font-size:34px;font-weight:700;color:#ffc928;text-align:center;margin:10px 0}",
    "@media(max-width:360px){.bm8grid{grid-template-columns:1fr}.bm8wrap{font-size:17px}}"
  ].join("\n");

  function injectCSS() {
    if (document.getElementById("bm8css")) return;
    var s = document.createElement("style");
    s.id = "bm8css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function toast(msg, ms) {
    try {
      var t = el("div", "bm8toast", msg);
      document.body.appendChild(t);
      setTimeout(function () {
        if (t.parentNode) t.parentNode.removeChild(t);
      }, ms || 2200);
    } catch (e) {}
  }

  /* ============================================================
     2) حالة التطبيق (نقط / دروس خلصت)
     ============================================================ */
  function appV() {
    if (window.BM8API && window.BM8API.getV) {
      try {
        return window.BM8API.getV();
      } catch (e) {}
    }
    return store("bm.v4") || {};
  }
  function addPts(k, flag) {
    try {
      var api = window.BM8API;
      var v = appV();
      if (flag) {
        if (v.ok && v.ok[flag]) return 0;
        if (v.ok) v.ok[flag] = 1;
      }
      if (api && api.addPts) {
        api.addPts(k);
      } else {
        v.pts = (Number(v.pts) || 0) + k;
        store("bm.v4", v);
      }
      return k;
    } catch (e) {
      return 0;
    }
  }
  function lessonsDone() {
    var v = appV();
    var d = v && v.done;
    return Array.isArray(d) ? d.length : 0;
  }
  function myName() {
    var v = appV();
    var a = acct();
    return (v && v.name) || (a && a.name) || (a && a.id) || "";
  }

  /* ============================================================
     3) فايربيز (نفس مشروع التطبيق، بنفس التوكن)
     ============================================================ */
  function acct() {
    try {
      return JSON.parse(localStorage.getItem("bm.acct") || "null");
    } catch (e) {
      return null;
    }
  }
  var _tok = null,
    _tokExp = 0;
  function token() {
    var a = acct();
    if (!a || !a.refreshToken) return Promise.reject(new Error("NOAUTH"));
    if (_tok && Date.now() < _tokExp - 60000) return Promise.resolve(_tok);
    if (a.idToken && a.exp && a.exp > Date.now() + 60000) {
      _tok = a.idToken;
      _tokExp = a.exp;
      return Promise.resolve(_tok);
    }
    return fetch("https://securetoken.googleapis.com/v1/token?key=" + FB_KEY, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(a.refreshToken)
    })
      .then(function (r) {
        return r.json().then(function (j) {
          if (!r.ok) throw new Error((j && j.error && j.error.message) || "TOKEN");
          a.idToken = j.id_token;
          a.refreshToken = j.refresh_token;
          a.exp = Date.now() + (+j.expires_in - 60) * 1000;
          try {
            localStorage.setItem("bm.acct", JSON.stringify(a));
          } catch (e) {}
          _tok = a.idToken;
          _tokExp = a.exp;
          return _tok;
        });
      });
  }
  function uid() {
    var a = acct();
    return a && a.uid ? a.uid : null;
  }
  function encVal(v) {
    if (v == null) return { nullValue: null };
    if (typeof v === "string") return { stringValue: v };
    if (typeof v === "boolean") return { booleanValue: v };
    if (typeof v === "number")
      return Math.floor(v) === v ? { integerValue: String(v) } : { doubleValue: v };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(encVal) } };
    var f = {};
    Object.keys(v).forEach(function (k) {
      f[k] = encVal(v[k]);
    });
    return { mapValue: { fields: f } };
  }
  function decVal(v) {
    if (!v) return null;
    if ("stringValue" in v) return v.stringValue;
    if ("integerValue" in v) return +v.integerValue;
    if ("doubleValue" in v) return v.doubleValue;
    if ("booleanValue" in v) return v.booleanValue;
    if ("nullValue" in v) return null;
    if ("timestampValue" in v) return v.timestampValue;
    if ("arrayValue" in v) return (v.arrayValue.values || []).map(decVal);
    if ("mapValue" in v) {
      var o = {},
        f = v.mapValue.fields || {};
      Object.keys(f).forEach(function (k) {
        o[k] = decVal(f[k]);
      });
      return o;
    }
    return null;
  }
  function decDoc(j) {
    if (!j || !j.fields) return null;
    var o = {};
    Object.keys(j.fields).forEach(function (k) {
      o[k] = decVal(j.fields[k]);
    });
    o._id = (j.name || "").split("/").pop();
    return o;
  }
  function fsURL(p) {
    return "https://firestore.googleapis.com/v1/projects/" + FB_PROJ + "/databases/(default)/documents/" + p;
  }
  function fsErr(j, r) {
    var m = (j && j.error && j.error.message) || "HTTP " + (r && r.status);
    var e = new Error(m);
    e.status = r && r.status;
    return e;
  }
  function fsGet(p) {
    return token().then(function (t) {
      return fetch(fsURL(p), { headers: { Authorization: "Bearer " + t } }).then(function (r) {
        if (r.status === 404) return null;
        return r.json().then(function (j) {
          if (!r.ok) throw fsErr(j, r);
          return decDoc(j);
        });
      });
    });
  }
  function fsPatch(p, obj, mask) {
    var fields = Object.keys(obj);
    var qs = (mask || fields)
      .map(function (f) {
        return "updateMask.fieldPaths=" + encodeURIComponent(f);
      })
      .join("&");
    return token().then(function (t) {
      return fetch(fsURL(p) + "?" + qs, {
        method: "PATCH",
        headers: { Authorization: "Bearer " + t, "Content-Type": "application/json" },
        body: JSON.stringify({ fields: encVal(obj).mapValue.fields })
      }).then(function (r) {
        return r.json().then(function (j) {
          if (!r.ok) throw fsErr(j, r);
          return decDoc(j);
        });
      });
    });
  }
  function fsQuery(coll, opt) {
    opt = opt || {};
    var sq = { from: [{ collectionId: coll }], limit: opt.limit || 20 };
    if (opt.where) {
      sq.where = {
        fieldFilter: {
          field: { fieldPath: opt.where.field },
          op: opt.where.op || "EQUAL",
          value: encVal(opt.where.value)
        }
      };
    }
    if (opt.orderBy) {
      sq.orderBy = [{ field: { fieldPath: opt.orderBy.field }, direction: opt.orderBy.dir || "DESCENDING" }];
    }
    return token().then(function (t) {
      return fetch(fsURL("") + ":runQuery", {
        method: "POST",
        headers: { Authorization: "Bearer " + t, "Content-Type": "application/json" },
        body: JSON.stringify({ structuredQuery: sq })
      }).then(function (r) {
        return r.json().then(function (j) {
          if (!r.ok) throw fsErr(j, r);
          return (Array.isArray(j) ? j : [])
            .filter(function (x) {
              return x.document;
            })
            .map(function (x) {
              return decDoc(x.document);
            });
        });
      });
    });
  }

  /* ============================================================
     4) عم بشندي — الذكاء الاصطناعي (نفس الخدمة المجانية)
     ============================================================ */
  function aiChat(sys, msgs, onPart) {
    var tries = 0;
    return new Promise(function (resolve, reject) {
      function go() {
        var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
        var timer = setTimeout(function () {
          if (ctl) ctl.abort();
        }, 32000);
        fetch(AI_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: ctl ? ctl.signal : undefined,
          body: JSON.stringify({
            model: AI_MODEL,
            messages: [{ role: "system", content: sys }].concat(msgs)
          })
        })
          .then(function (r) {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
          })
          .then(function (j) {
            var t = ((j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || "").trim();
            if (!t) throw new Error("empty");
            clearTimeout(timer);
            resolve(t);
          })
          .catch(function (e) {
            clearTimeout(timer);
            if (tries++ < 2) {
              if (onPart) onPart("بحاول تاني... (" + tries + ")");
              setTimeout(go, 1200 * tries);
            } else reject(e);
          });
      }
      go();
    });
  }
  function aiJSON(sys, msgs) {
    return aiChat(sys, msgs).then(function (t) {
      var s = String(t).replace(/```[a-z]*\n?/gi, "").trim();
      var a = s.indexOf("{"),
        b = s.lastIndexOf("}");
      if (a < 0 || b < a) throw new Error("nojson");
      return JSON.parse(s.slice(a, b + 1));
    });
  }

  /* ============================================================
     5) الصوت — Web Speech API بصوت مصري + ملفات جاهزة لو موجودة
     ============================================================ */
  var voiceOn = false; // الصوت اتشال خلاص (طلب عمر) — عم بشندي بيرد كتابة بس
  var _voices = [];
  function refreshVoices() {
    try {
      if (window.speechSynthesis) _voices = window.speechSynthesis.getVoices() || [];
    } catch (e) {
      _voices = [];
    }
    return _voices;
  }
  if (!NODE && window.speechSynthesis) {
    refreshVoices();
    try {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    } catch (e) {}
  }
  function bestArabicVoice() {
    var vs = _voices.length ? _voices : refreshVoices();
    var eg = vs.filter(function (v) {
      return /^ar[-_]eg/i.test(v.lang || "");
    });
    if (eg.length) {
      var pref = eg.filter(function (v) {
        return /maged|majed|shakir|laila|لغة|مصر/i.test(v.name || "");
      });
      return pref[0] || eg[0];
    }
    var ar = vs.filter(function (v) {
      return /^ar/i.test(v.lang || "");
    });
    return ar[0] || null;
  }
  function cleanForSpeech(t) {
    return String(t || "")
      .replace(/```[\s\S]*?```/g, " كود ")
      .replace(/`[^`]*`/g, " كود ")
      .replace(/[*_#>~]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 420);
  }
  function speak(text) {
    if (!voiceOn || NODE || !window.speechSynthesis) return false;
    var t = cleanForSpeech(text);
    if (!t) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t);
      u.lang = "ar-EG";
      u.rate = 1;
      u.pitch = 1;
      var v = bestArabicVoice();
      if (v) {
        u.voice = v;
        if (v.lang) u.lang = v.lang;
      }
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }
  var _clipCache = {};
  function playClip(key, fallbackText, done) {
    if (!voiceOn) {
      if (done) done(false);
      return;
    }
    var tryExt = function (i) {
      var exts = ["mp3", "m4a"];
      if (i >= exts.length) {
        speak(fallbackText);
        if (done) done(true);
        return;
      }
      var url = VOICE_DIR + key + "." + exts[i];
      if (_clipCache[url] === false) return tryExt(i + 1);
      var a = new Audio(url);
      a.onended = function () {
        if (done) done(true);
      };
      a.onerror = function () {
        _clipCache[url] = false;
        tryExt(i + 1);
      };
      var p = a.play();
      if (p && p.catch)
        p.catch(function () {
          _clipCache[url] = false;
          tryExt(i + 1);
        });
    };
    tryExt(0);
  }
  /* say("correct") = يشغّل ملف جاهز من assets/voice، ولو مش موجود يقول النص بصوت الجهاز */
  function say(key, fallbackText) {
    if (!voiceOn) return;
    playClip(key, fallbackText || "");
  }
  function setVoice(on) {
    voiceOn = !!on;
    storeRaw("bm8.voice", on ? "1" : "0");
    if (!on && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    return voiceOn;
  }
  function voiceBtn(cls) {
    var b = el("button", "bm8x" + (voiceOn ? " on" : ""), voiceOn ? "🔊" : "🔇");
    b.type = "button";
    b.title = "صوت عم بشندي";
    b.setAttribute("aria-label", "صوت عم بشندي");
    b.onclick = function () {
      var on = setVoice(!voiceOn);
      b.textContent = on ? "🔊" : "🔇";
      b.className = "bm8x" + (on ? " on" : "");
      if (on) {
        toast("الصوت شغال");
        speak("أهلاً يا صاحبي، أنا عم بشندي. صوتي بقى طبيعي كده.");
      } else toast("الصوت مقفول");
    };
    return b;
  }

  /* ============================================================
     6) الشاشات (طبقة فوق التطبيق، تحت زرار عم بشندي)
     ============================================================ */
  var stack = [];
  function mascotSrc() {
    try {
      var f = document.querySelector(".bm-fab img");
      if (f && f.src) return f.src;
      var i = document.querySelector(".bm img.icon");
      if (i && i.src) return i.src;
    } catch (e) {}
    return "/icon.png";
  }
  function openScreen(title, build) {
    injectCSS();
    var scr = el("div", "bm8scr");
    var wrap = el("div", "bm8wrap");
    var head = el("div", "bm8h");
    var ttl = el("b", null, title);
    var back = el("button", "bm8x", "رجوع");
    back.type = "button";
    var tools = el("div", "bm8tools");
    var right = el("div", "bm8row");
    right.style.margin = "0";
    add(right, ttl);
    add(head, back, right, tools);
    var body = el("div", "bm8body");
    add(wrap, head, body);
    scr.appendChild(wrap);
    document.body.appendChild(scr);
    stack.push(scr);
    function close() {
      try {
        if (ctx && ctx.onClose) ctx.onClose();
      } catch (e) {}
      var i = stack.indexOf(scr);
      if (i >= 0) stack.splice(i, 1);
      if (scr.parentNode) scr.parentNode.removeChild(scr);
    }
    back.onclick = close;
    var ctx = {
      close: close,
      body: body,
      setTitle: function (t) {
        ttl.textContent = t;
      },
      scrollTop: function () {
        scr.scrollTop = 0;
      }
    };
    try {
      build(body, ctx);
    } catch (e) {
      body.appendChild(el("p", "bm8mute", "حصلت مشكلة في الشاشة دي: " + ((e && e.message) || e)));
    }
    scr.scrollTop = 0;
    return ctx;
  }
  function mascotBubble(text, mood) {
    var row = el("div", "bm8mascot");
    var img = el("img");
    img.src = mascotSrc();
    img.alt = "";
    var bub = el("div", "bm8bub" + (mood ? " " + mood : ""), text);
    add(row, img, bub);
    row.bubble = bub;
    return row;
  }
  function section(title) {
    var h = el("h2");
    h.style.cssText = "font-size:20px;color:#ffc928;margin:18px 0 6px";
    h.textContent = title;
    return h;
  }
  function needLogin(body) {
    var c = el("div", "bm8card");
    add(
      c,
      el("b", null, "الحاجة دي محتاجة حساب"),
      el("p", "bm8mute", "سجّل حسابك من الشاشة الرئيسية (اسم وباسورد) وبعدها الحاجة دي هتتزامن معاك على أي موبايل."),
      el("p", "bm8mute", "من غير حساب، كل حاجة بتتحفظ على الجهاز ده بس.")
    );
    body.appendChild(c);
    return c;
  }

  /* ============================================================
     7) التصدير للاختبار
     ============================================================ */
  /* ---------- تنضيف ردود الذكاء الاصطناعي ---------- */
  function cleanAI(t) {
    var out = String(t == null ? "" : t);
    out = out.replace(/```[a-zA-Z]*\n?/g, "");
    out = out.replace(/^\s*(ChatGPT|User|Assistant|System|Human|AI)\b.*$/gim, "");
    out = out.replace(/^\s*\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}(:\d{2})?)?\s*$/gm, "");
    out = out.replace(/(ChatGPT|User|Assistant|System)\s*\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}(:\d{2})?)?/gi, "");
    out = out.replace(/\*\*([^*]+)\*\*/g, "$1");
    out = out.replace(/__([^_]+)__/g, "$1");
    out = out.replace(/`([^`]+)`/g, "$1");
    out = out.replace(/^\s{0,3}#{1,6}\s*/gm, "");
    out = out.replace(/^\s{0,3}>\s?/gm, "");
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
    out = out.replace(/\n{3,}/g, "\n\n");
    out = out.replace(/^\s*[-*]\s+/gm, "• ");
    return out.trim();
  }
  F8.cleanAI = cleanAI;

  F8.util = { el: el, add: add, encVal: encVal, decVal: decVal };
  F8.ai = { chat: aiChat, json: aiJSON };
  F8.voice = { speak: function () {}, say: function () {}, clip: function () {}, set: function () { return false; }, isOn: function () { return false; } };
  F8.fb = { get: fsGet, patch: fsPatch, query: fsQuery, uid: uid, acct: acct };
  F8.app = { v: appV, addPts: addPts, lessonsDone: lessonsDone, name: myName };
  F8.screen = { open: openScreen, toast: toast, mascot: mascotBubble, section: section, needLogin: needLogin, voiceBtn: voiceBtn, mascotSrc: mascotSrc };
  F8.CONST = { FB_KEY: FB_KEY, FB_PROJ: FB_PROJ, VOICE_DIR: VOICE_DIR };
  /* ============================================================
     F1) صلّح كود المدرس — كود فيه غلطة مخفية، اضغط على السطر الغلط
     ============================================================ */
  var FIXES = [
    /* ---- مستوى 1: الأساسيات ---- */
    { lv: 1, lang: "py", task: "المدرس عايز يطبع سلام", code: 'print("سلام")\nprint(سلام)', bug: 1, why: "سلام من غير علامات تنصيص = اسم متغير مش موجود. لازم \"سلام\"." },
    { lv: 1, lang: "py", task: "يطبع اسمه", code: 'name = "عمر"\nprnt(name)', bug: 1, why: "prnt ناقصة حرف i. الصح print." },
    { lv: 1, lang: "py", task: "لو الرقم أكبر من 5 يطبع كبير", code: "x = 7\nif x > 5\n    print(\"كبير\")", bug: 1, why: "سطر if لازم ينتهي بنقطتين : — if x > 5:" },
    { lv: 1, lang: "py", task: "يطبع جوه الشرط", code: 'x = 9\nif x > 3:\nprint("كبير")', bug: 2, why: "اللي جوه if لازم يكون متزحزح لجوه (4 مسافات). من غير مسافة بايثون بيفتكرها بره الشرط وبيزعل." },
    { lv: 1, lang: "py", task: "يطبع رقم", code: "age = 18\nPrint(age)", bug: 1, why: "Print بحرف P كبير مش موجودة في بايثون. الصح print." },
    { lv: 1, lang: "js", task: "يطبع في الكونسول", code: 'console.log("أهلا");\nConsole.log("تاني");', bug: 1, why: "Console بحرف C كبير. جافاسكريبت حساسة لحالة الحروف: console بس." },
    { lv: 1, lang: "js", task: "يعرّف متغير ويطبعه", code: 'let x = 3;\nconsole.log(x);\nlet x = 4;', bug: 2, why: "let مش بتتعرّف مرتين بنفس الاسم. لو عايز تغيّر القيمة: x = 4 من غير let." },

    /* ---- مستوى 2: متغيرات وحساب ---- */
    { lv: 2, lang: "py", task: "يجمع الرقمين ويطبع الناتج", code: "a = 8\nb = 2\ntotal = a - b\nprint(total)", bug: 2, why: "المطلوب جمع، والكود بيطرح. لازم total = a + b." },
    { lv: 2, lang: "py", task: "يجمع من 1 لـ 10", code: "total = 0\nfor i in range(1, 10):\n    total = total + i\nprint(total)", bug: 1, why: "range(1, 10) بيقف عند 9. لازم range(1, 11) عشان يشمل 10." },
    { lv: 2, lang: "py", task: "يطلع نص النتيجة بالقسمة العادية", code: "print(7 / 2)\nprint(7 // 2)", bug: 1, why: "// قسمة صحيحة وبترمي الكسر (3). لو عايز 3.5 استخدم /." },
    { lv: 2, lang: "py", task: "يطبع عندي 5", code: 'print("عندي " + 5)', bug: 0, why: "مينفعش تجمع نص مع رقم. لازم str(5) أو f\"عندي 5\"." },
    { lv: 2, lang: "py", task: "يخلي x يساوي 10", code: "x = 5\nx == 10\nprint(x)", bug: 1, why: "== للمقارنة بس. للتعيين استخدم = واحدة." },
    { lv: 2, lang: "js", task: "يطبع ناتج ضرب 3 في 4", code: "let a = 3;\nlet b = 4;\nconsole.log(a + b);", bug: 2, why: "المطلوب ضرب مش جمع. الصح console.log(a * b)." },
    { lv: 2, lang: "js", task: "يطلع النسبة المئوية صح", code: "let done = 3;\nlet all = 4;\nlet pct = done / all * 10;\nconsole.log(pct);", bug: 2, why: "النسبة المئوية بتتضرب في 100 مش 10." },

    /* ---- مستوى 3: حلقات وقوائم ---- */
    { lv: 3, lang: "py", task: "يطبع 1 2 3", code: "for i in range(3):\n    print(i)", bug: 0, why: "range(3) بيطلع 0 1 2. عايز 1 2 3؟ range(1, 4)." },
    { lv: 3, lang: "py", task: "يطبع آخر عنصر في القائمة", code: "a = [10, 20, 30]\nprint(a[3])", bug: 1, why: "الفهرسة بتبدأ من 0، فآخر عنصر a[2]. a[3] مش موجود وهيديك IndexError." },
    { lv: 3, lang: "py", task: "يضيف عنصر للقائمة", code: "a = [1, 2]\na.push(3)\nprint(a)", bug: 1, why: "في بايثون بتضيف بـ a.append(3). push دي بتاعة جافاسكريبت." },
    { lv: 3, lang: "py", task: "يعد لحد 5 ويقف", code: "i = 0\nwhile i < 5:\n    print(i)\n    i = i - 1", bug: 3, why: "بينقص بدل ما يزوّد، فالحلقة هتفضل تلف على طول (infinite loop). الصح i = i + 1." },
    { lv: 3, lang: "py", task: "يطبع عدد العناصر", code: "a = [1, 2, 3]\nprint(a.length)", bug: 1, why: "في بايثون: len(a). .length دي بتاعة جافاسكريبت." },
    { lv: 3, lang: "py", task: "يوقف الحلقة أول ما يلاقي 7", code: "for x in [2, 7, 9]:\n    if x == 7:\n        continue\n    print(x)", bug: 2, why: "continue بتكمّل اللفة، مش بتوقف. المطلوب break." },
    { lv: 3, lang: "js", task: "يطبع 0 1 2", code: "for (let i = 0; i <= 3; i++) {\n  console.log(i);\n}", bug: 0, why: "i <= 3 بيطبع 0 1 2 3. عايز 3 أرقام بس؟ خليها i < 3." },
    { lv: 3, lang: "js", task: "يطبع طول القائمة", code: "let a = [1, 2, 3];\nconsole.log(a.length());", bug: 1, why: "length خاصية مش دالة. من غير أقواس: a.length." },

    /* ---- مستوى 4: دوال وحالات صعبة ---- */
    { lv: 4, lang: "py", task: "الدالة تجمع وتطلع 5", code: "def add(a, b):\n    total = a - b\n    return total\nprint(add(2, 3))", bug: 1, why: "الدالة بتطرح بدل ما تجمع، فهتطبع -1. الصح total = a + b." },
    { lv: 4, lang: "py", task: "يطبع أكبر رقم في القائمة", code: "nums = [4, 9, 2]\nbig = 0\nfor n in nums:\n    if n < big:\n        big = n\nprint(big)", bug: 3, why: "الشرط مقلوب. عايز لو n أكبر من big: if n > big." },
    { lv: 4, lang: "js", task: "يغيّر قيمة const", code: "const points = 0;\npoints = 10;\nconsole.log(points);", bug: 1, why: "const مش بتتغير بعد التعريف. لو هتغيّرها استخدم let." },
    { lv: 4, lang: "js", task: "يقارن رقمين", code: "let x = 5;\nif (x = 5) {\n  console.log(\"خمسة\");\n}", bug: 1, why: "علامة = بتعيّن، مش بتقارن. المقارنة === أو ==." },
    { lv: 4, lang: "js", task: "يجمع الأرقام الزوجية بس", code: "let sum = 0;\nfor (let i = 1; i <= 6; i++) {\n  if (i % 2 === 1) sum += i;\n}\nconsole.log(sum);", bug: 2, why: "i % 2 === 1 دي الأرقام الفردية. الزوجي: i % 2 === 0." },
    { lv: 4, lang: "py", task: "يعد الكلمات اللي فيها حرف الألف", code: 'words = ["بابا", "قلم", "كتاب"]\ncount = 0\nfor w in words:\nif "ا" in w:\n    count = count + 1\nprint(count)', bug: 3, why: "الشرط مش متزحزح جوه الحلقة. لازم if يكون متزحزح 4 مسافات تحت for." },
    { lv: 4, lang: "py", task: "يطبع ناتج 10 على 3 بالقسمة العادية (بالكسر)", code: "x = 10\ny = 3\nprint(x // y)", bug: 2, why: "// بترمي الكسر وبتطلع 3. لو عايز 3.33 استخدم /." }
  ];
  F8.FIXES = FIXES;

  function fixBoard(ctx) {
    var body = ctx.body;
    clear(body);
    var loading = el("p", "bm8mute", "بجيب الترتيب...");
    body.appendChild(loading);
    var my = el("div", "bm8card");
    var best = store("bm8.fixbest") || { best: 0, total: 0 };
    add(my, el("b", null, "أحسن نتيجة ليك: " + fmtInt(best.best)), el("p", "bm8mute", "مجموع نقطك في كل الجولات: " + fmtInt(best.total)));
    if (!uid()) {
      needLogin(body);
      return;
    }
    fsQuery("fix", { orderBy: { field: "best" }, limit: 20 })
      .then(function (rows) {
        clear(body);
        var list = el("ul", "bm8list");
        if (!rows.length) list.appendChild(el("li", null, "لسه محدش لعب. كن الأول!"));
        rows.forEach(function (r, i) {
          var li = el("li");
          add(li, el("span", null, (i + 1) + ". " + (r.name || r.id || "لاعب")), el("b", null, fmtInt(r.best) + " نقطة"));
          list.appendChild(li);
        });
        add(body, my, section("أحسن 20"), list);
      })
      .catch(function () {
        clear(body);
        add(body, my, el("p", "bm8mute", "مقدرتش أجيب الترتيب دلوقتي. جرب تاني بعدين."));
      });
  }

  function fixScreen() {
    openScreen("صلّح كود المدرس", function (body, ctx) {
      var state = { lv: 1, streak: 0, run: 0, q: null, left: 30, timer: null, answered: false };

      var bar = el("div", "bm8stats");
      var stLv = el("div", "bm8st");
      var stStreak = el("div", "bm8st");
      var stRun = el("div", "bm8st");
      add(bar, stLv, stStreak, stRun);

      var tbar = el("div", "bm8bar");
      var tfill = el("i");
      tbar.appendChild(tfill);

      var taskEl = el("p", "bm8y");
      var codeBox = el("div");
      var msg = el("div");
      var foot = el("div", "bm8btns");
      foot.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;margin-top:12px";

      var tabs = el("div", "bm8lv");
      [1, 2, 3, 4].forEach(function (lv) {
        var b = el("button", "bm8x" + (lv === state.lv ? " p" : ""), "مستوى " + lv);
        b.type = "button";
        b.onclick = function () {
          state.lv = lv;
          state.streak = 0;
          state.run = 0;
          Array.prototype.forEach.call(tabs.children, function (c, i) {
            c.className = "bm8x" + (i + 1 === lv ? " p" : "");
          });
          nextQ();
        };
        tabs.appendChild(b);
      });

      var boardBtn = el("button", "bm8b wide", "🏆 ترتيب اللاعبين");
      boardBtn.type = "button";
      boardBtn.onclick = function () {
        openScreen("ترتيب صلّح الكود", function (b2, c2) {
          fixBoard(c2);
        });
      };

      add(body, el("p", "bm8mute", "كود فيه غلطة واحدة مستخبية. عندك 30 ثانية تدوس على السطر الغلط. بسرعة = نقط أكتر."), tabs, bar, tbar, taskEl, codeBox, msg, foot, boardBtn);
      ctx.scrollTop();

      function updStats() {
        stLv.innerHTML = "";
        add(stLv, el("b", null, "م" + state.lv), el("span", null, "المستوى"));
        stStreak.innerHTML = "";
        add(stStreak, el("b", null, fmtInt(state.streak)), el("span", null, "متتالي"));
        stRun.innerHTML = "";
        add(stRun, el("b", null, fmtInt(state.run)), el("span", null, "نقط الجولة"));
      }

      function stopTimer() {
        if (state.timer) clearInterval(state.timer);
        state.timer = null;
      }

      function nextQ() {
        stopTimer();
        state.answered = false;
        state.left = 30;
        var pool = FIXES.filter(function (f) {
          return f.lv === state.lv;
        });
        state.q = pool[Math.floor(Math.random() * pool.length)];
        clear(msg);
        clear(foot);
        taskEl.textContent = "المطلوب: " + state.q.task;
        clear(codeBox);
        var lines = state.q.code.split("\n");
        state.lineEls = [];
        lines.forEach(function (txt, i) {
          var b = el("button", "bm8line");
          b.type = "button";
          var num = el("span", "ln", String(i + 1));
          var code = el("span", null, txt || " ");
          add(b, num, code);
          b.onclick = function () {
            answer(i);
          };
          state.lineEls.push(b);
          codeBox.appendChild(b);
        });
        tfill.style.width = "100%";
        tfill.className = "";
        updStats();
        state.timer = setInterval(function () {
          state.left -= 0.1;
          if (state.left <= 0) {
            state.left = 0;
            tfill.style.width = "0%";
            timeout();
            return;
          }
          tfill.style.width = Math.max(0, (state.left / 30) * 100) + "%";
          if (state.left < 8) tfill.className = "hot";
        }, 100);
      }

      function reveal(idx, cls) {
        if (state.lineEls && state.lineEls[idx]) state.lineEls[idx].className = "bm8line " + cls;
      }

      function endRun(reason) {
        state.streak = 0;
        var best = store("bm8.fixbest") || { best: 0, total: 0 };
        best.total = (best.total || 0) + state.run;
        if (state.run > (best.best || 0)) best.best = state.run;
        store("bm8.fixbest", best);
        if (uid() && state.run > 0) {
          fsPatch(
            "fix/" + uid(),
            { id: (appV().name || myName() || "لاعب"), name: (appV().name || myName() || "لاعب"), best: best.best, total: best.total, ts: Date.now() },
            ["id", "name", "best", "total", "ts"]
          ).catch(function () {});
        }
        addPts(state.run > 0 ? Math.min(30, Math.round(state.run / 2)) : 0, null);
        var c = el("div", "bm8card");
        add(c, el("b", null, reason), el("p", "bm8mute", "أحسن نتيجة ليك: " + fmtInt(best.best) + " نقطة في الجولة."));
        var again = el("button", "bm8b p wide", "جولة جديدة");
        again.type = "button";
        again.onclick = function () {
          state.run = 0;
          nextQ();
        };
        foot.appendChild(again);
        state.run = 0;
      }

      function timeout() {
        if (state.answered) return;
        state.answered = true;
        stopTimer();
        reveal(state.q.bug, "ok");
        var b = mascotBubble("الوقت خلص! الغلطة كانت في السطر " + (state.q.bug + 1) + ".\n" + state.q.why, "bad");
        msg.appendChild(b);
        endRun("الوقت خلص ⏰");
      }

      function answer(i) {
        if (state.answered) return;
        state.answered = true;
        stopTimer();
        if (i === state.q.bug) {
          reveal(i, "ok");
          var pts = 10 + Math.floor(state.left / 3) + Math.min(10, state.streak * 2);
          state.streak++;
          state.run += pts;
          updStats();
          var ok = mascotBubble("صح! 👏 السطر " + (i + 1) + " هو الغلط.\n" + state.q.why + "\n+" + pts + " نقطة", "good");
          msg.appendChild(ok);
          if (voiceOn) speak("صح عليك! " + state.q.why);
          addPts(3, null);
          var nb = el("button", "bm8b p wide", "اللي بعده ←");
          nb.type = "button";
          nb.onclick = nextQ;
          foot.appendChild(nb);
          setTimeout(function () {
            /* auto next */
          }, 50);
        } else {
          reveal(i, "bad");
          reveal(state.q.bug, "ok");
          var bad = mascotBubble("لأ، الغلطة في السطر " + (state.q.bug + 1) + " مش " + (i + 1) + ".\n" + state.q.why, "bad");
          msg.appendChild(bad);
          if (voiceOn) speak("لأ يا صاحبي، الغلطة في السطر " + (state.q.bug + 1) + ". " + state.q.why);
          endRun("جولة خلصت — الغلطة فاتتك");
        }
      }

      nextQ();
    });
  }
  F8.fixScreen = fixScreen;
  /* ============================================================
     F2) كود بالعامية — تكتب عايز إيه بالمصري، تاخد كود + شرح سطر سطر
     ============================================================ */
  var GOALS = [
    {
      keys: ["حاسب", "حاسبة", "جمع", "طرح", "الة حاسبة"],
      title: "آلة حاسبة صغيرة",
      lang: "py",
      code: 'a = 8\nb = 4\nprint("الجمع:", a + b)\nprint("الطرح:", a - b)\nprint("الضرب:", a * b)\nprint("القسمة:", a / b)',
      lines: [
        { code: "a = 8", why: "حطينا الرقم الأول في علبة اسمها a." },
        { code: "b = 4", why: "والرقم التاني في علبة اسمها b." },
        { code: 'print("الجمع:", a + b)', why: "بنطبع كلمة الجمع وبعدها ناتج a + b." },
        { code: "a - b / a * b / a / b", why: "نفس الفكرة مع الطرح والضرب والقسمة. علامة / بترجع كسر." }
      ]
    },
    {
      keys: ["تخمين", "خمن", "لعبة رقم", "سر"],
      title: "لعبة تخمين الرقم",
      lang: "py",
      code: 'secret = 7\nguess = 0\nwhile guess != secret:\n    guess = int(input("خمن رقم: "))\n    if guess < secret:\n        print("أكبر شوية")\n    elif guess > secret:\n        print("أصغر شوية")\nprint("برافو، كسبت!")',
      lines: [
        { code: "secret = 7", why: "الرقم السري محطوط في متغير." },
        { code: "while guess != secret:", why: "لفضل اسأل طول ما التخمين مش هو الرقم السري." },
        { code: 'guess = int(input("خمن رقم: "))', why: "input بتاخد كلام منك، و int بتحوله رقم." },
        { code: "if / elif", why: "لو تخمينك أصغر نقوله أكبر، ولو أكبر نقوله أصغر." },
        { code: 'print("برافو، كسبت!")', why: "أول ما يطابق، الحلقة تخلص ونطبع برافو." }
      ]
    },
    {
      keys: ["جدول ضرب", "ضرب"],
      title: "جدول الضرب",
      lang: "py",
      code: "n = 7\nfor i in range(1, 11):\n    print(n, \"×\", i, \"=\", n * i)",
      lines: [
        { code: "n = 7", why: "الرقم اللي عايز جدوله." },
        { code: "for i in range(1, 11):", why: "حلقة من 1 لـ 10 (range بيقف قبل 11)." },
        { code: 'print(n, "×", i, "=", n * i)', why: "بنطبع العملية والناتج في سطر." }
      ]
    },
    {
      keys: ["مجموع", "اجمع", "1 لـ 100", "من 1"],
      title: "مجموع الأرقام من 1 لـ 100",
      lang: "py",
      code: "total = 0\nfor i in range(1, 101):\n    total = total + i\nprint(total)",
      lines: [
        { code: "total = 0", why: "بنبدأ من صفر." },
        { code: "for i in range(1, 101):", why: "بنلف على كل رقم من 1 لـ 100." },
        { code: "total = total + i", why: "بنضيف كل رقم على المجموع." },
        { code: "print(total)", why: "في الآخر بنطبع الناتج: 5050." }
      ]
    },
    {
      keys: ["حرارة", "مئوي", "فهرنهايت", "درجة"],
      title: "تحويل درجة الحرارة",
      lang: "py",
      code: "c = 30\nf = c * 9 / 5 + 32\nprint(c, \"مئوي =\", f, \"فهرنهايت\")",
      lines: [
        { code: "c = 30", why: "الدرجة بالمئوي." },
        { code: "f = c * 9 / 5 + 32", why: "دي المعادلة المعروفة للتحويل." },
        { code: "print(...)", why: "بنطبع الاتنين مع بعض." }
      ]
    },
    {
      keys: ["حجرة", "ورقة", "مقص", "حجر"],
      title: "حجرة ورقة مقص",
      lang: "py",
      code: 'import random\nchoices = ["حجرة", "ورقة", "مقص"]\nme = random.choice(choices)\nyou = input("اختار: ")\nprint("أنا اخترت", me, "وانت", you)',
      lines: [
        { code: "import random", why: "مكتبة عشان الكمبيوتر يختار عشوائي." },
        { code: "choices = [...]", why: "قائمة بالاختيارات." },
        { code: "random.choice(choices)", why: "بيختار عنصر عشوائي من القائمة." },
        { code: 'input("اختار: ")', why: "بتاخد اختيارك انت." }
      ]
    },
    {
      keys: ["اكبر", "أكبر", "كبير", "قائمة", "ماكس"],
      title: "أكبر رقم في قائمة",
      lang: "py",
      code: "nums = [4, 9, 2, 11]\nbig = nums[0]\nfor n in nums:\n    if n > big:\n        big = n\nprint(big)",
      lines: [
        { code: "nums = [4, 9, 2, 11]", why: "قائمة الأرقام." },
        { code: "big = nums[0]", why: "بنفترض أول رقم هو الأكبر مؤقتاً." },
        { code: "for n in nums:", why: "بنعدي على كل رقم." },
        { code: "if n > big: big = n", why: "لو لقينا رقم أكبر، نحدّث الأكبر." },
        { code: "print(big)", why: "بنطبع النتيجة." }
      ]
    },
    {
      keys: ["اسمي", "10 مرات", "كرر", "اطبع"],
      title: "اطبع اسمك 10 مرات",
      lang: "py",
      code: 'for i in range(10):\n    print("عمر")',
      lines: [
        { code: "for i in range(10):", why: "range(10) بيلف 10 مرات (0 لـ 9)." },
        { code: 'print("عمر")', why: "كل لفة بنطبع الاسم." }
      ]
    },
    {
      keys: ["عداد", "تنازلي", "عد تنازلي"],
      title: "عد تنازلي",
      lang: "py",
      code: "n = 5\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint(\"خلصنا!\")",
      lines: [
        { code: "n = 5", why: "بنبدأ من 5." },
        { code: "while n > 0:", why: "لفضل شغال طول ما n أكبر من صفر." },
        { code: "n = n - 1", why: "لازم ننقص كل لفة، وإلا الحلقة متخلصش." },
        { code: 'print("خلصنا!")', why: "بعد الحلقة بنطبع رسالة." }
      ]
    }
  ];
  F8.GOALS = GOALS;

  function goalMatch(text) {
    var t = String(text || "").toLowerCase();
    var best = null,
      bestScore = 0;
    GOALS.forEach(function (g) {
      var s = 0;
      g.keys.forEach(function (k) {
        if (t.indexOf(String(k).toLowerCase()) > -1) s += String(k).length;
      });
      if (s > bestScore) {
        bestScore = s;
        best = g;
      }
    });
    return best;
  }
  F8.goalMatch = goalMatch;

  var ARABIC_CODE_SYS = [
    "انت عم بشندي، مدرس برمجة مصري بيشرح بالعامية المصرية وبيهزر شوية.",
    "المستخدم هيكتب لك عايز يعمل إيه بالعامية، وانت ترجع له كود شغال + شرح كل سطر بالمصري.",
    "رد بـ JSON بس، من غير أي كلام قبله أو بعده، بالشكل ده:",
    '{"title":"اسم قصير للمثال","lang":"py","code":"الكود كله في نص واحد بأسطر \\n","lines":[{"code":"السطر","why":"شرح السطر بالمصري في جملة قصيرة"}]}',
    "قواعد: lang تكون py أو js. الكود قصير (أقصى 15 سطر) وبسيط لمبتدئ. الشرح بالمصري وبسيط جداً. ممنوع Markdown جوه الشرح."
  ].join("\n");

  function codeFromArabic(text, body, ctx) {
    clear(body);
    var input = el("textarea", "bm8ta");
    input.dir = "rtl";
    input.placeholder = "مثال: عايز أعمل حاسبة تجمع رقمين";
    input.value = text || "";
    var go = el("button", "bm8b p wide", "هات الكود 💻");
    go.type = "button";
    var out = el("div");
    var chips = el("div", "bm8row wrap");
    ["عايز أعمل حاسبة", "لعبة تخمين رقم", "جدول الضرب", "أكبر رقم في قائمة"].forEach(function (ex) {
      var c = el("button", "bm8x", ex);
      c.type = "button";
      c.onclick = function () {
        input.value = ex;
        run();
      };
      chips.appendChild(c);
    });

    function render(res, note) {
      clear(out);
      var card = el("div", "bm8card t");
      add(card, el("b", null, "💡 " + res.title));
      if (note) card.appendChild(el("p", "bm8mute", note));
      var pre = el("pre", "bm8pre", res.code);
      card.appendChild(pre);
      var copy = el("button", "bm8x", "📋 انسخ الكود");
      copy.type = "button";
      copy.onclick = function () {
        try {
          navigator.clipboard.writeText(res.code);
          toast("اتنسخ");
        } catch (e) {
          toast("مقدرتش أنسخ، دوّس مطول على الكود");
        }
      };
      var theater = el("button", "bm8x", "🎬 شوفه بيتنفذ");
      theater.type = "button";
      theater.onclick = function () {
        if (F8.theatreScreen) F8.theatreScreen(res.code, res.lang || "py");
      };
      var row = el("div", "bm8row wrap");
      add(row, copy, theater);
      card.appendChild(row);
      out.appendChild(card);
      if (res.lines && res.lines.length) {
        out.appendChild(section("شرح سطر سطر"));
        res.lines.forEach(function (l) {
          var c = el("div", "bm8card");
          add(c, el("pre", "bm8pre", l.code || ""), el("p", null, l.why || ""));
          out.appendChild(c);
        });
      }
      if (voiceOn) speak("جاهز يا صاحبي. " + res.title);
    }

    function run() {
      var q = input.value.trim();
      if (!q) {
        toast("اكتب الأول عايز تعمل إيه");
        return;
      }
      go.disabled = true;
      clear(out);
      var spin = el("p", "bm8mute");
      add(spin, el("span", "bm8spin"), document.createTextNode(" عم بشندي بيكتب الكود..."));
      out.appendChild(spin);
      aiJSON(ARABIC_CODE_SYS, [{ role: "user", content: q }])
        .then(function (j) {
          go.disabled = false;
          if (!j || !j.code) throw new Error("bad");
          render({ title: j.title || q, lang: j.lang === "js" ? "js" : "py", code: String(j.code), lines: j.lines || [] });
        })
        .catch(function () {
          go.disabled = false;
          var g = goalMatch(q);
          if (g) {
            render(g, "الذكاء الاصطناعي مش متاح دلوقتي، فدي حاجة جاهزة من عندنا شبه اللي طلبته:");
          } else {
            clear(out);
            var c = el("div", "bm8card");
            add(
              c,
              el("b", null, "النت أو الذكاء الاصطناعي مش متاح دلوقتي"),
              el("p", "bm8mute", "جرب تاني بعد شوية. وفي الوقت ده تقدر تاخد مثال جاهز:"),
              (function () {
                var b = el("button", "bm8b", "مثال: اطبع اسمك 10 مرات");
                b.type = "button";
                b.onclick = function () {
                  render(GOALS[7], "مثال جاهز من عندنا:");
                };
                return b;
              })()
            );
            out.appendChild(c);
          }
        });
    }

    go.onclick = run;
    add(body, el("p", "bm8mute", "اكتب بالعامية عايز كود يعمل إيه، وعم بشندي هيكتبه ويفسّره لك سطر سطر."), input, chips, go, out);
    ctx.scrollTop();
  }

  function arabicScreen() {
    openScreen("كود بالعامية", function (body, ctx) {
      codeFromArabic("", body, ctx);
    });
  }
  F8.arabicScreen = arabicScreen;
  /* ============================================================
     F3) مسرح الكود — بننفّذ الكود خطوة خطوة (مفسّر آمن جوه المتصفح)
     مش بنستخدم eval خالص: بنقرأ الكود ونفهمه وننفذه بنفسنا
     ============================================================ */
  function TErr(no, msg) {
    var e = new Error(msg);
    e.line = no;
    e.bm = true;
    return e;
  }
  function fmtVal(v) {
    if (typeof v === "number") return String(Math.round(v * 1e6) / 1e6);
    if (typeof v === "string") return v;
    if (typeof v === "boolean") return v ? "True" : "False";
    if (Array.isArray(v)) return "[" + v.map(fmtVal).join(", ") + "]";
    if (v == null) return "None";
    return String(v);
  }

  /* ---------- تعبيرات ---------- */
  var OPS = ["===", "!==", "**", "//", "==", "!=", "<=", ">=", "&&", "||", "+", "-", "*", "/", "%", "<", ">", "(", ")", "[", "]", ",", ".", "=", "!"];
  function lexExpr(s, no) {
    var out = [],
      i = 0;
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) {
        i++;
        continue;
      }
      if (/[0-9]/.test(c)) {
        var m = /^[0-9]+\.?[0-9]*/.exec(s.slice(i));
        out.push({ k: "num", v: parseFloat(m[0]) });
        i += m[0].length;
        continue;
      }
      if (c === '"' || c === "'") {
        var j = i + 1,
          buf = "";
        while (j < s.length && s[j] !== c) {
          if (s[j] === "\\" && j + 1 < s.length) {
            buf += s[j + 1];
            j += 2;
          } else {
            buf += s[j];
            j++;
          }
        }
        if (j >= s.length) throw TErr(no, "فيه علامة تنصيص مفتوحة ومتقفلتش في السطر " + (no + 1));
        out.push({ k: "str", v: buf });
        i = j + 1;
        continue;
      }
      if (/[A-Za-z_\u0600-\u06FF]/.test(c)) {
        var w = /^[A-Za-z_\u0600-\u06FF][A-Za-z0-9_\u0600-\u06FF]*/.exec(s.slice(i))[0];
        out.push({ k: "id", v: w });
        i += w.length;
        continue;
      }
      var found = null;
      for (var q = 0; q < OPS.length; q++) {
        if (s.substr(i, OPS[q].length) === OPS[q]) {
          found = OPS[q];
          break;
        }
      }
      if (!found) throw TErr(no, "فيه حاجة مش مفهومة في السطر " + (no + 1) + ": " + c);
      out.push({ k: "op", v: found });
      i += found.length;
    }
    return out;
  }

  function parseExpr(s, no) {
    var toks = lexExpr(s, no),
      p = 0;
    function peek() {
      return toks[p];
    }
    function eat(v) {
      var t = toks[p];
      if (!t || t.v !== v) return null;
      p++;
      return t;
    }
    function primary() {
      var t = toks[p];
      if (!t) throw TErr(no, "التعبير ناقص في السطر " + (no + 1));
      if (t.k === "num") {
        p++;
        return { t: "num", v: t.v };
      }
      if (t.k === "str") {
        p++;
        return { t: "str", v: t.v };
      }
      if (t.k === "id") {
        p++;
        if (t.v === "True" || t.v === "true") return { t: "num", v: true };
        if (t.v === "False" || t.v === "false") return { t: "num", v: false };
        if (t.v === "None" || t.v === "null") return { t: "num", v: null };
        if (t.v === "not") {
          var e0 = unary();
          return { t: "un", op: "not", e: e0 };
        }
        if (eat("(")) {
          var args = [];
          if (!eat(")")) {
            for (;;) {
              args.push(expr(0));
              if (eat(",")) continue;
              if (eat(")")) break;
              throw TErr(no, "الأقواس مش مقفولة صح في السطر " + (no + 1));
            }
          }
          return { t: "call", name: t.v, args: args };
        }
        return { t: "id", name: t.v };
      }
      if (eat("(")) {
        var e1 = expr(0);
        if (!eat(")")) throw TErr(no, "قوس مش مقفول في السطر " + (no + 1));
        return e1;
      }
      if (eat("[")) {
        var items = [];
        if (!eat("]")) {
          for (;;) {
            items.push(expr(0));
            if (eat(",")) continue;
            if (eat("]")) break;
            throw TErr(no, "القائمة مش مقفولة صح في السطر " + (no + 1));
          }
        }
        return { t: "list", items: items };
      }
      if (eat("-")) return { t: "un", op: "-", e: unary() };
      throw TErr(no, "مش فاهم الجزء ده في السطر " + (no + 1));
    }
    function unary() {
      if (eat("-")) return { t: "un", op: "-", e: unary() };
      if (peek() && peek().k === "id" && peek().v === "not") {
        p++;
        return { t: "un", op: "not", e: unary() };
      }
      return postfix();
    }
    function postfix() {
      var e = primary();
      for (;;) {
        if (eat("[")) {
          var idx = expr(0);
          if (!eat("]")) throw TErr(no, "قوس مربع مش مقفول في السطر " + (no + 1));
          e = { t: "idx", obj: e, idx: idx };
          continue;
        }
        if (eat(".")) {
          var nm = toks[p];
          if (!nm || nm.k !== "id") throw TErr(no, "بعد النقطة لازم اسم في السطر " + (no + 1));
          p++;
          e = { t: "attr", obj: e, name: nm.v };
          continue;
        }
        break;
      }
      return e;
    }
    var PREC = { or: 1, and: 2, "||": 2, "&&": 2, "==": 4, "!=": 4, "===": 4, "!==": 4, "<": 4, ">": 4, "<=": 4, ">=": 4, "+": 5, "-": 5, "*": 6, "/": 6, "//": 6, "%": 6, "**": 7 };
    function expr(minPrec) {
      var left = unary();
      for (;;) {
        var t = peek();
        if (!t) break;
        var opv = t.v;
        var isKw = t.k === "id" && (t.v === "and" || t.v === "or");
        if (isKw) opv = t.v;
        else if (t.k !== "op") break;
        var prec = PREC[opv];
        if (prec == null || prec < minPrec) break;
        p++;
        var right = expr(opv === "**" ? prec : prec + 1);
        left = { t: "bin", op: opv, l: left, r: right };
      }
      return left;
    }
    var e = expr(0);
    if (p < toks.length) throw TErr(no, "زيادة في التعبير في السطر " + (no + 1));
    return e;
  }

  var CUR_LANG = "py";
  function evalExpr(n, env, no) {
    function num(x) {
      if (typeof x === "number") return x;
      if (typeof x === "boolean") return x ? 1 : 0;
      throw TErr(no, "العملية دي محتاجة أرقام، وفيه قيمة مش رقم في السطر " + (no + 1));
    }
    switch (n.t) {
      case "num":
        return n.v;
      case "str":
        return n.v;
      case "list":
        return n.items.map(function (i) {
          return evalExpr(i, env, no);
        });
      case "id":
        if (!(n.name in env)) throw TErr(no, 'مفيش متغير اسمه "' + n.name + '" في السطر ' + (no + 1));
        return env[n.name];
      case "un":
        if (n.op === "-") return -num(evalExpr(n.e, env, no));
        if (n.op === "not") return !truthy(evalExpr(n.e, env, no));
        break;
      case "bin": {
        var a = evalExpr(n.l, env, no),
          b = evalExpr(n.r, env, no);
        switch (n.op) {
          case "+":
            if (typeof a === "string" || typeof b === "string") {
              if (CUR_LANG !== "js" && (typeof a === "number" || typeof b === "number"))
                throw TErr(no, "مينفعش تجمع رقم مع نص في السطر " + (no + 1) + ". استخدم str().");
              return String(a) + String(b);
            }
            if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
            return num(a) + num(b);
          case "-":
            return num(a) - num(b);
          case "*":
            if (typeof a === "string" && typeof b === "number") return a.repeat(Math.max(0, Math.floor(b)));
            return num(a) * num(b);
          case "/":
            if (num(b) === 0) throw TErr(no, "قسمة على صفر في السطر " + (no + 1));
            return num(a) / num(b);
          case "//":
            if (num(b) === 0) throw TErr(no, "قسمة على صفر في السطر " + (no + 1));
            return Math.floor(num(a) / num(b));
          case "%":
            return num(a) % num(b);
          case "**":
            return Math.pow(num(a), num(b));
          case "==":
          case "===":
            return JSON.stringify(a) === JSON.stringify(b) || a === b;
          case "!=":
          case "!==":
            return !(JSON.stringify(a) === JSON.stringify(b) || a === b);
          case "<":
            return a < b;
          case ">":
            return a > b;
          case "<=":
            return a <= b;
          case ">=":
            return a >= b;
          case "and":
          case "&&":
            return truthy(a) && truthy(b);
          case "or":
          case "||":
            return truthy(a) || truthy(b);
        }
        throw TErr(no, "عملية مش مدعومة: " + n.op);
      }
      case "idx": {
        var o = evalExpr(n.obj, env, no),
          ix = evalExpr(n.idx, env, no);
        if (Array.isArray(o)) {
          if (ix < 0 || ix >= o.length) throw TErr(no, "الفهرس " + ix + " مش موجود في القائمة (طولها " + o.length + ") في السطر " + (no + 1));
          return o[ix];
        }
        if (typeof o === "string") return o[ix];
        throw TErr(no, "مينفعش تعمل فهرس على الحاجة دي في السطر " + (no + 1));
      }
      case "attr": {
        var ov = evalExpr(n.obj, env, no);
        if (n.name === "length") {
          if (Array.isArray(ov) || typeof ov === "string") return ov.length;
          throw TErr(no, "الحاجة دي ملهاش length في السطر " + (no + 1));
        }
        throw TErr(no, '"' + n.name + '" مش مدعومة في المسرح');
      }
      case "call": {
        var args = n.args.map(function (a) {
          return evalExpr(a, env, no);
        });
        switch (n.name) {
          case "len":
            if (args[0] == null) throw TErr(no, "len محتاجة قائمة أو نص");
            return Array.isArray(args[0]) ? args[0].length : String(args[0]).length;
          case "str":
            return fmtVal(args[0]);
          case "int":
            return Math.trunc(num(args[0]));
          case "float":
            return num(args[0]);
          case "abs":
            return Math.abs(num(args[0]));
          case "max":
            return Math.max.apply(null, args.map(num));
          case "min":
            return Math.min.apply(null, args.map(num));
          case "sum":
            return (args[0] || []).reduce(function (s, x) {
              return s + num(x);
            }, 0);
          case "round":
            return Math.round(num(args[0]));
          case "range": {
            var a0 = num(args[0] || 0),
              b0 = args.length > 1 ? num(args[1]) : a0,
              st = args.length > 2 ? num(args[2]) : 1;
            if (args.length < 2) a0 = 0;
            var r = [];
            for (var i0 = a0; st > 0 ? i0 < b0 : i0 > b0; i0 += st) r.push(i0);
            return r;
          }
          case "input":
            throw TErr(no, "input محتاجة حد يكتب، والمسرح مش بيسأل. جرب من غير input.");
        }
        throw TErr(no, 'الدالة "' + n.name + '" مش مدعومة في المسرح');
      }
    }
    throw TErr(no, "حاجة مش مفهومة في السطر " + (no + 1));
  }
  function truthy(v) {
    if (Array.isArray(v)) return v.length > 0;
    return !!v;
  }

  /* ---------- تحليل بايثون ---------- */
  function parsePy(src) {
    var raw = String(src).replace(/\r/g, "").split("\n");
    var lines = [];
    raw.forEach(function (l, i) {
      var t = l.replace(/\t/g, "    ");
      var noHash = t.replace(/#.*$/, "").replace(/\s+$/, "");
      if (!noHash.trim()) return;
      var indent = noHash.match(/^ */)[0].length;
      lines.push({ indent: indent, text: noHash.trim(), no: i });
    });
    var pos = 0;
    function bodyIndent(parentIndent) {
      if (pos < lines.length && lines[pos].indent > parentIndent) return lines[pos].indent;
      throw TErr(lines[pos] ? lines[pos].no : 0, "السطر اللي بعد السطر " + (lines[pos - 1] ? (lines[pos - 1].no + 1) : "?") + " لازم يكون متزحزح لجوه (مسافة 4)");
    }
    function block(indent) {
      var stmts = [];
      while (pos < lines.length) {
        var L = lines[pos];
        if (L.indent < indent) break;
        if (L.indent > indent) throw TErr(L.no, "الإزاحة (المسافات) مش مظبوطة في السطر " + (L.no + 1));
        var m;
        if ((m = L.text.match(/^if\s+(.+):$/))) {
          pos++;
          var node = { t: "if", cond: m[1], no: L.no, body: block(bodyIndent(indent)), elifs: [], els: null };
          while (pos < lines.length && lines[pos].indent === indent && /^elif\s+.+:$/.test(lines[pos].text)) {
            var el = lines[pos];
            pos++;
            node.elifs.push({ cond: el.text.replace(/^elif\s+/, "").replace(/:$/, ""), no: el.no, body: block(bodyIndent(indent)) });
          }
          if (pos < lines.length && lines[pos].indent === indent && lines[pos].text === "else:") {
            var e2 = lines[pos];
            pos++;
            node.els = { no: e2.no, body: block(bodyIndent(indent)) };
          }
          stmts.push(node);
          continue;
        }
        if ((m = L.text.match(/^for\s+([A-Za-z_\u0600-\u06FF][\w\u0600-\u06FF]*)\s+in\s+(.+):$/))) {
          pos++;
          stmts.push({ t: "for", name: m[1], it: m[2], no: L.no, body: block(bodyIndent(indent)) });
          continue;
        }
        if ((m = L.text.match(/^while\s+(.+):$/))) {
          pos++;
          stmts.push({ t: "while", cond: m[1], no: L.no, body: block(bodyIndent(indent)) });
          continue;
        }
        if (/^def\s+/.test(L.text)) throw TErr(L.no, "الدوال (def) مش مدعومة في المسرح. جرب كود من غير def.");
        if ((m = L.text.match(/^([A-Za-z_\u0600-\u06FF][\w\u0600-\u06FF]*)\.(append|push)\((.*)\)$/))) {
          pos++;
          stmts.push({ t: "append", name: m[1], expr: m[3], no: L.no });
          continue;
        }
        if ((m = L.text.match(/^print\((.*)\)$/))) {
          pos++;
          stmts.push({ t: "print", args: m[1], no: L.no });
          continue;
        }
        if ((m = L.text.match(/^([A-Za-z_\u0600-\u06FF][\w\u0600-\u06FF]*)\s*(\+=|-=|\*=|=)\s*(.+)$/))) {
          pos++;
          stmts.push({ t: "set", name: m[1], op: m[2], expr: m[3], no: L.no });
          continue;
        }
        if (L.text === "break") {
          pos++;
          stmts.push({ t: "break", no: L.no });
          continue;
        }
        if (L.text === "continue") {
          pos++;
          stmts.push({ t: "continue", no: L.no });
          continue;
        }
        if (L.text === "pass") {
          pos++;
          stmts.push({ t: "pass", no: L.no });
          continue;
        }
        throw TErr(L.no, 'السطر "' + L.text + '" مش مدعوم في المسرح. المسرح بيفهم: متغيرات، print، if، for، while، قوائم.');
      }
      return stmts;
    }
    var prog = block(0);
    return prog;
  }

  /* ---------- تحليل جافاسكريبت (جزء بسيط) ---------- */
  function parseJS(src) {
    var raw = String(src).replace(/\r/g, "").split("\n");
    var root = [];
    var stack = [{ body: root, node: null }];
    var lastPopped = null;
    raw.forEach(function (line, no) {
      var text = line.replace(/\/\/.*$/, "").replace(/\/\*.*?\*\//g, "").trim();
      if (!text) return;
      for (;;) {
        if (/^\}/.test(text)) {
          if (stack.length > 1) lastPopped = stack.pop().node;
          text = text.slice(1).trim();
        } else break;
      }
      if (!text) return;
      var cur = stack[stack.length - 1].body;
      var m;
      if ((m = text.match(/^else\s+if\s*\((.*)\)\s*\{$/))) {
        var prev = lastPopped;
        if (!prev || prev.t !== "if") throw TErr(no, "else if من غير if قبله في السطر " + (no + 1));
        var inner = { t: "if", cond: m[1], no: no, body: [], elifs: [], els: null };
        prev.els = { no: no, body: [inner] };
        stack.push({ body: inner.body, node: inner });
        return;
      }
      if (/^else\s*\{$/.test(text)) {
        var p2 = lastPopped;
        if (!p2 || p2.t !== "if") throw TErr(no, "else من غير if قبله في السطر " + (no + 1));
        p2.els = { no: no, body: [] };
        stack.push({ body: p2.els.body, node: p2 });
        return;
      }
      if ((m = text.match(/^if\s*\((.*)\)\s*\{$/))) {
        var n1 = { t: "if", cond: m[1], no: no, body: [], elifs: [], els: null };
        cur.push(n1);
        stack.push({ body: n1.body, node: n1 });
        return;
      }
      if ((m = text.match(/^while\s*\((.*)\)\s*\{$/))) {
        var n2 = { t: "while", cond: m[1], no: no, body: [] };
        cur.push(n2);
        stack.push({ body: n2.body, node: n2 });
        return;
      }
      if ((m = text.match(/^for\s*\(\s*(?:let|var|const)?\s*([A-Za-z_]\w*)\s*=\s*(.+?)\s*;\s*(.+?)\s*;\s*([A-Za-z_]\w*)\s*(?:\+\+|--|\+=\s*(\d+)|-=\s*(\d+))\s*\)\s*\{$/))) {
        var n3 = {
          t: "forjs",
          name: m[1],
          from: m[2],
          cond: m[3],
          incrName: m[4],
          incr: text.indexOf("++") > -1 ? 1 : text.indexOf("--") > -1 ? -1 : m[5] ? +m[5] : m[6] ? -+m[6] : 1,
          no: no,
          body: []
        };
        cur.push(n3);
        stack.push({ body: n3.body, node: n3 });
        return;
      }
      if ((m = text.match(/^(?:let|const|var)\s+([A-Za-z_]\w*)\s*=\s*(.+);$/))) {
        cur.push({ t: "set", name: m[1], op: "=", expr: m[2], no: no });
        return;
      }
      if ((m = text.match(/^([A-Za-z_]\w*)\s*(\+\+|--);$/))) {
        cur.push({ t: "set", name: m[1], op: m[2] === "++" ? "+=" : "-=", expr: "1", no: no });
        return;
      }
      if ((m = text.match(/^([A-Za-z_]\w*)\s*(\+=|-=|\*=|\/=|=)\s*(.+);$/))) {
        cur.push({ t: "set", name: m[1], op: m[2], expr: m[3], no: no });
        return;
      }
      if ((m = text.match(/^console\.log\((.*)\);?$/))) {
        cur.push({ t: "print", args: m[1], no: no });
        return;
      }
      if ((m = text.match(/^([A-Za-z_]\w*)\.(push|append)\((.*)\);$/))) {
        cur.push({ t: "append", name: m[1], expr: m[3], no: no });
        return;
      }
      if (/^break;?$/.test(text)) {
        cur.push({ t: "break", no: no });
        return;
      }
      if (/^continue;?$/.test(text)) {
        cur.push({ t: "continue", no: no });
        return;
      }
      throw TErr(no, 'السطر "' + text + '" مش مدعوم في المسرح. المسرح بيفهم: متغيرات، console.log، if، for، while، قوائم.');
    });
    return root;
  }

  /* ---------- تنفيذ + تتبع ---------- */
  function runProgram(src, lang) {
    CUR_LANG = lang === "js" ? "js" : "py";
    var prog = lang === "js" ? parseJS(src) : parsePy(src);
    var env = {};
    var out = [];
    var steps = [];
    var budget = 1500;
    var prev = {};
    function snap() {
      var arr = [];
      Object.keys(env).forEach(function (k) {
        var disp = fmtVal(env[k]);
        arr.push({ name: k, val: disp, changed: prev[k] !== disp });
      });
      return arr;
    }
    function rec(no, note) {
      var s = { line: no, note: note, vars: snap(), out: out.slice() };
      steps.push(s);
      var pv = {};
      Object.keys(env).forEach(function (k) {
        pv[k] = fmtVal(env[k]);
      });
      prev = pv;
    }
    function execList(list) {
      for (var i = 0; i < list.length; i++) execStmt(list[i]);
    }
    function execStmt(s) {
      if (budget-- <= 0) throw TErr(s.no, "الكود طويل أوي أو فيه حلقة مش بتخلص. وقفت عند " + steps.length + " خطوة.");
      switch (s.t) {
        case "set": {
          var v = evalExpr(parseExpr(s.expr, s.no), env, s.no);
          if (s.op === "+=") v = (typeof env[s.name] === "string" ? String(env[s.name]) + String(v) : (Number(env[s.name]) || 0) + v);
          else if (s.op === "-=") v = (Number(env[s.name]) || 0) - v;
          else if (s.op === "*=") v = (Number(env[s.name]) || 0) * v;
          else if (s.op === "/=") v = (Number(env[s.name]) || 0) / v;
          env[s.name] = v;
          rec(s.no, "خلّينا " + s.name + " = " + fmtVal(v));
          return;
        }
        case "append": {
          if (!Array.isArray(env[s.name])) throw TErr(s.no, '"' + s.name + '" مش قائمة، مينفعش تضيف فيه');
          var av = evalExpr(parseExpr(s.expr, s.no), env, s.no);
          env[s.name].push(av);
          rec(s.no, "ضفنا " + fmtVal(av) + " جوّه " + s.name);
          return;
        }
        case "print": {
          var parts = splitArgs(s.args).map(function (a) {
            return fmtVal(evalExpr(parseExpr(a, s.no), env, s.no));
          });
          var line = parts.join(" ");
          out.push(line);
          rec(s.no, 'طبعنا: "' + line + '"');
          return;
        }
        case "if": {
          var cond = truthy(evalExpr(parseExpr(s.cond, s.no), env, s.no));
          if (cond) {
            rec(s.no, "الشرط " + s.cond.trim() + " صح ✔ فدخلنا جوه");
            execList(s.body);
            return;
          }
          for (var i = 0; i < (s.elifs || []).length; i++) {
            var el = s.elifs[i];
            if (truthy(evalExpr(parseExpr(el.cond, el.no), env, el.no))) {
              rec(el.no, "الشرط " + el.cond.trim() + " صح ✔");
              execList(el.body);
              return;
            }
          }
          if (s.els) {
            rec(s.els.no, "مفيش شرط اتحقق، دخلنا في else");
            execList(s.els.body);
          } else {
            rec(s.no, "الشرط " + s.cond.trim() + " مش صح ✘ فعدّينا الـ if");
          }
          return;
        }
        case "while": {
          var guard = 0;
          for (;;) {
            var ok = truthy(evalExpr(parseExpr(s.cond, s.no), env, s.no));
            if (!ok) {
              rec(s.no, "الشرط " + s.cond.trim() + " بقى مش صح، الحلقة خلصت");
              break;
            }
            if (guard++ > 300) throw TErr(s.no, "الحلقة دي شكلها مش بتخلص (بتلف أكتر من 300 مرة)");
            rec(s.no, "الشرط " + s.cond.trim() + " صح، لفة رقم " + guard);
            try {
              execList(s.body);
            } catch (e) {
              if (e && e.bmBreak) break;
              if (e && e.bmCont) continue;
              throw e;
            }
          }
          return;
        }
        case "for": {
          var list = evalExpr(parseExpr(s.it, s.no), env, s.no);
          if (!Array.isArray(list)) throw TErr(s.no, "for محتاجة قائمة أو range()");
          var n = 0;
          for (var j = 0; j < list.length; j++) {
            env[s.name] = list[j];
            rec(s.no, "لفة رقم " + (++n) + ": " + s.name + " = " + fmtVal(list[j]));
            try {
              execList(s.body);
            } catch (e) {
              if (e && e.bmBreak) break;
              if (e && e.bmCont) continue;
              throw e;
            }
          }
          return;
        }
        case "forjs": {
          env[s.name] = evalExpr(parseExpr(s.from, s.no), env, s.no);
          var g = 0;
          for (;;) {
            var okj = truthy(evalExpr(parseExpr(s.cond, s.no), env, s.no));
            if (!okj) {
              rec(s.no, "الشرط " + s.cond.trim() + " بقى مش صح، الحلقة خلصت");
              break;
            }
            if (g++ > 300) throw TErr(s.no, "الحلقة دي شكلها مش بتخلص");
            rec(s.no, "لفة رقم " + g + ": " + s.name + " = " + fmtVal(env[s.name]));
            try {
              execList(s.body);
            } catch (e) {
              if (e && e.bmBreak) break;
              if (e && e.bmCont) {
                /* fallthrough to incr */
              } else throw e;
            }
            env[s.name] = (Number(env[s.name]) || 0) + s.incr;
          }
          return;
        }
        case "break": {
          var eb = new Error("break");
          eb.bmBreak = true;
          throw eb;
        }
        case "continue": {
          var ec = new Error("continue");
          ec.bmCont = true;
          throw ec;
        }
        case "pass":
          rec(s.no, "pass — مفيش حاجة");
          return;
      }
      throw TErr(s.no, "حاجة مش مفهومة");
    }
    function splitArgs(s) {
      var out2 = [],
        depth = 0,
        buf = "",
        q = null;
      for (var i = 0; i < s.length; i++) {
        var c = s[i];
        if (q) {
          buf += c;
          if (c === q && s[i - 1] !== "\\") q = null;
          continue;
        }
        if (c === '"' || c === "'") {
          q = c;
          buf += c;
          continue;
        }
        if (c === "(" || c === "[") depth++;
        if (c === ")" || c === "]") depth--;
        if (c === "," && depth === 0) {
          out2.push(buf);
          buf = "";
          continue;
        }
        buf += c;
      }
      if (buf.trim()) out2.push(buf);
      return out2;
    }
    execList(prog);
    rec(-1, "خلص الكود ✅");
    return { steps: steps, out: out };
  }

  F8.theatre = { parsePy: parsePy, parseJS: parseJS, run: runProgram, evalExpr: evalExpr, parseExpr: parseExpr, fmtVal: fmtVal };

  /* ---------- شاشة المسرح ---------- */
  var THEATRE_EX = [
    {
      name: "متغيرات وحساب",
      lang: "py",
      code: "x = 5\ny = 3\ntotal = x + y\nprint(total)"
    },
    {
      name: "شرط if",
      lang: "py",
      code: 'age = 15\nif age >= 18:\n    print("كبير")\nelse:\n    print("صغير")'
    },
    {
      name: "حلقة for",
      lang: "py",
      code: "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)"
    },
    {
      name: "قائمة",
      lang: "py",
      code: "a = [1, 2]\na.append(3)\nprint(a[2])\nprint(len(a))"
    },
    {
      name: "while",
      lang: "py",
      code: "n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1"
    },
    {
      name: "جافاسكريبت for",
      lang: "js",
      code: "let score = 0;\nfor (let i = 1; i <= 3; i++) {\n  score = score + i;\n}\nconsole.log(score);"
    },
    {
      name: "جافاسكريبت if",
      lang: "js",
      code: 'let x = 7;\nif (x > 5) {\n  console.log("كبير");\n} else {\n  console.log("صغير");\n}'
    }
  ];
  F8.THEATRE_EX = THEATRE_EX;

  function theatreScreen(code, lang) {
    openScreen("مسرح الكود", function (body, ctx) {
      var st = { lang: lang || "py", steps: [], idx: -1, playing: false, timer: null, speed: 700 };
      var chips = el("div", "bm8row wrap");
      THEATRE_EX.forEach(function (ex) {
        var c = el("button", "bm8x", ex.name);
        c.type = "button";
        c.onclick = function () {
          ed.value = ex.code;
          st.lang = ex.lang;
          langToggle();
          build();
        };
        chips.appendChild(c);
      });
      var langRow = el("div", "bm8row");
      var bPy = el("button", "bm8x p", "بايثون");
      var bJs = el("button", "bm8x", "جافاسكريبت");
      bPy.type = bJs.type = "button";
      bPy.onclick = function () {
        st.lang = "py";
        langToggle();
      };
      bJs.onclick = function () {
        st.lang = "js";
        langToggle();
      };
      function langToggle() {
        bPy.className = "bm8x" + (st.lang === "py" ? " p" : "");
        bJs.className = "bm8x" + (st.lang === "js" ? " p" : "");
      }
      add(langRow, bPy, bJs);
      var ed = el("textarea", "bm8code");
      ed.dir = "ltr";
      ed.spellcheck = false;
      ed.value = code || THEATRE_EX[0].code;
      var runBtn = el("button", "bm8b p wide", "▶ شغّل الكود");
      runBtn.type = "button";
      var stage = el("div");
      add(body, el("p", "bm8mute", "اكتب كود بسيط أو اختار مثال، وشوفه بيتنفذ قدامك: المتغيرات بتظهر في صناديق والقيم بتتغير سطر سطر."), langRow, chips, ed, runBtn, stage);
      ctx.scrollTop();

      function stopPlay() {
        st.playing = false;
        if (st.timer) clearInterval(st.timer);
        st.timer = null;
        playBtn && (playBtn.textContent = "▶");
      }

      var playBtn = null,
        codeView = null,
        varsBox = null,
        outBox = null,
        noteEl = null,
        lineEls = [],
        stepLbl = null;

      function build() {
        stopPlay();
        clear(stage);
        var res;
        try {
          res = runProgram(ed.value, st.lang);
        } catch (e) {
          var c = el("div", "bm8card");
          c.style.borderColor = "#ff6b6b";
          add(c, el("b", null, "الكود ده مش هينفع يتنفذ"), el("p", null, (e && e.message) || String(e)), el("p", "bm8mute", "عدّل الكود وجرب تاني."));
          stage.appendChild(c);
          return;
        }
        st.steps = res.steps;
        st.idx = -1;
        var lines = ed.value.replace(/\r/g, "").split("\n");
        codeView = el("div");
        lineEls = lines.map(function (t, i) {
          var d = el("div", "bm8line");
          var n = el("span", "ln", String(i + 1));
          var c = el("span", null, t || " ");
          add(d, n, c);
          codeView.appendChild(d);
          return d;
        });
        varsBox = el("div", "bm8vars");
        outBox = el("div", "bm8out", "المخرجات هتظهر هنا");
        noteEl = el("div", "bm8card t");
        noteEl.appendChild(el("p", "bm8mute", "دوس شغّل وهنشرح لك كل خطوة"));
        stepLbl = el("p", "bm8mute", "0 / " + st.steps.length);

        var ctrl = el("div", "bm8row");
        var back = el("button", "bm8x", "⟲");
        var prevB = el("button", "bm8x", "⏮");
        playBtn = el("button", "bm8x p", "▶");
        var nextB = el("button", "bm8x", "⏭");
        [back, prevB, playBtn, nextB].forEach(function (b) {
          b.type = "button";
          ctrl.appendChild(b);
        });
        back.onclick = function () {
          stopPlay();
          st.idx = -1;
          paint();
        };
        prevB.onclick = function () {
          stopPlay();
          st.idx = Math.max(-1, st.idx - 1);
          paint();
        };
        nextB.onclick = function () {
          stopPlay();
          st.idx = Math.min(st.steps.length - 1, st.idx + 1);
          paint();
        };
        playBtn.onclick = function () {
          if (st.playing) {
            stopPlay();
            return;
          }
          if (st.idx >= st.steps.length - 1) st.idx = -1;
          st.playing = true;
          playBtn.textContent = "⏸";
          paint();
          st.timer = setInterval(function () {
            if (st.idx >= st.steps.length - 1) {
              stopPlay();
              return;
            }
            st.idx++;
            paint();
          }, st.speed);
        };
        var spd = el("button", "bm8x", "سرعة ×1");
        spd.type = "button";
        var speeds = [700, 380, 180];
        var si = 0;
        spd.onclick = function () {
          si = (si + 1) % 3;
          st.speed = speeds[si];
          spd.textContent = "سرعة ×" + (si + 1);
          if (st.playing) {
            var was = st.playing;
            stopPlay();
            playBtn.onclick();
          }
        };
        ctrl.appendChild(spd);
        add(stage, section("الكود"), codeView, ctrl, stepLbl, section("المتغيرات"), varsBox, section("الشرح"), noteEl, section("المخرجات"), outBox);
        paint();
      }

      function paint() {
        var s = st.steps[st.idx];
        lineEls.forEach(function (d, i) {
          d.className = "bm8line" + (s && i === s.line ? " cur" : s && i < s.line ? "" : "");
        });
        if (!s) {
          clear(varsBox);
          varsBox.appendChild(el("span", "bm8mute", "لسه مفيش متغيرات"));
          clear(noteEl);
          noteEl.appendChild(el("p", "bm8mute", "دوس شغّل أو ⏭ عشان تبدأ"));
          outBox.textContent = "المخرجات هتظهر هنا";
          if (stepLbl) stepLbl.textContent = "0 / " + st.steps.length;
          return;
        }
        clear(varsBox);
        if (!s.vars.length) varsBox.appendChild(el("span", "bm8mute", "مفيش متغيرات لسه"));
        s.vars.forEach(function (v) {
          var d = el("div", "bm8var" + (v.changed ? " chg" : ""));
          add(d, el("b", null, v.name), el("span", null, v.val));
          varsBox.appendChild(d);
        });
        clear(noteEl);
        noteEl.appendChild(el("p", null, s.note));
        outBox.textContent = s.out.length ? s.out.join("\n") : "لسه مفيش مخرجات";
        stepLbl.textContent = Math.min(st.idx + 1, st.steps.length) + " / " + st.steps.length;
        if (s.line >= 0 && lineEls[s.line]) {
          var el2 = lineEls[s.line];
          var top = el2.offsetTop - 120;
          if (top > 0) stage.parentNode.parentNode.scrollTop = stage.parentNode.parentNode.scrollTop + top - (stage.parentNode.parentNode.scrollTop - 0);
        }
      }

      runBtn.onclick = build;
      build();
    });
  }
  F8.theatreScreen = theatreScreen;
  /* ============================================================
     F4) عم بشندي بيسألك — هو يسأل وانت تشرح بكلامك، وهو يصحح
     ============================================================ */
  var CONCEPTS = [
    { id: "var", q: "يعني إيه «متغير» في البرمجة؟ اشرحلي بكلامك كأني صاحبك مش مدرس.", keys: ["علبة", "اسم", "قيمة", "بيتخزن", "بيتغير", "مكان"], ideal: "المتغير اسم بنحط جواه قيمة، ونقدر نغيّرها بعدين." },
    { id: "letconst", q: "إيه الفرق بين let و const؟", keys: ["تتغير", "ثابت", "مش بتتغير", "تعديل", "let", "const"], ideal: "let بتتغير، const ثابتة مينفعش تغيرها." },
    { id: "for", q: "اشرحلي الحلقة for كأنك بتشرحها لصاحبك اللي مش بيفهم برمجة.", keys: ["تكرر", "تكرار", "مرات", "لفة", "تلف", "نفس"], ideal: "for بتكرر نفس الكود عدد مرات معين." },
    { id: "eq", q: "إيه الفرق بين = و == في البرمجة؟", keys: ["تعيين", "تخزين", "مقارنة", "بتساوي", "بتقارن", "بتحط"], ideal: "= بتحط قيمة، == بتقارن." },
    { id: "list", q: "يعني إيه قائمة (list)؟ وامتى تستخدمها؟", keys: ["مجموعة", "أكتر", "عناصر", "كذا قيمة", "قيم", "ترتيب"], ideal: "القائمة بتحفظ كذا قيمة مع بعض." },
    { id: "if", q: "إيه اللي بيحصل جوّه الـ if؟", keys: ["شرط", "لو", "صح", "بتنفذ", "بتعمل"], ideal: "لو الشرط صح ينفذ اللي جواه، لو غلط يعديه." },
    { id: "func", q: "ليه بنستخدم الدوال (functions) بدل ما نكتب نفس الكود كل مرة؟", keys: ["تكرار", "تاني", "استخدام", "تنظيم", "مختصر", "مرة"], ideal: "عشان نكتب الكود مرة ونستخدمه كتير." },
    { id: "printret", q: "إيه الفرق بين print و return؟", keys: ["يطبع", "على الشاشة", "يرجع", "قيمة", "بترجع"], ideal: "print بتطبع على الشاشة، return بترجع قيمة للكود." },
    { id: "index", q: "يعني إيه index في القائمة؟ وليه بيبدأ من 0؟", keys: ["رقم", "ترتيب", "مكان", "أول", "صفر", "0"], ideal: "index هو رقم مكان العنصر، وأول عنصر رقمه 0." },
    { id: "loops", q: "إمتى تستخدم while وإمتى تستخدم for؟", keys: ["عدد", "معروف", "مرات", "طول", "شرط", "مش عارف"], ideal: "for لما تعرف عدد المرات، while لما تستنى شرط." },
    { id: "err", q: "إيه معنى إن الكود بيديني error؟", keys: ["غلط", "مش فاهم", "مشروع", "وقف", "مش شغال", "خطأ"], ideal: "الكود فيه حاجة غلط فالمفسر وقف وقالك فين." },
    { id: "str", q: "يعني إيه نص (string)؟ وإزاي بنكتبه؟", keys: ["تنصيص", "كلام", "حروف", "نص", "علامات"], ideal: "النص كلام بين علامات تنصيص." },
    { id: "debug", q: "لو الكود بتاعك مش شغال، بتعمل إيه الأول؟", keys: ["أقرا", "الغلط", "أشوف", "أطبع", "أجرب", "سطر"], ideal: "تقرا رسالة الغلط وتشوف السطر وتطبع القيم وتجرب." },
    { id: "loopbreak", q: "إيه الفرق بين break و continue جوه الحلقة؟", keys: ["توقف", "تخرج", "تكمل", "تعدي", "لفة"], ideal: "break تخرج من الحلقة خالص، continue تعدي اللفة دي وتكمل." }
  ];
  F8.CONCEPTS = CONCEPTS;

  var ASK_SYS = [
    "انت عم بشندي، مدرس برمجة مصري بيهزر وبیشجع، بتشرح بالعامية المصرية.",
    "التلميذ هيسألك انت سألته سؤال، وهو جاوب بكلامه. انت مهمتك تقيّم فهمه الحقيقي مش تحفظ كلمات.",
    "رد بـ JSON بس من غير أي كلام بره:",
    '{"score":0-10,"good":"اللي فهمه صح في جملة","missing":"اللي ناقص أو غلط في جملة أو اتنين","reply":"ردك بالمصري، جملتين تلاتة، مشجع وبسيط"}',
    "لو الإجابة صح وكاملة خلي score من 8 لـ 10. لو فيها جزء صح score 5-7. لو غلط خالص أو ملهاش علاقة 0-3. متدّيش درجات لمجرد إنه كتب كلمات مفتاحية."
  ].join("\n");

  function heuristicScore(ans, c) {
    var t = String(ans || "").trim();
    if (t.length < 6) return { score: 1, good: "", missing: "الإجابة قصيرة جداً.", reply: "اكتب/اتكلم شوية أكتر يا صاحبي، عايز أفهم انت فهمت إيه." };
    var hit = c.keys.filter(function (k) {
      return t.indexOf(k) > -1;
    });
    var ratio = hit.length / Math.max(3, c.keys.length);
    var lenBonus = Math.min(1, t.length / 120);
    var score = Math.round(Math.min(9, 2 + ratio * 6 + lenBonus * 2));
    return {
      score: score,
      good: hit.length ? "ذكرت: " + hit.slice(0, 3).join("، ") : "",
      missing: score < 7 ? "الإجابة ناقصة شوية. الصح: " + c.ideal : "",
      reply: score >= 7 ? "برافو، فهمك صح. " + c.ideal : "قربت. " + c.ideal + " جرب تعيدها بكلامك."
    };
  }
  F8.heuristicScore = heuristicScore;

  function dictation(onText, btn) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      toast("الكتابة بالصوت مش متاحة هنا — اكتب عادي");
      return null;
    }
    var rec = new SR();
    rec.lang = "ar-EG";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onstart = function () {
      if (btn) btn.className = "bm8mic rec";
      toast("اتكلم دلوقتي 🎤");
    };
    rec.onerror = function () {
      if (btn) btn.className = "bm8mic";
      toast("مش سامعك، جرب تاني أو اكتب");
    };
    rec.onend = function () {
      if (btn) btn.className = "bm8mic";
    };
    rec.onresult = function (e) {
      var txt = "";
      for (var i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript + " ";
      onText(txt.trim());
    };
    try {
      rec.start();
    } catch (e) {
      toast("مش عارف أفتح المايك");
    }
    return rec;
  }
  F8.dictation = dictation;

  function askMeScreen() {
    openScreen("عم بشندي بيسألك", function (body, ctx) {
      var pool = CONCEPTS.slice();
      var cur = null;
      var log = el("div");

      function nextQ() {
        if (!pool.length) pool = CONCEPTS.slice();
        cur = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        clear(body);
        var intro = mascotBubble("دلوقتي أنا هسألك، وانت تشرحلي بكلامك.\n" + cur.q, "");
        var ta = el("textarea", "bm8ta");
        ta.placeholder = "اكتب شرحك بالمصري... أو دوس 🎤 واتكلم";
        var mic = el("button", "bm8mic", "🎤");
        mic.type = "button";
        var listening = null;
        mic.onclick = function () {
          if (listening) {
            try {
              listening.stop();
            } catch (e) {}
            listening = null;
            mic.className = "bm8mic";
            return;
          }
          listening = dictation(function (t) {
            ta.value = t;
          }, mic);
          setTimeout(function () {
            listening = null;
          }, 15000);
        };
        var send = el("button", "bm8b p wide", "ابعت إجابتك");
        send.type = "button";
        var out = el("div");
        send.onclick = function () {
          var ans = ta.value.trim();
          if (!ans) {
            toast("اكتب إجابتك الأول");
            return;
          }
          send.disabled = true;
          clear(out);
          var spin = el("p", "bm8mute");
          add(spin, el("span", "bm8spin"), document.createTextNode(" عم بشندي بيقرا إجابتك..."));
          out.appendChild(spin);
          aiJSON(ASK_SYS, [{ role: "user", content: "السؤال: " + cur.q + "\nإجابة التلميذ: " + ans }])
            .then(function (j) {
              if (typeof j.score !== "number") throw new Error("bad");
              grade(Math.max(0, Math.min(10, Math.round(j.score))), j.good, j.missing, j.reply);
            })
            .catch(function () {
              var h = heuristicScore(ans, cur);
              grade(h.score, h.good, h.missing, h.reply + "\n(الذكاء الاصطناعي مش متاح دلوقتي، فده تقييم مبدئي)");
            });
        };
        function grade(score, good, missing, reply) {
          clear(out);
          var mood = score >= 7 ? "good" : score <= 3 ? "bad" : "";
          var b = mascotBubble(reply, mood);
          out.appendChild(b);
          var card = el("div", "bm8card");
          add(card, el("b", null, "التقييم: " + score + "/10"));
          if (good) card.appendChild(el("p", null, "✔ " + good));
          if (missing) card.appendChild(el("p", null, "✏ " + missing));
          out.appendChild(card);
          if (score >= 7) {
            var pts = addPts(8, "ask:" + cur.id + ":" + new Date().toISOString().slice(0, 10));
            if (pts) out.appendChild(el("p", "bm8y", "+8 نقطة"));
            say("correct", "برافو عليك! إجابة صح، كمّل كده.");
          } else if (score >= 4) {
            addPts(3, null);
            say("close", "قربت أوي، بس فيه حاجة صغيرة غلط. جرّب تاني.");
          } else {
            say("cheer", "متزعلش، الغلط جزء من التعلم. بص معايا تاني.");
          }
          var again = el("button", "bm8b wide", "سؤال تاني ←");
          again.type = "button";
          again.onclick = nextQ;
          out.appendChild(again);
          var retry = el("button", "bm8b wide", "أجاوب تاني على نفس السؤال");
          retry.type = "button";
          retry.onclick = function () {
            pool.push(cur);
            nextQ();
          };
          if (score < 7) out.appendChild(retry);
          send.disabled = false;
        }
        var row = el("div", "bm8row");
        row.appendChild(mic);
        row.appendChild(send);
        send.className = "bm8b p";
        send.style.flex = "1";
        add(body, intro, ta, row, out);
        ctx.scrollTop();
        if (!window.__bm8AskedIntro) {
          window.__bm8AskedIntro = 1;
          setTimeout(function () {
            say("intro", "أنا عم بشندي، وهفضل معاك لحد ما تبقى مبرمج.");
          }, 400);
        }
      }
      nextQ();
    });
  }
  F8.askMeScreen = askMeScreen;
  /* ============================================================
     F5) بيت البرمجة — كل درس تخلصه بيفتح أوضة في بيتك
     ============================================================ */
  var ROOMS = [
    { n: "أساس البيت", i: "🧱" },
    { n: "أوضة النوم", i: "🛏️" },
    { n: "المطبخ", i: "🍳" },
    { n: "الصالة", i: "🛋️" },
    { n: "الحمام", i: "🚿" },
    { n: "أوضة المكتب", i: "💻" },
    { n: "الشرفة", i: "🌇" },
    { n: "الحديقة", i: "🌳" },
    { n: "الجراج", i: "🚗" },
    { n: "أوضة الألعاب", i: "🎮" },
    { n: "السطح", i: "🌤️" },
    { n: "المكتبة", i: "📚" },
    { n: "البيسين", i: "🏊" },
    { n: "الاستوديو", i: "🎬" },
    { n: "برج الطربوش", i: "🎩" },
    { n: "أوضة السينما", i: "🎥" },
    { n: "بيت الأحلام", i: "🏰" }
  ];
  F8.ROOMS = ROOMS;

  function houseCount() {
    var cloud = Number(store("bm8.house")) || 0;
    return Math.max(cloud, Math.min(ROOMS.length, lessonsDone()));
  }
  function syncHouse() {
    var local = houseCount();
    store("bm8.house", local);
    if (!uid()) return Promise.resolve(local);
    return fsGet("house/" + uid())
      .then(function (u) {
        var c = (u && Number(u.count)) || 0;
        var m = Math.max(local, c);
        if (m !== c) {
          fsPatch("house/" + uid(), { count: m, ts: Date.now() }, ["count", "ts"]).catch(function () {});
        }
        store("bm8.house", m);
        return m;
      })
      .catch(function () {
        return local;
      });
  }
  F8.houseCount = houseCount;

  function houseSVG(count, size, onTap) {
    var n = 4,
      cell = 64,
      pad = 6,
      w = n * cell + pad * 2,
      rows = Math.ceil(ROOMS.length / n),
      bodyH = rows * cell + pad * 2;
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + w + " " + (bodyH + 54));
    svg.setAttribute("width", size || w);
    svg.setAttribute("height", ((bodyH + 54) * (size || w)) / w);
    svg.style.display = "block";
    var roof = document.createElementNS(ns, "polygon");
    roof.setAttribute("points", w / 2 + ",0 " + w + ",50 0,50");
    roof.setAttribute("fill", "#17b6a3");
    svg.appendChild(roof);
    var cap = document.createElementNS(ns, "rect");
    cap.setAttribute("x", w / 2 - 16);
    cap.setAttribute("y", 6);
    cap.setAttribute("width", 32);
    cap.setAttribute("height", 14);
    cap.setAttribute("rx", 4);
    cap.setAttribute("fill", "#ffc928");
    svg.appendChild(cap);
    var body = document.createElementNS(ns, "rect");
    body.setAttribute("x", 4);
    body.setAttribute("y", 50);
    body.setAttribute("width", w - 8);
    body.setAttribute("height", bodyH + 2);
    body.setAttribute("rx", 8);
    body.setAttribute("fill", "#18305a");
    body.setAttribute("stroke", "#2a4573");
    body.setAttribute("stroke-width", "2");
    svg.appendChild(body);
    ROOMS.forEach(function (r, i) {
      var col = i % n,
        row = Math.floor(i / n);
      var x = pad + col * cell,
        y = 50 + pad + row * cell;
      var g = document.createElementNS(ns, "g");
      g.setAttribute("class", "bm8room" + (i < count ? "" : " bm8lock"));
      var rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", x + 3);
      rect.setAttribute("y", y + 3);
      rect.setAttribute("width", cell - 8);
      rect.setAttribute("height", cell - 8);
      rect.setAttribute("rx", 10);
      rect.setAttribute("fill", i < count ? "#14523a" : "#12244a");
      rect.setAttribute("stroke", i < count ? "#3ddc84" : "#2a4573");
      rect.setAttribute("stroke-width", "2");
      g.appendChild(rect);
      var t = document.createElementNS(ns, "text");
      t.setAttribute("x", x + cell / 2 - 1);
      t.setAttribute("y", y + cell / 2 + 4);
      t.setAttribute("text-anchor", "middle");
      t.setAttribute("font-size", "24");
      t.textContent = i < count ? r.i : "🔒";
      g.appendChild(t);
      if (onTap) {
        g.style.cursor = "pointer";
        g.addEventListener("click", function () {
          onTap(i, r);
        });
      }
      svg.appendChild(g);
    });
    return svg;
  }
  F8.houseSVG = houseSVG;

  function lessonForRoom(i) {
    try {
      var courses = (window.BM8API && window.BM8API.courses) || [];
      var all = [];
      courses.forEach(function (c) {
        (c.lessons || []).forEach(function (l) {
          all.push({ c: c.name, t: l.title });
        });
      });
      return all[i] || null;
    } catch (e) {
      return null;
    }
  }

  function houseScreen() {
    openScreen("بيت البرمجة", function (body, ctx) {
      var count = houseCount();
      var seen = Number(store("bm8.houseSeen")) || count;
      function paint() {
        clear(body);
        var card = el("div", "bm8card");
        card.style.borderColor = "#17b6a3";
        var svg = houseSVG(count, Math.min(360, (window.innerWidth || 380) - 80), function (i, r) {
          var info = el("div", "bm8card");
          clear(info);
          if (i < count) {
            var l = lessonForRoom(i);
            add(info, el("b", null, r.i + " " + r.n), el("p", "bm8mute", "فتحتها لما خلصت " + (l ? "درس «" + l.t + "» في " + l.c : "درس رقم " + (i + 1))));
          } else {
            add(info, el("b", null, "🔒 " + r.n), el("p", "bm8mute", "لسه مقفولة. خلّص درس جديد وهتفتح."));
          }
          var old = body.querySelector(".bm8roominfo");
          if (old) old.parentNode.removeChild(old);
          info.className += " bm8roominfo";
          body.insertBefore(info, svg);
        });
        add(card, svg, el("p", "bm8center bm8y", count + " من " + ROOMS.length + " أوضة اتفتحت"));
        var nxt = ROOMS[count];
        if (nxt) card.appendChild(el("p", "bm8mute center", "فاضل درس واحد ويفتح: " + nxt.i + " " + nxt.n));
        else card.appendChild(el("p", "bm8y", "بيتك كمّل! كل الأوض فتحت 🏰"));
        add(body, el("p", "bm8mute", "كل درس بتخلصه في التطبيق بيفتح أوضة في بيتك، وبتفضل مفتوحة على طول — وبتتزامن مع حسابك لو سجلت دخول."), card);
        var sync = el("button", "bm8b wide", "🔄 زامن بيتي مع حسابي");
        sync.type = "button";
        sync.onclick = function () {
          syncHouse().then(function (c) {
            count = Math.max(count, c);
            toast("اتزامن ✓");
            paint();
          });
        };
        body.appendChild(sync);
        if (!uid()) {
          body.appendChild(el("p", "bm8mute", "من غير حساب، البيت بيتحفظ على الموبايل ده بس."));
        }
      }
      paint();
      syncHouse().then(function (c) {
        if (c > count) {
          count = c;
          paint();
        }
        if (count > seen) {
          store("bm8.houseSeen", count);
          say("levelup", "خلّصت الدرس! طلعت مستوى جديد يا وحش.");
          toast("أوضة جديدة اتفتحت! 🏠");
        }
      });
    });
  }
  F8.houseScreen = houseScreen;
  /* ============================================================
     F6) تحدّي مع نفسك — بنسجل إجاباتك ونقارنها بنفسك من 30 يوم
     ============================================================ */
  var SELFQ = [
    { t: "متغيرات", q: "إزاي بنعرّف متغير في بايثون؟", o: ["x = 5", "x == 5", "let x = 5", "var x: 5"], a: 0 },
    { t: "متغيرات", q: "إيه اللي مش مسموح كاسم متغير؟", o: ["user_name", "name2", "2name", "total"], a: 2 },
    { t: "متغيرات", q: "لو x = 3 وبعدين x = 7، قيمة x إيه؟", o: ["3", "7", "10", "غلط"], a: 1 },
    { t: "حسابات", q: "ناتج 7 // 2 في بايثون؟", o: ["3.5", "3", "4", "1"], a: 1 },
    { t: "حسابات", q: "ناتج 10 % 3؟", o: ["3", "1", "0", "3.33"], a: 1 },
    { t: "حسابات", q: "إزاي نرفع رقم للأس في بايثون؟", o: ["2 ^ 3", "2 ** 3", "2 * 3", "pow 2 3"], a: 1 },
    { t: "شروط", q: "إيه اللي لازم يكون آخر سطر if؟", o: ["فاصلة", "نقطتين :", "قوس )", "مفيش حاجة"], a: 1 },
    { t: "شروط", q: "لو الشرط مش صح وفيه else، بيتنفذ إيه؟", o: ["اللي جوه if", "اللي جوه else", "مفيش حاجة", "الاتنين"], a: 1 },
    { t: "شروط", q: "إيه الفرق بين = و ==؟", o: ["مفيش فرق", "= تعيين و == مقارنة", "العكس", "== للأرقام بس"], a: 1 },
    { t: "شروط", q: "and معناها إيه؟", o: ["أي شرط صح", "الشرطين لازم صح", "النفي", "أو"], a: 1 },
    { t: "حلقات", q: "range(3) بتطلع إيه؟", o: ["1 2 3", "0 1 2", "0 1 2 3", "3"], a: 1 },
    { t: "حلقات", q: "إيه اللي بيوقف الحلقة خالص؟", o: ["continue", "break", "pass", "return"], a: 1 },
    { t: "حلقات", q: "continue بتعمل إيه؟", o: ["تخرج من الحلقة", "تعدي اللفة دي وتكمل", "توقف البرنامج", "تعيد من الأول"], a: 1 },
    { t: "حلقات", q: "while محتاجة إيه عشان تخلص؟", o: ["شرط يبقى غلط في يوم", "break دايماً", "range", "مفيش"], a: 0 },
    { t: "قوائم", q: "أول عنصر في القائمة رقمه كام؟", o: ["1", "0", "حسب القائمة", "-1"], a: 1 },
    { t: "قوائم", q: "إزاي نضيف عنصر في آخر قائمة بايثون؟", o: ["a.push(3)", "a.append(3)", "a.add(3)", "a + 3"], a: 1 },
    { t: "قوائم", q: "len([1,2,3]) بتساوي؟", o: ["2", "3", "4", "6"], a: 1 },
    { t: "قوائم", q: "a = [1,2,3]، a[1] بتساوي؟", o: ["1", "2", "3", "غلط"], a: 1 },
    { t: "دوال", q: "الدالة بترجع قيمة بـ إيه؟", o: ["print", "return", "input", "pass"], a: 1 },
    { t: "دوال", q: "print بتعمل إيه؟", o: ["بترجع قيمة", "بتطبع على الشاشة", "بتعرّف متغير", "بتقارن"], a: 1 },
    { t: "دوال", q: "def add(a, b): معناها إيه؟", o: ["دالة اسمها add بتاخد باراميترين", "متغير اسمه def", "حلقة", "شرط"], a: 0 },
    { t: "جافاسكريبت", q: "إزاي بنطبع في الكونسول؟", o: ["print()", "console.log()", "log.console()", "echo"], a: 1 },
    { t: "جافاسكريبت", q: "let و const الفرق؟", o: ["مفيش", "let بتتغير و const لأ", "const بتتغير", "let للأرقام بس"], a: 1 },
    { t: "جافاسكريبت", q: "طول القائمة في جافاسكريبت؟", o: ["a.len", "a.length", "len(a)", "a.size()"], a: 1 }
  ];
  F8.SELFQ = SELFQ;

  function loadHist() {
    var h = store("bm8.hist");
    return Array.isArray(h) ? h : [];
  }
  function saveHist(h) {
    h = h.slice(-30);
    store("bm8.hist", h);
    if (uid()) {
      fsPatch("hist/" + uid(), { attempts: h, ts: Date.now() }, ["attempts", "ts"]).catch(function () {});
    }
    return h;
  }
  function pullHist() {
    if (!uid()) return Promise.resolve(loadHist());
    return fsGet("hist/" + uid())
      .then(function (d) {
        var cloud = (d && Array.isArray(d.attempts)) ? d.attempts : [];
        var local = loadHist();
        var map = {};
        cloud.concat(local).forEach(function (a) {
          if (a && a.ts) map[a.ts] = a;
        });
        var all = Object.keys(map)
          .map(function (k) {
            return map[k];
          })
          .sort(function (a, b) {
            return a.ts - b.ts;
          });
        store("bm8.hist", all.slice(-30));
        return all;
      })
      .catch(function () {
        return loadHist();
      });
  }
  function chartSVG(attempts) {
    var ns = "http://www.w3.org/2000/svg";
    var w = 320,
      h = 140,
      pad = 22;
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("width", "100%");
    svg.style.cssText = "display:block;background:#0a1630;border-radius:12px;border:1px solid #2a4573";
    var axis = document.createElementNS(ns, "line");
    axis.setAttribute("x1", pad);
    axis.setAttribute("y1", h - pad);
    axis.setAttribute("x2", w - pad);
    axis.setAttribute("y2", h - pad);
    axis.setAttribute("stroke", "#2a4573");
    svg.appendChild(axis);
    if (attempts.length < 2) {
      var t = document.createElementNS(ns, "text");
      t.setAttribute("x", w / 2);
      t.setAttribute("y", h / 2);
      t.setAttribute("fill", "#b9c6de");
      t.setAttribute("font-size", "13");
      t.setAttribute("text-anchor", "middle");
      t.textContent = "محتاج محاولتين على الأقل عشان نشوف الخط";
      svg.appendChild(t);
      return svg;
    }
    var pts = attempts.map(function (a, i) {
      var x = pad + ((w - pad * 2) * i) / (attempts.length - 1);
      var pct = a.total ? a.score / a.total : 0;
      var y = h - pad - (h - pad * 2) * pct;
      return [x, y, pct];
    });
    var pl = document.createElementNS(ns, "polyline");
    pl.setAttribute("points", pts.map(function (p) { return p[0] + "," + p[1]; }).join(" "));
    pl.setAttribute("fill", "none");
    pl.setAttribute("stroke", "#ffc928");
    pl.setAttribute("stroke-width", "3");
    pl.setAttribute("stroke-linejoin", "round");
    svg.appendChild(pl);
    pts.forEach(function (p) {
      var c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", p[0]);
      c.setAttribute("cy", p[1]);
      c.setAttribute("r", 4);
      c.setAttribute("fill", "#17b6a3");
      svg.appendChild(c);
    });
    return svg;
  }
  F8.chartSVG = chartSVG;

  function compareAttempts(cur, hist) {
    var now = cur.ts;
    var month = 25 * 864e5;
    var old = null;
    for (var i = 0; i < hist.length; i++) {
      if (hist[i].ts !== cur.ts && now - hist[i].ts >= month) {
        old = hist[i];
        break;
      }
    }
    if (!old) {
      var prev = null;
      for (var j = hist.length - 1; j >= 0; j--) {
        if (hist[j].ts !== cur.ts) {
          prev = hist[j];
          break;
        }
      }
      if (!prev) return { kind: "first" };
      return { kind: "recent", old: prev, days: Math.round((now - prev.ts) / 864e5) };
    }
    return { kind: "month", old: old, days: Math.round((now - old.ts) / 864e5) };
  }
  F8.compareAttempts = compareAttempts;

  function selfScreen() {
    openScreen("تحدّي مع نفسك", function (body, ctx) {
      var hist = [];
      var cur = { ts: Date.now(), score: 0, total: 0, topics: {} };

      function intro() {
        clear(body);
        var c = el("div", "bm8card");
        add(
          c,
          el("b", null, "امتحن نفسك كل فترة، وشوف اتطورت إزاي"),
          el("p", null, "٨ أسئلة سريعة، بنسجل إجاباتك بالتاريخ. لما تعيدها بعد 30 يوم بنوريك إيه اللي اتحسن وإيه اللي نزل."),
          el("p", "bm8mute", "الأسئلة بتتغير كل مرة، والدرجات بتتسجل في حسابك.")
        );
        var start = el("button", "bm8b p wide", "يلا نبدأ التحدي");
        start.type = "button";
        start.onclick = startQuiz;
        add(body, c, start);
        pullHist().then(function (h) {
          hist = h;
          if (h.length) {
            var last = h[h.length - 1];
            body.appendChild(el("p", "bm8mute", "آخر محاولة: " + last.score + "/" + last.total + " — " + new Date(last.ts).toLocaleDateString("ar-EG")));
          }
        });
      }

      function startQuiz() {
        var qs = SELFQ.slice()
          .sort(function () {
            return Math.random() - 0.5;
          })
          .slice(0, 8);
        cur = { ts: Date.now(), score: 0, total: qs.length, topics: {} };
        var idx = 0;
        function ask() {
          if (idx >= qs.length) return finish();
          var q = qs[idx];
          clear(body);
          var bar = el("div", "bm8bar");
          var fill = el("i");
          fill.style.width = (idx / qs.length) * 100 + "%";
          bar.appendChild(fill);
          var card = el("div", "bm8card");
          add(card, el("p", "bm8mute", "سؤال " + (idx + 1) + " من " + qs.length + " — " + q.t), el("b", null, q.q));
          body.appendChild(bar);
          body.appendChild(card);
          var opts = el("div", "bm8game");
          q.o.forEach(function (o, i) {
            var b = el("button", "bm8choice", o);
            b.type = "button";
            b.onclick = function () {
              var ok = i === q.a;
              b.className = "bm8choice " + (ok ? "ok" : "no");
              if (!ok) {
                Array.prototype.forEach.call(opts.children, function (c2, j) {
                  if (j === q.a) c2.className = "bm8choice ok";
                });
              }
              if (!cur.topics[q.t]) cur.topics[q.t] = { ok: 0, total: 0 };
              cur.topics[q.t].total++;
              if (ok) {
                cur.score++;
                cur.topics[q.t].ok++;
              }
              setTimeout(function () {
                idx++;
                ask();
              }, ok ? 350 : 900);
            };
            opts.appendChild(b);
          });
          body.appendChild(opts);
          ctx.scrollTop();
        }
        ask();
      }

      function finish() {
        var pct = Math.round((cur.score / cur.total) * 100);
        hist.push(cur);
        hist = saveHist(hist);
        var cmp = compareAttempts(cur, hist);
        clear(body);
        var card = el("div", "bm8card");
        card.style.borderColor = "#17b6a3";
        add(card, el("b", null, "نتيجتك: " + cur.score + "/" + cur.total + " (" + pct + "%)"));
        var msg =
          pct >= 85 ? "جامد جداً! إنت فهمان." : pct >= 60 ? "كويس، بس فيه حاجات تراجعها." : "محتاج مراجعة، وده طبيعي في الأول.";
        card.appendChild(el("p", null, msg));
        body.appendChild(card);

        if (cmp.kind === "first") {
          body.appendChild(
            el("p", "bm8mute", "دي أول محاولة ليك. خليك عارف: لما تعيد التحدي بعد 30 يوم هنقارن ونقولك اتطورت في إيه بالظبط.")
          );
        } else {
          var oldPct = Math.round((cmp.old.score / cmp.old.total) * 100);
          var diff = pct - oldPct;
          var cc = el("div", "bm8card");
          var head = cmp.kind === "month" ? "مقارنة بنفسك من " + cmp.days + " يوم" : "مقارنة بآخر محاولة (من " + cmp.days + " يوم)";
          add(cc, el("b", null, head), el("p", "bm8y", "كنت " + oldPct + "% — دلوقتي " + pct + "% (" + (diff >= 0 ? "+" : "") + diff + "%)"));
          var topics = {};
          Object.keys(cur.topics).forEach(function (t) {
            topics[t] = 1;
          });
          Object.keys(cmp.old.topics || {}).forEach(function (t) {
            topics[t] = 1;
          });
          var up = [],
            down = [];
          Object.keys(topics).forEach(function (t) {
            var a1 = cur.topics[t] || { ok: 0, total: 0 },
              a0 = (cmp.old.topics || {})[t] || { ok: 0, total: 0 };
            var r1 = a1.total ? a1.ok / a1.total : 0,
              r0 = a0.total ? a0.ok / a0.total : 0;
            if (r1 > r0) up.push(t);
            else if (r1 < r0) down.push(t);
          });
          if (up.length) cc.appendChild(el("p", null, "📈 اتحسنت في: " + up.join("، ")));
          if (down.length) cc.appendChild(el("p", null, "📉 نزلت في: " + down.join("، ") + " — راجعها في الدروس."));
          if (!up.length && !down.length) cc.appendChild(el("p", "bm8mute", "نفس المستوى تقريباً. عايز تطلع؟ راجع الدروس وجرب تاني."));
          body.appendChild(cc);
          if (diff > 0) say("push", "شد حيلك، فاضل شوية وتوصل.");
        }

        body.appendChild(section("تطورك"));
        body.appendChild(chartSVG(hist.slice(-10)));
        var again = el("button", "bm8b p wide", "تحدي جديد");
        again.type = "button";
        again.onclick = startQuiz;
        body.appendChild(again);
        var home = el("button", "bm8b wide", "رجوع");
        home.type = "button";
        home.onclick = intro;
        body.appendChild(home);
        ctx.scrollTop();
        if (pct >= 60) say("correct", "برافو عليك! إجابة صح، كمّل كده.");
      }

      intro();
    });
  }
  F8.selfScreen = selfScreen;
  /* ============================================================
     F7) غرفة الكود — كذا واحد بيعدلوا نفس الكود في نفس الوقت
     (فايرستور + تحديث كل شوية. لو النت قطع: وضع القراءة بس)
     ============================================================ */
  var ROOM_COLORS = ["#ffc928", "#17b6a3", "#3ddc84", "#ff8a5b", "#8ab4ff", "#e37bff"];
  function roomCode() {
    var s = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 5; i++) out += s[Math.floor(Math.random() * s.length)];
    return out;
  }
  function myColor() {
    var id = uid() || "local";
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
    return ROOM_COLORS[h % ROOM_COLORS.length];
  }
  function lineOfCaret(ta) {
    try {
      var upto = ta.value.slice(0, ta.selectionStart || 0);
      return upto.split("\n").length;
    } catch (e) {
      return 1;
    }
  }

  function roomJoinScreen(preCode) {
    var pre = (preCode || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
    if (pre.length === 5) {
      enterRoom(pre);
      return;
    }
    openScreen("غرفة الكود", function (body, ctx) {
      var code = "";
      clear(body);
      var c = el("div", "bm8card");
      add(c, el("b", null, "غرفة كود مشتركة"), el("p", "bm8mute", "انت وصاحبك بتكتبوا نفس الكود في نفس الوقت، وبتشوفوا بعض. زي جوجل دوكس بس للكود."));
      var inp = el("input", "bm8in");
      inp.placeholder = "اكتب كود الغرفة (5 حروف/أرقام)";
      inp.dir = "ltr";
      inp.maxLength = 5;
      var join = el("button", "bm8b p wide", "ادخل الغرفة");
      join.type = "button";
      join.onclick = function () {
        var c2 = (inp.value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (c2.length !== 5) {
          toast("كود الغرفة 5 حروف");
          return;
        }
        enterRoom(c2, ctx);
      };
      var create = el("button", "bm8b wide", "➕ اعمل غرفة جديدة");
      create.type = "button";
      create.onclick = function () {
        var c3 = roomCode();
        if (!uid()) {
          needLogin(body);
          return;
        }
        fsPatch("rooms/" + c3, { code: c3, owner: uid(), ownerName: myName() || "صاحبك", created: Date.now(), updated: Date.now(), by: uid(), byName: myName() || "", text: "# اكتب كودك هنا\nprint(\"أهلاً\")\n", chat: [], members: {} })
          .then(function () {
            enterRoom(c3, ctx);
          })
          .catch(function (e) {
            toast("مقدرتش أعمل غرفة: " + ((e && e.message) || ""));
          });
      };
      if (!uid()) needLogin(body);
      add(body, c, inp, join, create);
    });
  }

  function enterRoom(code, parentCtx) {
    openScreen("غرفة " + code, function (body, ctx) {
      var st = { code: code, doc: null, timer: null, alive: true, errors: 0, lastLocal: 0, sending: false, ro: false, chatSeen: 0 };
      var head = el("div", "bm8card");
      head.style.borderColor = "#17b6a3";
      var codeEl = el("b", null, "كود الغرفة: " + code);
      codeEl.style.cssText = "font-family:ui-monospace,Menlo,monospace;letter-spacing:2px";
      var shareBtn = el("button", "bm8x", "🔗 شارك");
      shareBtn.type = "button";
      shareBtn.onclick = function () {
        var url = location.origin + "/#room=" + code;
        try {
          if (navigator.share) navigator.share({ url: url, text: "ادخل غرفة الكود: " + code }).catch(function () {});
          else {
            navigator.clipboard.writeText(url);
            toast("اتنسخ اللينك");
          }
        } catch (e) {
          toast(url);
        }
      };
      var memEl = el("div", "bm8row wrap");
      var status = el("p", "bm8mute", "بتوصل بالغرفة...");
      var roBanner = el("div", "bm8ro");
      roBanner.style.display = "none";
      add(head, codeEl, shareBtn, memEl, status, roBanner);

      var ta = el("textarea", "bm8code");
      ta.dir = "ltr";
      ta.spellcheck = false;
      ta.value = "";
      ta.style.minHeight = "220px";
      var cursors = el("div", "bm8mute");
      var chatLog = el("div");
      var chatIn = el("input", "bm8in");
      chatIn.placeholder = "اكتب رسالة للغرفة...";
      var chatSend = el("button", "bm8x", "ابعت");
      chatSend.type = "button";
      var chatRow = el("div", "bm8row");
      add(chatRow, chatIn, chatSend);

      add(body, head, el("p", "bm8mute", "الكود بيتزامن تلقائي. لو حد تاني عدّل، التعديل بيظهر عندك في ثواني."), ta, cursors, section("شات الغرفة"), chatLog, chatRow);

      function me() {
        return uid() || "guest-" + (storeRaw("bm8.guest") || (function () {
          var g = Math.random().toString(36).slice(2, 8);
          storeRaw("bm8.guest", g);
          return g;
        })());
      }

      function paintMembers(doc) {
        clear(memEl);
        var ms = (doc && doc.members) || {};
        var now = Date.now();
        var names = [];
        Object.keys(ms).forEach(function (k) {
          var m = ms[k] || {};
          if (now - (m.ts || 0) > 90000) return;
          var chip = el("span", "bm8tag", (m.name || "حد") + (k === me() ? " (انت)" : ""));
          chip.style.borderColor = m.color || "#2a4573";
          chip.style.color = m.color || "#dbe6f7";
          memEl.appendChild(chip);
          names.push((m.name || "حد") + " — سطر " + (m.line || 1));
        });
        if (!names.length) memEl.appendChild(el("span", "bm8mute", "لوحدك في الغرفة دلوقتي"));
        cursors.textContent = names.length > 1 ? "📌 " + names.join(" · ") : "";
      }

      function paintChat(doc) {
        var msgs = (doc && doc.chat) || [];
        if (!msgs.length) return;
        clear(chatLog);
        msgs.slice(-30).forEach(function (m) {
          var d = el("div", "bm8chatline");
          add(d, el("b", null, (m.name || "حد") + ": "), document.createTextNode(m.text || ""));
          chatLog.appendChild(d);
        });
        if (msgs.length > st.chatSeen) {
          var last = msgs[msgs.length - 1];
          if (last && last.by !== me() && last.ts > Date.now() - 8000) {
            /* رسالة جديدة من حد تاني */
          }
          st.chatSeen = msgs.length;
        }
      }

      function apply(doc) {
        if (!doc) {
          status.textContent = "الغرفة دي مش موجودة. اتأكد من الكود.";
          return;
        }
        st.doc = doc;
        status.textContent = "متصل ✓ — آخر تعديل: " + (doc.byName || "حد") + " (" + new Date(doc.updated || Date.now()).toLocaleTimeString("ar-EG") + ")";
        var remote = doc.text || "";
        var fresh = Date.now() - st.lastLocal > 2500;
        if (fresh && remote !== ta.value && document.activeElement !== ta) {
          ta.value = remote;
        } else if (fresh && remote !== ta.value && st.lastLocal === 0) {
          ta.value = remote;
        }
        paintMembers(doc);
        paintChat(doc);
      }

      function fail(e) {
        st.errors++;
        if (st.errors >= 2) {
          st.ro = true;
          roBanner.style.display = "block";
          roBanner.textContent = "الاتصال بالغرفة اتقطع (أو حد الاتصال المجاني خلص). انت دلوقتي بتشوف الكود بس — التعديلات مش هتتزامن. جرّب ترجع بعد شوية.";
          ta.readOnly = true;
          status.textContent = "وضع القراءة فقط";
        }
        if (st.errors >= 4 && st.timer) {
          clearInterval(st.timer);
          st.timer = null;
        }
      }

      function poll() {
        if (!st.alive) return;
        fsGet("rooms/" + st.code)
          .then(function (doc) {
            st.errors = 0;
            apply(doc);
          })
          .catch(fail);
      }

      function heartbeat() {
        if (!uid() || st.ro) return;
        var patch = {};
        patch["members." + uid()] = { name: myName() || "لاعب", color: myColor(), ts: Date.now(), line: lineOfCaret(ta) };
        var body2 = {};
        body2.members = {};
        body2.members[uid()] = patch["members." + uid()];
        fsPatch("rooms/" + st.code, body2, ["members." + uid()]).catch(function () {});
      }

      var sendTimer = null;
      function pushCode() {
        if (!uid() || st.ro) return;
        var text = ta.value;
        fsPatch(
          "rooms/" + st.code,
          { text: text, updated: Date.now(), by: uid(), byName: myName() || "لاعب" },
          ["text", "updated", "by", "byName"]
        ).catch(fail);
        heartbeat();
      }
      ta.addEventListener("input", function () {
        st.lastLocal = Date.now();
        if (sendTimer) clearTimeout(sendTimer);
        sendTimer = setTimeout(pushCode, 900);
      });
      ta.addEventListener("keyup", function () {
        if (Date.now() - (st.lastHb || 0) > 20000) {
          st.lastHb = Date.now();
          heartbeat();
        }
      });

      chatSend.onclick = function () {
        var t = chatIn.value.trim();
        if (!t || !st.doc) return;
        var arr = (st.doc.chat || []).slice(-49);
        arr.push({ by: me(), name: myName() || "لاعب", text: t, ts: Date.now() });
        chatIn.value = "";
        fsPatch("rooms/" + st.code, { chat: arr }, ["chat"])
          .then(function () {
            st.doc.chat = arr;
            paintChat(st.doc);
          })
          .catch(function () {
            toast("مقدرتش أبعت");
          });
      };

      if (!uid()) {
        needLogin(body);
      }
      poll();
      st.timer = setInterval(function () {
        poll();
        if (Date.now() - (st.lastHb || 0) > 25000) {
          st.lastHb = Date.now();
          heartbeat();
        }
      }, 4000);
      st.alive = true;
      ctx.onClose = function () {
        st.alive = false;
        if (st.timer) clearInterval(st.timer);
      };
    });
  }
  F8.roomScreen = roomJoinScreen;
  F8.enterRoom = enterRoom;
  /* ============================================================
     F8) كودك لعبة — تعمل لعبة صغيرة وتاخد لينك يلعبها أي حد
     ============================================================ */
  function b64u(s) {
    return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function unb64u(s) {
    var t = String(s).replace(/-/g, "+").replace(/_/g, "/");
    while (t.length % 4) t += "=";
    return decodeURIComponent(escape(atob(t)));
  }
  function packGame(g) {
    return b64u(JSON.stringify(g));
  }
  function unpackGame(code) {
    try {
      var g = JSON.parse(unb64u(code));
      if (!g || !g.t) return null;
      return g;
    } catch (e) {
      return null;
    }
  }
  F8.packGame = packGame;
  F8.unpackGame = unpackGame;

  function gameLink(g) {
    return location.origin + "/#g=" + packGame(g);
  }
  F8.gameLink = gameLink;

  /* ---------- مشغّل اللعبة ---------- */
  function playGame(g, opts) {
    opts = opts || {};
    openScreen("🎮 " + (g.title || "لعبتك"), function (body, ctx) {
      var score = 0;
      function finish(msg) {
        var c = el("div", "bm8card");
        c.style.borderColor = "#17b6a3";
        add(c, el("b", null, msg), el("p", "bm8y", "نتيجتك: " + score));
        var again = el("button", "bm8b p wide", "العب تاني");
        again.type = "button";
        again.onclick = function () {
          playGame(g);
          ctx.close();
        };
        var share = el("button", "bm8b wide", "🔗 شارك اللعبة");
        share.type = "button";
        share.onclick = function () {
          var url = gameLink(g);
          try {
            if (navigator.share) navigator.share({ url: url, text: "العب لعبتي: " + (g.title || "") }).catch(function () {});
            else {
              navigator.clipboard.writeText(url);
              toast("اتنسخ اللينك");
            }
          } catch (e) {
            toast(url);
          }
        };
        body.appendChild(c);
        body.appendChild(again);
        body.appendChild(share);
        say("codeok", "كودك شغال تمام! جامد يا هندسة.");
      }

      if (g.t === "guess") {
        var max = Math.max(5, Math.min(999, Number(g.max) || 100));
        var tries = Math.max(3, Math.min(15, Number(g.tries) || 7));
        var secret = Math.floor(Math.random() * max) + 1;
        var left = tries;
        var msg = el("p", "bm8mute", "خمّن رقم من 1 لـ " + max + ". عندك " + tries + " محاولات.");
        var inp = el("input", "bm8in");
        inp.type = "number";
        inp.dir = "ltr";
        inp.placeholder = "رقم...";
        var btn = el("button", "bm8b p wide", "خمّن");
        btn.type = "button";
        var out = el("div");
        btn.onclick = function () {
          var v = parseInt(inp.value, 10);
          if (isNaN(v)) return;
          left--;
          clear(out);
          if (v === secret) {
            score = left + 1;
            out.appendChild(el("p", "bm8big", "🎉 كسبت! الرقم كان " + secret));
            finish("برافو! كسبت اللعبة");
            return;
          }
          if (left <= 0) {
            out.appendChild(el("p", "bm8big", "خلصت المحاولات. الرقم كان " + secret));
            finish("خسرت المرة دي");
            return;
          }
          out.appendChild(el("p", "bm8y", v < secret ? "⬆️ أكبر من كده" : "⬇️ أصغر من كده"));
          out.appendChild(el("p", "bm8mute", "فاضل " + left + " محاولة"));
          inp.value = "";
        };
        add(body, msg, inp, btn, out);
        return;
      }

      if (g.t === "quiz") {
        var qs = g.qs || [];
        var i = 0;
        var out2 = el("div");
        function ask() {
          if (i >= qs.length) {
            finish("خلصت الأسئلة");
            return;
          }
          var q = qs[i];
          clear(out2);
          add(out2, el("p", "bm8mute", "سؤال " + (i + 1) + " من " + qs.length), el("b", null, q.q));
          var a = el("input", "bm8in");
          a.placeholder = "إجابتك...";
          var ok = el("button", "bm8b p wide", "تحقق");
          ok.type = "button";
          var fb = el("div");
          ok.onclick = function () {
            var norm = function (s) {
              return String(s || "").replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
            };
            clear(fb);
            if (norm(a.value) === norm(q.a)) {
              score++;
              fb.appendChild(el("p", "bm8y", "✔ صح!"));
              setTimeout(function () {
                i++;
                ask();
              }, 500);
            } else {
              fb.appendChild(el("p", null, "✘ الإجابة الصح: " + q.a));
              var n = el("button", "bm8b wide", "اللي بعده");
              n.type = "button";
              n.onclick = function () {
                i++;
                ask();
              };
              fb.appendChild(n);
            }
          };
          add(out2, a, ok, fb);
        }
        body.appendChild(out2);
        ask();
        return;
      }

      if (g.t === "rps") {
        var ch = ["حجرة", "ورقة", "مقص"];
        var ic = { "حجرة": "🪨", "ورقة": "📄", "مقص": "✂️" };
        var me = 0,
          you = 0;
        var out3 = el("div");
        var row = el("div", "bm8row");
        ch.forEach(function (c) {
          var b = el("button", "bm8choice", ic[c] + " " + c);
          b.type = "button";
          b.style.flex = "1";
          b.onclick = function () {
            var my = ch[Math.floor(Math.random() * 3)];
            clear(out3);
            var win = (c === "حجرة" && my === "مقص") || (c === "ورقة" && my === "حجرة") || (c === "مقص" && my === "ورقة");
            if (win) {
              you++;
              score++;
            } else if (my === c) {
              /* تعادل */
            } else me++;
            add(out3, el("p", "bm8y", "انت: " + ic[c] + " " + c + " — أنا: " + ic[my] + " " + my), el("p", null, win ? "كسبت الجولة 🎉" : my === c ? "تعادل" : "كسبت أنا 😎"));
            add(out3, el("p", "bm8mute", "النتيجة: انت " + you + " — أنا " + me));
            if (you === 3 || me === 3) {
              score = you;
              finish(you === 3 ? "كسبتني! 🎉" : "كسبتك المرة دي");
            }
          };
          row.appendChild(b);
        });
        add(body, el("p", "bm8mute", "الأول اللي يكسب 3 جولات"), row, out3);
        return;
      }

      if (g.t === "math") {
        var maxm = Math.max(5, Math.min(50, Number(g.max) || 12));
        var total = Math.max(3, Math.min(15, Number(g.count) || 5));
        var idx = 0;
        var out4 = el("div");
        var q4 = null;
        function next4() {
          if (idx >= total) {
            finish("خلصت الحساب");
            return;
          }
          var a1 = Math.floor(Math.random() * maxm) + 1,
            b1 = Math.floor(Math.random() * maxm) + 1;
          var ops = ["+", "-", "×"];
          var op = ops[Math.floor(Math.random() * 3)];
          var res = op === "+" ? a1 + b1 : op === "-" ? a1 - b1 : a1 * b1;
          q4 = { a: a1, b: b1, op: op, res: res };
          clear(out4);
          add(out4, el("p", "bm8mute", "سؤال " + (idx + 1) + " من " + total), el("p", "bm8big", a1 + " " + op + " " + b1 + " = ?"));
          var inp4 = el("input", "bm8in");
          inp4.type = "number";
          inp4.dir = "ltr";
          var ok4 = el("button", "bm8b p wide", "تحقق");
          ok4.type = "button";
          var fb4 = el("div");
          ok4.onclick = function () {
            clear(fb4);
            if (parseInt(inp4.value, 10) === q4.res) {
              score++;
              fb4.appendChild(el("p", "bm8y", "✔ صح"));
            } else fb4.appendChild(el("p", null, "✘ الصح: " + q4.res));
            idx++;
            setTimeout(next4, 500);
          };
          add(out4, inp4, ok4, fb4);
        }
        body.appendChild(out4);
        next4();
        return;
      }

      body.appendChild(el("p", "bm8mute", "نوع اللعبة ده مش معروف."));
    });
  }
  F8.playGame = playGame;

  /* ---------- صانع اللعبة ---------- */
  var GAME_TYPES = [
    { id: "guess", name: "خمّن الرقم", icon: "🔢" },
    { id: "quiz", name: "أسئلة وإجابات", icon: "❓" },
    { id: "rps", name: "حجرة ورقة مقص", icon: "✂️" },
    { id: "math", name: "سباق الحساب", icon: "➕" }
  ];

  function saveMyGame(g) {
    var list = store("bm8.games") || [];
    list.unshift({ id: packGame(g).slice(0, 12), t: g.t, title: g.title, g: g, ts: Date.now() });
    store("bm8.games", list.slice(0, 20));
  }

  function gameMakerScreen() {
    openScreen("كودك لعبة", function (body, ctx) {
      var type = "guess";
      var out = el("div");
      var form = el("div");
      var grid = el("div", "bm8grid");
      GAME_TYPES.forEach(function (t) {
        var b = el("button", "bm8tile", "");
        b.type = "button";
        add(b, el("span", "ti", t.icon), el("span", null, t.name));
        b.onclick = function () {
          type = t.id;
          Array.prototype.forEach.call(grid.children, function (c, i) {
            c.style.borderColor = GAME_TYPES[i].id === type ? "#ffc928" : "#2a4573";
          });
          drawForm();
        };
        grid.appendChild(b);
      });
      function drawForm() {
        clear(form);
        var title = el("input", "bm8in");
        title.placeholder = "اسم اللعبة";
        if (type === "guess") {
          title.value = "خمّن الرقم";
          var max = el("input", "bm8in");
          max.type = "number";
          max.dir = "ltr";
          max.value = "100";
          max.placeholder = "أكبر رقم";
          var tries = el("input", "bm8in");
          tries.type = "number";
          tries.dir = "ltr";
          tries.value = "7";
          tries.placeholder = "عدد المحاولات";
          add(form, el("p", "bm8mute", "اللاعب هيخمن رقم من 1 لأكبر رقم، وله عدد محاولات."), title, el("label", "bm8mute", "أكبر رقم"), max, el("label", "bm8mute", "المحاولات"), tries);
          form.dataset.build = "guess";
          form._get = function () {
            return { t: "guess", title: title.value || "خمّن الرقم", max: +max.value || 100, tries: +tries.value || 7 };
          };
        } else if (type === "quiz") {
          title.value = "لعبة الأسئلة";
          var ta = el("textarea", "bm8ta");
          ta.dir = "rtl";
          ta.value = "عاصمة مصر؟ | القاهرة\n2 + 2 = ؟ | 4\nأكبر كوكب؟ | المشتري";
          add(form, el("p", "bm8mute", "اكتب كل سؤال وإجابته في سطر، وبينهم علامة |. دي «برمجة» لعبتك: انت اللي بتحدد الأسئلة والإجابات."), title, ta);
          form._get = function () {
            var qs = ta.value
              .split("\n")
              .map(function (l) {
                var p = l.split("|");
                if (p.length < 2) return null;
                return { q: p[0].trim(), a: p.slice(1).join("|").trim() };
              })
              .filter(Boolean);
            return { t: "quiz", title: title.value || "لعبة الأسئلة", qs: qs };
          };
        } else if (type === "rps") {
          title.value = "حجرة ورقة مقص";
          add(form, el("p", "bm8mute", "لعبة سريعة: أول واحد يكسب 3 جولات."), title);
          form._get = function () {
            return { t: "rps", title: title.value || "حجرة ورقة مقص" };
          };
        } else {
          title.value = "سباق الحساب";
          var mx = el("input", "bm8in");
          mx.type = "number";
          mx.dir = "ltr";
          mx.value = "12";
          var cn = el("input", "bm8in");
          cn.type = "number";
          cn.dir = "ltr";
          cn.value = "5";
          add(form, el("p", "bm8mute", "أسئلة جمع وطرح وضرب بأرقام لحد الرقم اللي تختاره."), title, el("label", "bm8mute", "أكبر رقم"), mx, el("label", "bm8mute", "عدد الأسئلة"), cn);
          form._get = function () {
            return { t: "math", title: title.value || "سباق الحساب", max: +mx.value || 12, count: +cn.value || 5 };
          };
        }
      }
      drawForm();
      var make = el("button", "bm8b p wide", "🎮 اعمل اللعبة");
      make.type = "button";
      make.onclick = function () {
        var g = form._get();
        if (g.t === "quiz" && (!g.qs || !g.qs.length)) {
          toast("اكتب سؤال وإجابة على الأقل");
          return;
        }
        saveMyGame(g);
        clear(out);
        var card = el("div", "bm8card");
        card.style.borderColor = "#17b6a3";
        var link = gameLink(g);
        add(card, el("b", null, "اللعبة جاهزة! 🎉"), el("p", "bm8mute", "اللينك ده بيفتح اللعبة عند أي حد — زي لينكات موقعك بالظبط."));
        var linkBox = el("pre", "bm8pre", link);
        var play = el("button", "bm8b p wide", "▶ العب دلوقتي");
        play.type = "button";
        play.onclick = function () {
          playGame(g);
        };
        var share = el("button", "bm8b wide", "🔗 ابعت اللينك");
        share.type = "button";
        share.onclick = function () {
          try {
            if (navigator.share) navigator.share({ url: link, text: "العب لعبتي: " + g.title }).catch(function () {});
            else {
              navigator.clipboard.writeText(link);
              toast("اتنسخ اللينك");
            }
          } catch (e) {
            toast(link);
          }
        };
        add(card, linkBox, play, share);
        out.appendChild(card);
        addPts(10, "gamemade8:" + packGame(g).slice(0, 8));
        ctx.scrollTop();
      };
      var mine = el("div");
      var list = store("bm8.games") || [];
      if (list.length) {
        mine.appendChild(section("ألعابك"));
        list.slice(0, 8).forEach(function (it) {
          var b = el("button", "bm8x", "▶ " + (it.title || "لعبة"));
          b.type = "button";
          b.style.margin = "4px";
          b.onclick = function () {
            playGame(it.g);
          };
          mine.appendChild(b);
        });
      }
      add(body, el("p", "bm8mute", "اختار نوع اللعبة، ظبطها على مزاجك، وهات لينك يلعبها أي حد — من غير ما يعمل حساب."), grid, form, make, out, mine);
    });
  }
  F8.gameMakerScreen = gameMakerScreen;

  /* ---------- تشغيل لعبة من اللينك (#g=) ---------- */
  function bootGameFromHash() {
    var h = location.hash || "";
    var m = h.match(/^#g=(.+)$/);
    if (!m) return false;
    var g = unpackGame(m[1]);
    if (!g) return false;
    setTimeout(function () {
      playGame(g);
    }, 400);
    return true;
  }
  function bootRoomFromHash() {
    var h = location.hash || "";
    var m = h.match(/^#room=([A-Za-z0-9]{5})$/);
    if (!m) return false;
    setTimeout(function () {
      roomJoinScreen(m[1].toUpperCase());
    }, 400);
    return true;
  }
  F8.bootHash = function () {
    return bootGameFromHash() || bootRoomFromHash();
  };
  /* ============================================================
     عم بشندي بيشوف الصور — صورة كود/مسألة/رسالة خطأ → شرح بالمصري
     (Gemini API — مفتاح مجاني من حساب عمر، متقيّد على Gemini API)
     ============================================================ */
  /* الوسيط على Google Apps Script بتاع عمر — المفتاح عنده هناك، مش في الموقع */
  var PROXY_URL = "https://script.google.com/macros/s/AKfycbw6KYsatsOUwUlnc8TG8o2A8aoPFoZ2BBlzsU-huqcgwTHnIODXAseo0KOHfxO6G-Pw/exec";
  var PHOTO_SYS = [
    "انت عم بشندي، مدرس برمجة مصري بتهزر وبتشجع، بتشرح بالعامية المصرية.",
    "الطالب بعتلك صورة: ممكن تكون كود، أو مسألة، أو رسالة خطأ من الكمبيوتر.",
    "ردك لازم يكون JSON بس، بالمفاتيح دي بالظبط: {\"is_code\": true, \"has_bug\": true, \"bug_line\": 2, \"bug_what\": \"ناقص نقطتين (:) في آخر السطر\", \"explanation\": \"الشرح بالمصري سطر سطر\"}",
    "bug_line: رقم السطر اللي فيه الغلطة، محسوب من أول سطر كود في الصورة (أول سطر = 1). راجع العد مرتين.",
    "لو الكود سليم: has_bug=false و bug_line=null و bug_what=\"\".",
    "لو الصورة مش كود (مسألة أو رسالة خطأ): is_code=false، وحط الخلاصة في bug_what.",
    "explanation: كلام عادي بالمصري، مختصر، سطر سطر، بصيغة «سطر 1:» و«سطر 2:»، من غير ماركداون ولا نجوم ولا شرطات ولا عناوين، وأقصى 8 سطور."
  ].join("\n");

  function fileToJpeg(file, maxSide) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var m = maxSide || 1000;
          var w = img.naturalWidth || img.width,
            h = img.naturalHeight || img.height;
          var sc = Math.min(1, m / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * sc)),
            ch = Math.max(1, Math.round(h * sc));
          var cv = document.createElement("canvas");
          cv.width = cw;
          cv.height = ch;
          var ctx = cv.getContext("2d");
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, cw, ch);
          ctx.drawImage(img, 0, 0, cw, ch);
          var data = cv.toDataURL("image/jpeg", 0.82);
          URL.revokeObjectURL(url);
          resolve({ dataUrl: data, base64: data.split(",")[1] });
        } catch (e) {
          URL.revokeObjectURL(url);
          reject(e);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("img"));
      };
      img.src = url;
    });
  }
  F8.fileToJpeg = fileToJpeg;

  function proxyPost(body) {
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (ctl) ctl.abort();
    }, 50000);
    return fetch(PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      signal: ctl ? ctl.signal : undefined,
      body: JSON.stringify(body),
      redirect: "follow"
    })
      .then(function (r) {
        clearTimeout(timer);
        return r.text().then(function (txt) {
          var j;
          try {
            j = JSON.parse(txt);
          } catch (e) {
            throw new Error("bad proxy response");
          }
          if (j && j.error) throw new Error(j.error.message || "proxy error");
          var parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
          return parts
            .map(function (p) {
              return p.text || "";
            })
            .join("\n")
            .trim();
        });
      })
      .catch(function (e) {
        clearTimeout(timer);
        throw e;
      });
  }

  function geminiVision(base64, userText) {
    return proxyPost({
      contents: [
        {
          parts: [{ text: userText || "اشرحلي الصورة دي بالمصري." }, { inline_data: { mime_type: "image/jpeg", data: base64 } }]
        }
      ],
      generationConfig: { maxOutputTokens: 700, temperature: 0.6 }
    });
  }
  F8.geminiVision = geminiVision;

  /* بيسأل Gemini بصيغة JSON عشان أول سطر يبقى مضمون: الغلطة في سطر رقم كام */
  function photoExplain(base64) {
    return proxyPost({
      systemInstruction: { parts: [{ text: PHOTO_SYS }] },
      contents: [{ parts: [{ text: "حلل الصورة ورد بالـ JSON بس." }, { inline_data: { mime_type: "image/jpeg", data: base64 } }] }],
      generationConfig: { maxOutputTokens: 800, temperature: 0.25, responseMimeType: "application/json" }
    }).then(function (txt) {
      var d = null;
      try {
        d = JSON.parse(txt);
      } catch (e) {
        d = null;
      }
      if (!d || typeof d !== "object") throw new Error("no json");
      var line = d.bug_line == null ? null : parseInt(d.bug_line, 10);
      var head;
      if (d.has_bug && line) head = "الغلطة في سطر رقم " + line + ": " + (d.bug_what || "فيه غلط في السطر ده");
      else if (d.has_bug) head = "الغلطة: " + (d.bug_what || "فيه غلط في الكود");
      else if (d.is_code === false) head = String(d.bug_what || d.explanation || "الخلاصة").split("\n")[0];
      else head = "الكود سليم";
      var rest = String(d.explanation || "").trim();
      return head + (rest ? "\n\n" + rest : "");
    });
  }
  F8.photoExplain = photoExplain;

  /* ---------- ربط الزرار في شات عم بشندي ---------- */
  function chatLogOf(row) {
    var box = row.closest(".bm-askover") || row.closest(".bm") || document;
    return box.querySelector(".clog");
  }
  function appendUserPhoto(log, dataUrl) {
    var d = el("div", "me");
    var img = el("img");
    img.src = dataUrl;
    img.style.cssText = "max-width:100%;border-radius:12px;display:block";
    d.appendChild(img);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }
  function appendBotBubble(log, text, mood) {
    var row = el("div", "mascot" + (mood ? " " + mood : ""));
    var img = el("img");
    img.src = mascotSrc();
    img.alt = "";
    var bw = el("div", "bw");
    var bub = el("div", "bubble", text);
    add(bw, bub);
    add(row, img, bw);
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
    return bub;
  }

  function askAboutPhoto(file, row, btn) {
    var log = chatLogOf(row);
    if (!log) return;
    btn.disabled = true;
    fileToJpeg(file, 1000)
      .then(function (res) {
        appendUserPhoto(log, res.dataUrl);
        var bub = appendBotBubble(log, "بصّ على الصورة... لحظة 🧐");
        return photoExplain(res.base64)
          .catch(function () {
            return geminiVision(res.base64, "دي صورة كود بعتهالك. قولي الغلطة فين بالظبط في أول سطر، وبعدها اشرحها بالمصري زي ما اتفقنا.");
          })
          .then(function (t) {
          bub.textContent = cleanAI(t)
            .replace(/^\s*[•\-*]\s+/gm, "")
            .replace(/^\s*\d+[.)]\s+/gm, "")
            .replace(/\n{3,}/g, "\n\n");
          log.scrollTop = log.scrollHeight;
        });
      })
      .catch(function (e) {
        var msg = String((e && e.message) || "");
        var bub = appendBotBubble(
          log,
          /Failed to fetch|NetworkError|Load failed|abort/i.test(msg)
            ? "النت أو الخدمة مش متاحة دلوقتي، جرب تاني بعد شوية."
            : "مقدرتش أقرا الصورة دي. جرب صورة أوضح أو اكتب الكود كتابة.",
          "bad"
        );
        bub.textContent = bub.textContent;
      })
      .then(function () {
        btn.disabled = false;
      });
  }

  /* اختيار صورة: من غير capture = iOS بيفتح اختيار (مكتبة الصور / الكاميرا / اختيار ملف) */
  function pickPhoto(row, btn, fromCamera) {
    var picker = document.createElement("input");
    picker.type = "file";
    picker.accept = "image/*";
    if (fromCamera) picker.setAttribute("capture", "environment");
    picker.style.display = "none";
    picker.onchange = function () {
      var f = picker.files && picker.files[0];
      if (f) askAboutPhoto(f, row, btn);
      try {
        picker.parentNode && picker.parentNode.removeChild(picker);
      } catch (e) {}
    };
    document.body.appendChild(picker);
    picker.click();
  }

  function ensurePhotoCss() {
    if (document.getElementById("bm8css")) return;
    var st = document.createElement("style");
    st.id = "bm8css";
    st.textContent =
      ".bm-askover .crow .btn,.bm .crow .btn{flex:none;white-space:nowrap}" +
      ".bm8pics{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}" +
      ".bm8pill{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 14px;" +
      "border-radius:22px;border:2px solid #17b6a3;background:#12244a;color:#fff;font:inherit;" +
      "font-size:15px;font-weight:700;cursor:pointer;flex:none;line-height:1.2}" +
      ".bm8pill.bm8lib{border-color:#ffc928;color:#ffc928}";
    document.head.appendChild(st);
  }

  function injectChatPhoto() {
    ensurePhotoCss();
    var rows = document.querySelectorAll(".bm-askover .crow, .bm .crow");
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.parentNode && row.parentNode.querySelector(".bm8pics")) continue;
      if (row.querySelector(".bm8pics")) continue;
      var inp = row.querySelector("input, textarea");
      if (!inp) continue;
      var bar = el("div", "bm8pics");
      var lib = el("button", "bm8pill bm8lib", "\uD83D\uDDBC\uFE0F \u0645\u0646 \u0627\u0644\u0635\u0648\u0631");
      lib.type = "button";
      lib.setAttribute("aria-label", "\u0645\u0646 \u0627\u0644\u0635\u0648\u0631");
      lib.onclick = (function (r, btn) {
        return function () {
          pickPhoto(r, btn, false);
        };
      })(row, lib);
      var cam = el("button", "bm8pill bm8cam", "\uD83D\uDCF7 \u0635\u0648\u0651\u0631");
      cam.type = "button";
      cam.setAttribute("aria-label", "\u0635\u0648\u0651\u0631");
      cam.onclick = (function (r, btn) {
        return function () {
          pickPhoto(r, btn, true);
        };
      })(row, cam);
      add(bar, lib, cam);
      row.parentNode.insertBefore(bar, row);
    }
  }
  F8.injectChatPhoto = injectChatPhoto;
  /* ============================================================
     الصفحة الرئيسية: بيت البرمجة + أدوات جديدة + تشغيل من اللينك
     ============================================================ */
  var FEATURES = [
    { icon: "🔧", name: "صلّح كود المدرس", desc: "كود فيه غلطة، عندك 30 ثانية تدوس عليها", run: function () { fixScreen(); } },
    { icon: "💬", name: "كود بالعامية", desc: "اكتب عايز إيه بالمصري، تاخد الكود وشرحه", run: function () { arabicScreen(); } },
    { icon: "🎬", name: "مسرح الكود", desc: "شوف الكود بيتنفذ خطوة خطوة", run: function () { theatreScreen(); } },
    { icon: "🧠", name: "عم بشندي بيسألك", desc: "اشرحله المفهوم بكلامك وهو يصحح", run: function () { askMeScreen(); } },
    { icon: "🏠", name: "بيت البرمجة", desc: "كل درس بيفتح أوضة في بيتك", run: function () { houseScreen(); } },
    { icon: "📊", name: "تحدّي مع نفسك", desc: "امتحن نفسك وقارن بنفسك من 30 يوم", run: function () { selfScreen(); } },
    { icon: "👥", name: "غرفة الكود", desc: "انت وصاحبك تكتبوا كود مع بعض", run: function () { roomJoinScreen(); } },
    { icon: "🎮", name: "كودك لعبة", desc: "اعمل لعبة وخد لينك يلعبها أي حد", run: function () { gameMakerScreen(); } }
  ];

  function homeHouseCard() {
    var count = houseCount();
    var card = el("div", "bm8home");
    var row = el("div", "hrow");
    var svg = houseSVG(count, 96);
    var txt = el("div");
    add(txt, el("h3", null, "بيتك في البرمجة 🏠"), el("p", "bm8mute", count + " من " + ROOMS.length + " أوضة اتفتحت — كل درس بيفتح أوضة."));
    add(row, svg, txt);
    card.appendChild(row);
    var b = el("button", "bm8b wide", "ادخل بيتك");
    b.type = "button";
    b.onclick = houseScreen;
    card.appendChild(b);
    return card;
  }

  function homeToolsCard() {
    var wrap = el("div");
    var h = el("h2");
    h.style.cssText = "font-size:22px;color:#ffc928;margin:24px 0 4px";
    h.textContent = "حاجات جديدة ✨";
    wrap.appendChild(h);
    wrap.appendChild(el("p", "bm8mute", "كلام عم بشندي الجديد: صلّح كود، شوف الكود بيتنفذ، العب مع صحابك."));
    var grid = el("div", "bm8grid");
    FEATURES.forEach(function (f) {
      var b = el("button", "bm8tile");
      b.type = "button";
      add(b, el("span", "ti", f.icon), el("span", null, f.name));
      b.onclick = f.run;
      grid.appendChild(b);
    });
    wrap.appendChild(grid);
    return wrap;
  }

  function injectHome() {
    var host = document.getElementById("host");
    if (!host) return;
    var h1 = host.querySelector("h1");
    if (!h1 || h1.textContent.indexOf("برمجني") < 0) return;
    if (host.querySelector(".bm8home")) return;
    injectCSS();
    var stats = host.querySelector(".stats");
    var house = homeHouseCard();
    try {
      if (stats && stats.parentNode) stats.parentNode.insertBefore(house, stats.nextSibling);
      else host.appendChild(house);
    } catch (e) {
      host.appendChild(house);
    }
    var grid = host.querySelector(".newgrid");
    var tools = homeToolsCard();
    try {
      if (grid && grid.parentNode) grid.parentNode.insertBefore(tools, grid.nextSibling);
      else host.appendChild(tools);
    } catch (e2) {
      host.appendChild(tools);
    }
  }

  function injectChatMic() {
    var rows = document.querySelectorAll(".bm-askover .crow, .bm .crow");
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.querySelector(".bm8mic2")) continue;
      var inp = row.querySelector("input, textarea");
      if (!inp) continue;
      var b = el("button", "bm8mic2", "🎤");
      b.type = "button";
      b.setAttribute("aria-label", "كلام بالصوت");
      b.onclick = (function (inp2, btn) {
        return function () {
          var rec = dictation(function (t) {
            if (inp2) {
              inp2.value = t;
              try {
                inp2.dispatchEvent(new Event("input", { bubbles: true }));
              } catch (e) {}
            }
          }, btn);
          if (!rec) toast("الكتابة بالصوت مش متاحة على المتصفح ده — اكتب عادي");
        };
      })(inp, b);
      row.insertBefore(b, row.lastChild);
    }
  }

  var _obsT = null;
  function watchHome() {
    if (!document.body) return;
    var mo = new MutationObserver(function () {
      if (_obsT) return;
      _obsT = setTimeout(function () {
        _obsT = null;
        try {
          injectHome();
          injectChatMic();
          injectChatPhoto();
        } catch (e) {}
      }, 80);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    injectHome();
    injectChatMic();
    injectChatPhoto();
  }

  function hubScreen() {
    openScreen("حاجات عم بشندي الجديدة", function (body) {
      var intro = mascotBubble("جبت لك حاجات جديدة يا بطل: صلّح كود المدرس، اكتب بالعامية وتاخد كود، شوف الكود بيتنفذ قدامك، وبيت تكبره درس ورا درس.", "good");
      body.appendChild(intro);
      var grid = el("div", "bm8grid");
      FEATURES.forEach(function (f) {
        var b = el("button", "bm8tile");
        b.type = "button";
        add(b, el("span", "ti", f.icon), el("span", null, f.name));
        b.onclick = f.run;
        grid.appendChild(b);
      });
      body.appendChild(grid);
      body.appendChild(el("p", "bm8mute", "عم بشندي بيرد كتابة بس."));
    });
  }

  /* ---------- تشغيل ---------- */
  if (!NODE) {
  window.BM8Clean = cleanAI;
  window.BM8Voice = { say: function () {}, on: function () { return false; }, set: function () { return false; } };
  window.BM8 = {
    open: hubScreen,
    features: FEATURES,
    fix: fixScreen,
    arabic: arabicScreen,
    theatre: theatreScreen,
    askMe: askMeScreen,
    house: houseScreen,
    self: selfScreen,
    room: roomJoinScreen,
    game: gameMakerScreen,
    say: say,
    speak: speak,
    voiceOn: function () {
      return voiceOn;
    },
    setVoice: setVoice,
    reloadHome: function () {
      try {
        if (window.BM8API && window.BM8API.home) window.BM8API.home();
      } catch (e) {}
    }
  };

  }
  if (!NODE) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watchHome);
    else watchHome();
    try {
      F8.bootHash();
      window.addEventListener("hashchange", function () {
        F8.bootHash();
      });
    } catch (e) {}
  }

  if (NODE) {
    module.exports = F8;
    return;
  }
})();
