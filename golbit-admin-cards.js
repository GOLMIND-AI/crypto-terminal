/* GOLBIT — ابزارهای مدیر به‌صورت کارت‌های کشویی داخل تب «پنل» (فقط وقتی مدیر وارد شده) */
(function () {
  var TOOLS = [['users', '➕ ساخت حساب موقت (نام کاربری و رمز دلخواه)'], ['health', '🩺 بررسی سلامت سرور (✓ / ✗)'], ['upd', '⬆️ به‌روزرسانی فایل‌های سرور'], ['theme', '🎨 تم و رنگ'], ['pw', '🔑 تغییر رمز مدیر']];
  function adminKey() { try { return (sessionStorage.getItem('gl_adm') || (localStorage.getItem('gl_adm_auto') === '1' ? localStorage.getItem('gl_adm_keep') : '') || localStorage.getItem('gb_brain_key') || '').trim(); } catch (e) { return ''; } }
  var st = document.createElement('style'); st.textContent = '.gbT>summary{cursor:pointer;font-size:13px}.gbT .gbH{margin-top:10px}'; document.head.appendChild(st);
  function mount() {
    var dash = document.getElementById('tp-dash'); if (!dash) return;
    var k = adminKey();
    TOOLS.forEach(function (t) {
      var d = document.getElementById('gbT_' + t[0]);
      if (!k) { if (d) d.style.display = 'none'; return; }
      if (!d) {
        d = document.createElement('details'); d.className = 'card gbT'; d.id = 'gbT_' + t[0]; d.style.marginBottom = '12px';
        var s = document.createElement('summary'); s.textContent = t[1]; var h = document.createElement('div'); h.className = 'gbH'; d.appendChild(s); d.appendChild(h); dash.appendChild(d);
        d.addEventListener('toggle', function () { if (d.open && !d.getAttribute('data-m')) { if (window.GBTool) { d.setAttribute('data-m', '1'); window.GBTool(t[0], h); } else { h.textContent = 'نسخه‌ی قدیمی ویجت روی GitHub است. فایل golbit-brain-widget.js را با نسخه‌ی جدید جایگزین کن و صفحه را دوباره باز کن.'; } } });
      }
      d.style.display = '';
    });
  }
  mount(); setInterval(mount, 2500);
})();
