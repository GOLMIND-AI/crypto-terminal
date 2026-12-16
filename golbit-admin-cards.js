/* GOLBIT — ابزارهای مدیر به‌صورت کارت‌های کشویی داخل تب «پنل» (فقط وقتی مدیر وارد شده) */
(function () {
  var TOOLS = [['users', '➕ ساخت حساب موقت (نام کاربری و رمز دلخواه)'], ['health', '🩺 بررسی سلامت سرور (✓ / ✗)'], ['upd', '⬆️ به‌روزرسانی فایل‌های سرور'], ['theme', '🎨 تم و رنگ'], ['diag', '📊 گزارش عملکرد سیگنال‌ها (برای تحلیل موتور)'], ['pw', '🔑 تغییر رمز مدیر']];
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
  var API = (typeof window.GL_API === 'string' && window.GL_API) || 'https://api.sgzco.ir';
  function findEvents() {
    var els = document.querySelectorAll('div,summary,span,h3'), i, h = null;
    for (i = 0; i < els.length; i++) { var e = els[i], t = (e.textContent || '').replace(/\s+/g, ' ').trim(); if (t.length < 110 && t.indexOf('مرکز رویدادها') >= 0) { if (!h || h.contains(e)) h = e; } }
    return h ? (h.closest('details') || h.closest('.card') || h) : null;
  }
  function paintLocks(box, j) {
    box.textContent = ''; var ic = { on: '🔒 فعال', off: '🔓 غیرفعال', soft: '🟡 نرم (جریمه، نه قفل)' }, grp = '', i, n = { on: 0, off: 0, soft: 0 };
    j.items.forEach(function (x) { n[x.state]++; });
    var sum = document.createElement('div'); sum.style.cssText = 'font-size:12px;margin-bottom:8px;color:var(--mute)'; sum.textContent = n.on + ' قفل فعال · ' + n.soft + ' نرم · ' + n.off + ' غیرفعال' + (j.brain ? ' · ذهن نرم موتور روشن است' : ''); box.appendChild(sum);
    for (i = 0; i < j.items.length; i++) {
      var x = j.items[i];
      if (x.group !== grp) { grp = x.group; var gh = document.createElement('div'); gh.style.cssText = 'font-size:12px;font-weight:700;margin:10px 0 4px'; gh.textContent = grp; box.appendChild(gh); }
      var r = document.createElement('div'); r.style.cssText = 'font-size:12px;padding:5px 0;border-top:1px dashed var(--line)';
      var a = document.createElement('b'); a.textContent = ic[x.state] + ' · ' + x.name; var d = document.createElement('div'); d.style.cssText = 'color:var(--mute);font-size:11px'; d.textContent = x.detail; r.appendChild(a); r.appendChild(d); box.appendChild(r);
    }
  }
  function mountLocks() {
    var k = adminKey(), d = document.getElementById('gbT_locks');
    if (!k) { if (d) d.style.display = 'none'; return; }
    if (!d) {
      var dash = document.getElementById('tp-dash'); if (!dash) return;
      d = document.createElement('details'); d.className = 'card gbT'; d.id = 'gbT_locks'; d.style.marginBottom = '12px';
      var s = document.createElement('summary'); s.textContent = '🔒 قفل‌های موتور (فعال / غیرفعال)'; var b = document.createElement('div'); b.className = 'gbH'; d.appendChild(s); d.appendChild(b);
      var ev = findEvents(); if (ev && ev.parentNode) ev.parentNode.insertBefore(d, ev.nextSibling); else dash.appendChild(d);
      d.addEventListener('toggle', function () {
        if (!d.open) return; b.textContent = 'در حال دریافت…';
        fetch(API + '/gb/locks', { headers: { 'X-Key': adminKey() }, cache: 'no-store' }).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
          .then(function (r) { if (r.s === 200 && r.j && r.j.items) paintLocks(b, r.j); else b.textContent = r.s === 401 ? 'کلید ادمین اشتباه است' : 'پاسخ نامعتبر از سرور'; })
          .catch(function () { b.textContent = 'اتصال به سرور برقرار نیست'; });
      });
    }
    d.style.display = '';
  }
  mount(); mountLocks(); setInterval(function () { mount(); mountLocks(); }, 2500);
})();
