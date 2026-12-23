/* برمجني وفرجني — طبقة نسخة الويندوز */
(function () {
  try {
    var info = window.bmDesktop || { version: '1.0.0' };
    document.documentElement.classList.add('bm-desktop');

    function addChip() {
      var foot = document.querySelector('.bm-foot');
      if (!foot || foot.querySelector('.bm-desk-chip')) return;
      var chip = document.createElement('div');
      chip.className = 'bm-desk-chip';
      chip.textContent = 'نسخة ويندوز ' + info.version;
      foot.appendChild(chip);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', addChip);
    } else {
      addChip();
    }
    setTimeout(addChip, 1500);
  } catch (err) {
    /* لو حصل أي خطأ، التطبيق يكمل عادي */
  }
})();
