/* GOLBIT — ابزارهای مدیر به‌صورت کارت‌های کشویی داخل تب «پنل» (فقط وقتی مدیر وارد شده) */
(function () {
  var TOOLS = [['users', '👥 کاربران موقت'], ['health', '🩺 وضعیت سیستم (بررسی سلامت)'], ['upd', '⬆️ به‌روزرسانی فایل‌ها'], ['theme', '🎨 تم و رنگ'], ['coins', '🪙 انتخاب ارزها'], ['pw', '🔑 تغییر رمز مدیر']];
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
        d.addEventListener('toggle', function () { if (d.open && !d.getAttribute('data-m') && window.GBTool) { d.setAttribute('data-m', '1'); window.GBTool(t[0], h); } });
      }
      d.style.display = '';
    });
  }
  mount(); setInterval(mount, 2500);
})();
