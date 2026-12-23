/* برمجني وفرجني - طبقة التطبيق (تنبيهات + معلومات النسخة) */
(function () {
  try {
    if (!window.AndroidApp) return;

    var css = document.createElement('style');
    css.textContent = [
      '#bmgear{position:fixed;left:14px;bottom:14px;z-index:9998;width:44px;height:44px;border-radius:50%;',
      'border:0;background:#1f3557;color:#fff;font-size:20px;line-height:44px;text-align:center;',
      'box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer;opacity:.9}',
      '#bmgear:active{opacity:1;transform:scale(.96)}',
      '#bmsheet{position:fixed;inset:0;z-index:9999;background:rgba(8,16,30,.72);display:flex;',
      'align-items:center;justify-content:center;padding:18px;font-family:inherit;direction:rtl}',
      '#bmsheet .box{background:#152a49;color:#eaf1ff;border-radius:16px;padding:18px 16px;width:100%;',
      'max-width:340px;box-shadow:0 12px 40px rgba(0,0,0,.45)}',
      '#bmsheet h3{margin:0 0 12px;font-size:17px;font-weight:700}',
      '#bmsheet label{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0;font-size:15px}',
      '#bmsheet select,#bmsheet button{font-family:inherit;font-size:15px;border-radius:10px;border:1px solid #2c4a78;',
      'background:#0f2138;color:#eaf1ff;padding:9px 12px}',
      '#bmsheet .row{display:flex;gap:10px;margin-top:14px}',
      '#bmsheet .row button{flex:1}',
      '#bmsheet .ok{background:#1f6f4a;border-color:#2a8a5e}',
      '#bmsheet .ver{margin-top:12px;font-size:12px;opacity:.65;text-align:center}'
    ].join('');
    document.head.appendChild(css);

    var hour = 19;
    try { hour = parseInt(window.AndroidApp.getDailyHour(), 10); } catch (e) { hour = 19; }
    if (isNaN(hour) || hour < 0 || hour > 23) hour = 19;

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function twelve(h) {
      var ap = h < 12 ? 'ص' : 'م';
      var x = h % 12; if (x === 0) x = 12;
      return x + ' ' + ap;
    }

    var gear = document.createElement('button');
    gear.id = 'bmgear';
    gear.type = 'button';
    gear.setAttribute('aria-label', 'إعدادات التطبيق');
    gear.textContent = '⚙';
    document.body.appendChild(gear);

    var sheet = null;

    function close() {
      if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
      sheet = null;
    }

    function open() {
      if (sheet) { close(); return; }
      sheet = document.createElement('div');
      sheet.id = 'bmsheet';

      var box = document.createElement('div');
      box.className = 'box';

      var h3 = document.createElement('h3');
      h3.textContent = 'إعدادات التطبيق';
      box.appendChild(h3);

      var l1 = document.createElement('label');
      var s1 = document.createElement('span');
      s1.textContent = 'التنبيه اليومي';
      var sel = document.createElement('select');
      for (var h = 0; h < 24; h++) {
        var o = document.createElement('option');
        o.value = String(h);
        o.textContent = twelve(h);
        if (h === hour) o.selected = true;
        sel.appendChild(o);
      }
      l1.appendChild(s1);
      l1.appendChild(sel);
      box.appendChild(l1);

      var note = document.createElement('div');
      note.className = 'ver';
      note.textContent = 'هيجيلك تنبيه كل يوم الساعة ' + twelve(hour) + ' بتوقيت جهازك';
      box.appendChild(note);

      var row = document.createElement('div');
      row.className = 'row';
      var save = document.createElement('button');
      save.type = 'button';
      save.className = 'ok';
      save.textContent = 'حفظ';
      var cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.textContent = 'إلغاء';
      row.appendChild(save);
      row.appendChild(cancel);
      box.appendChild(row);

      var ver = document.createElement('div');
      ver.className = 'ver';
      var v = '';
      try { v = window.AndroidApp.appVersion(); } catch (e) { v = ''; }
      ver.textContent = 'نسخة التطبيق ' + (v || '3.6') + ' • الدروس شغالة أوفلاين';
      box.appendChild(ver);

      sheet.appendChild(box);
      document.body.appendChild(sheet);

      sel.onchange = function () {
        var hv = parseInt(sel.value, 10);
        note.textContent = 'هيجيلك تنبيه كل يوم الساعة ' + twelve(hv) + ' بتوقيت جهازك';
      };

      save.onclick = function () {
        var hv = parseInt(sel.value, 10);
        try {
          window.AndroidApp.setDailyHour(hv);
          hour = hv;
          save.textContent = 'اتحفظ ✓';
          setTimeout(close, 700);
        } catch (e) {
          save.textContent = 'حصل خطأ';
        }
      };

      cancel.onclick = close;
      box.onclick = function (ev) { ev.stopPropagation(); };
      sheet.onclick = close;
    }

    gear.onclick = open;
  } catch (e) {}
})();
