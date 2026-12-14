/* GOLBIT Brain Widget v2 — وضعیت مغز + دستیار مدیر + مرور چرخه‌ی بازار
   نصب: کنار index.html بگذار و قبل از </body> این خط را اضافه کن:
   <script src="golbit-brain-widget.js"></script> */
function GB(MODE) {
  'use strict';
  var TOOLS = MODE === 'tools', TOOL_VIEWS = ['users', 'health', 'pw', 'upd', 'theme', 'coins'];
  if (window['__gb_' + MODE]) return; window['__gb_' + MODE] = 1;
  var API = (typeof window.GL_API === 'string' && window.GL_API) || 'https://api.sgzco.ir';
  var KEY_NAME = 'gb_brain_key';
  var getKey = function () { try { return localStorage.getItem(KEY_NAME) || ''; } catch (e) { return ''; } };
  var setKey = function (k) { try { localStorage.setItem(KEY_NAME, k); } catch (e) {} };
  var fa = function (n, d) { return (+n).toLocaleString('fa-IR', { maximumFractionDigits: d || 0 }); };
  var pc = function (v) { return v == null ? '—' : fa(v * 100) + '٪'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ago = function (t) {
    if (!t) return '—'; var s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 90) return 'لحظاتی پیش'; if (s < 5400) return fa(s / 60) + ' دقیقه پیش';
    if (s < 129600) return fa(s / 3600) + ' ساعت پیش'; return fa(s / 86400) + ' روز پیش';
  };
  var left = function (t) {
    if (!t) return '—'; var s = (t - Date.now()) / 1000; if (s <= 0) return 'به‌زودی';
    return s < 5400 ? fa(s / 60) + ' دقیقه دیگر' : fa(s / 3600, 1) + ' ساعت دیگر';
  };
  var fv = function (v) { return v === true ? 'روشن' : v === false ? 'خاموش' : v === undefined || v === null ? '—' : String(v); };
  function req(method, path, body, key, ms) {
    var c = new AbortController(), tm = setTimeout(function () { c.abort(); }, ms || 9000), h = {};
    if (key) h['X-Key'] = key; if (body) h['Content-Type'] = 'application/json';
    return fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, signal: c.signal, cache: 'no-store' })
      .then(function (r) { clearTimeout(tm); return r.json().then(function (j) { return { s: r.status, j: j }; }, function () { return { s: r.status, j: null }; }); })
      .catch(function () { clearTimeout(tm); return { s: 0, j: null }; });
  }

  var GUIDE = [["آیکون 🧠 و رنگ حلقه", [["حلقه‌ی سبز", "موتور اصلی و رادار هر دو پاسخ می‌دهند و داده‌ی رادار تازه است."], ["حلقه‌ی زرد", "یکی از بخش‌ها پاسخ نمی‌دهد، داده‌ی رادار بیش از ۲ دقیقه کهنه است یا موتور افت کیفیت دارد. علتش بالای پنجره نوشته می‌شود."], ["حلقه‌ی قرمز", "هیچ‌کدام از سرور پاسخ نمی‌دهند؛ معمولاً اینترنت، فیلترشکن یا خاموش بودن سرور."], ["دکمه‌ی ✕", "بستن پنجره. با لمس آیکون 🧠 دوباره باز می‌شود."], ["جابه‌جایی آیکون", "در تب «دستیار» بنویس: «آیکون مغز را ببر سمت چپ/راست/بالا/پایین». بدون کلید هوش مصنوعی هم این دستورهای ساده کار می‌کنند."]]], ["تب وضعیت — موتور اصلی (v14)", [["وضعیت", "سلامت کلی موتور اسکنر و اسکالپ: سالم، در حال گرم‌شدن (هنوز نمونه‌ی کافی ندارد)، افت کیفیت، یا بدون دیتابیس."], ["نمونه‌های یادگیری", "مجموع نمونه‌هایی که موتور برای یادگیری ثبت کرده (واقعی و سایه، اسکنر و اسکالپ). داخل پرانتز: چند برد و چند باخت."], ["آخرین مرور یادگیری", "زمان و نتیجه‌ی آخرین چرخه‌ی یادگیری. PROMOTED یعنی مدل جدید جایگزین شد؛ SKIPPED یعنی نمونه یا بهبود کافی نبود؛ ROLLED_BACK یعنی مدل جدید بد بود و برگشت."], ["مرور بعدی", "زمان چرخه‌ی بعدی یادگیری (حدود هر ۲ ساعت)."]]], ["تب وضعیت — رادار پامپ/دامپ", [["داده‌ی بازار", "«زنده (WebSocket)» سریع‌ترین حالت است. «REST» حالت جایگزین کندتر (۱۵ تا ۲۰ ثانیه) ولی کاری است. بعدش تعداد نمادهای زیر نظر و چند ثانیه از آخرین داده."], ["نمونه‌های برچسب‌خورده", "رویدادهایی از رادار که نتیجه‌شان معلوم شده (به هدف رسید، استاپ خورد یا زمان گذشت). مدل فقط از همین‌ها یاد می‌گیرد. «باز» یعنی هنوز منتظر نتیجه است."], ["نرخ موفقیت", "درصد رویدادهای برچسب‌خورده که قبل از استاپ به هدف رسیدند. گذشته را نشان می‌دهد و آینده را تضمین نمی‌کند."], ["نسخه‌ی مدل · خطا", "شماره‌ی مدل فعال رادار. «خطا» همان Brier است؛ هرچه کمتر بهتر (۰٫۲۵ یعنی حدس تصادفی)."], ["نمودار ریز رویدادها", "هر ستون یک رویداد است؛ ارتفاع = امتیاز. سبز برد، قرمز باخت، زرد باز، خاکستری فیلترشده (نقدینگی کم). نقطه‌ی آبی بالای ستون یعنی هشدار تلگرام رفته است."], ["نمودار دقت امتیازها", "هر ستون یک بازه‌ی امتیاز (از چپ ۰ تا راست ۱۰۰) و ارتفاعش نرخ موفقیت واقعی همان بازه است. آبی = حداقل ۲۰ نمونه؛ خاکستری = نمونه‌ی کم. در حالت سالم باید با بالا رفتن امتیاز، ستون‌ها بلندتر شوند."]]], ["تب دستیار", [["دستیار هوشمند", "به هر سؤالی جواب می‌دهد (برنامه، بازار، برنامه‌نویسی، علم و…). برای این کار کلید هوش مصنوعی (GEMINI_API_KEY) در فایل .env لازم است."], ["پیش‌نمایش و تأیید", "اگر درخواستی تنظیمات را عوض کند، اول «قبل ← بعد» نشان داده می‌شود و فقط با دکمه‌ی «تأیید و اعمال» اجرا می‌شود."], ["تغییرات اخیر", "فهرست تغییرات انجام‌شده؛ با «برگردان» هر تغییر به حالت قبل برمی‌گردد."], ["دستورهای ساده بدون کلید", "جابه‌جایی/پنهان/اندازه‌ی آیکون مغز، تم تیره/روشن، آستانه‌ی هشدار رادار و سقف هشدار در ساعت."]]], ["تب مرور (چرخه‌ی بازار)", [["مرور خودکار", "هر حدود ۲۲ ساعت عملکرد ۶۰ روز اخیر رادار را بررسی می‌کند: هفته‌به‌هفته، پامپ در برابر دامپ، رژیم‌های بازار (بر اساس BTC)، ساعت‌های خوب و بد (وقت تهران)."], ["درس‌های این مرور", "نتیجه‌گیری‌های متنی؛ فقط وقتی نمونه‌ی کافی باشد نوشته می‌شوند."], ["پیشنهاد مرور", "اگر مرور نتیجه بگیرد تنظیمی باید عوض شود، پیشنهاد می‌سازد. هیچ‌وقت خودکار اجرا نمی‌شود؛ تأیید با توست."], ["بازآموزی چرخه‌ای", "مدل کاندیدی با وزن بیشتر برای داده‌ی تازه می‌سازد؛ فقط اگر در پیش‌بینی‌های واقعی بعدی بهتر باشد جایگزین می‌شود."]]], ["تب کاربران", [["ساخت حساب موقت", "نام طرف، نام کاربری و رمز (خالی بگذاری خودکار ساخته می‌شود) و تعداد روز."], ["وضعیت حساب", "جدید = هنوز وارد نشده؛ فعال؛ منقضی؛ لغوشده؛ حذف‌شده."], ["+۷ روز / رمز / نام / لغو", "تمدید یک هفته، تغییر رمز، تغییر نام طرف، و لغو حساب."]]], ["تب سلامت", [["✅ ⚠️ ❌", "سالم، هشدار (کار می‌کند ولی بهتر است بررسی شود)، خراب. زیر هر مورد خراب، راه‌حل نوشته می‌شود."], ["مهم / متوسط / معمولی", "مهم: سرور، دیتابیس، داده‌ی بازار، موتور، تلگرام، رادار، پیام تکراری. متوسط: بکاپ، یادگیری، کلید هوش مصنوعی، دیسک، CORS. معمولی: نسخه‌ها، حافظه، دسترسی به Binance، مرور بازار."], ["پیام آزمایشی رادار", "یک پیام تستی به تلگرام می‌فرستد تا مسیر تلگرام را ببینی."]]], ["تب رمز", [["تغییر رمز مدیر", "رمز فعلی، رمز جدید (حداقل ۸ کاراکتر، نه فقط عدد) و تکرار. کلید اضطراری ADMIN_KEY در .env همیشه کار می‌کند."]]], ["تب به‌روزرسانی", [["پیش‌نمایش تغییرات", "قبل از اعمال نشان می‌دهد فایل چه تغییری می‌کند: خط‌های اضافه/حذف، توابع جدید و تغییرکرده، گزینه‌های تازه، و سالم بودن نحو."], ["بارگذاری و اعمال", "فایل سالم را جایگزین می‌کند و از نسخه‌ی قبلی پشتیبان می‌گیرد. فقط فایل‌های مجازِ پروژه (نه .env) پذیرفته می‌شوند."], ["ری‌استارت", "بعد از اعمال، سرویس مربوط به فایل (GOLBITCore یا GOLBITRadar) را دوباره راه می‌اندازد."], ["برگردان", "نسخه‌ی قبلی همان فایل را برمی‌گرداند. یادگیری و دیتابیس هرگز دست نمی‌خورند."]]], ["تب تم", [["رنگ‌ها", "رنگ‌های متغیرهای CSS خود صفحه را نشان می‌دهد. با تغییر، همان لحظه می‌بینی و با «ذخیره» برای همه‌ی دستگاه‌ها اعمال می‌شود."], ["فونت و اندازه", "نوع فونت و اندازه‌ی نوشته‌های برنامه (۸۰ تا ۱۴۰ درصد)."]]], ["تب ارزها", [["فهرست اسکنر و اسکالپ", "ارزهایی که موتور بررسی می‌کند (هرکدام حداکثر ۱۶). فقط جفت‌ارزهای USDT مثل BTCUSDT پذیرفته می‌شود. بعد از «ذخیره» از چرخه‌ی بعدی اعمال می‌شود."]]], ["پیام تلگرام اسکنر (کوانت)", [["سرتیتر", "نوع موتور و نسخه، جهت (LONG خرید / SHORT فروش) و نماد."], ["ساعت تهران و رژیم", "زمان صدور و حالت بازار: TREND_UP / TREND_DOWN (روند)، RANGE (رنج)، TRANSITION (گذار)."], ["ورود", "قیمت ورود و «حداکثر» قیمتی که هنوز ورود منطقی است."], ["SL و TP1 / TP2 / TP3", "حد ضرر و سه هدف سود با درصد فاصله از ورود."], ["امتیاز و RR خالص", "امتیاز موتور از ۰ تا ۱۰۰ (فقط ۹۰ به بالا به تلگرام می‌آید). RR خالص یعنی نسبت سود به ریسک بعد از کارمزد."], ["دلایل", "ساختار (مثل LH/LL)، شکست ساختار (BOS)، تأیید حجم و… که امتیاز را ساخته‌اند."], ["اعتبار", "سیگنال تا ۴ ساعت یا تا ابطال ساختار معتبر است."], ["RSI (15m / 1h)", "وضعیت RSI در دو تایم‌فریم؛ «نزدیک کف» یعنی نزدیک اشباع فروش."]]], ["پیام تلگرام رادار پامپ/دامپ", [["امتیاز و تأییدها", "امتیاز ۰ تا ۱۰۰ و تعداد تأییدها از ۵ (حجم، حرکت مستقل، فشار خرید/فروش، OI، عمق دفتر)."], ["حجم σ", "حجم یک‌دقیقه‌ی اخیر چند انحراف معیار بالاتر از حالت عادی نماد است."], ["فشار خرید/فروش", "سهم معاملات تهاجمی خریدار یا فروشنده در جهت سیگنال."], ["حرکت مستقل", "حرکت قیمت نسبت به ATR بعد از کم‌کردن اثر BTC؛ یعنی مال خود نماد است نه کل بازار."], ["OI و Funding", "OI تغییر پوزیشن‌های باز در ۱۵ دقیقه؛ Funding هزینه‌ی نگه‌داشتن پوزیشن که ازدحام یک سمت را نشان می‌دهد."], ["اسپرد (bps)", "فاصله‌ی خرید و فروش؛ هرچه کمتر، ورود و خروج ارزان‌تر."], ["هدف/حد", "هدف و استاپ فرضی در افق ۱۵ دقیقه که نتیجه با همین‌ها برچسب می‌خورد."], ["سابقه و مدل", "نرخ موفقیت تاریخی همان بازه‌ی امتیاز (وقتی نمونه کافی باشد) و نسخه و تعداد نمونه‌ی مدل."]]], ["اصطلاحات ترید و موتور", [["LONG / SHORT", "خرید به امید صعود / فروش به امید نزول."], ["SL / TP", "SL حد ضرر؛ TP هدف سود."], ["R و RR", "R یعنی مقدار ریسک (فاصله‌ی ورود تا استاپ). RR نسبت سود هدف به ریسک."], ["ATR", "میانگین دامنه‌ی نوسان؛ برای تعیین فاصله‌ی استاپ و هدف."], ["RSI", "شاخص قدرت نسبی؛ زیر ۳۰ اشباع فروش و بالای ۷۰ اشباع خرید."], ["BOS / CHoCH", "BOS شکست ساختار در جهت روند؛ CHoCH تغییر کاراکتر یعنی اولین نشانه‌ی برگشت."], ["LH/LL و HH/HL", "سقف و کف پایین‌تر (روند نزولی) و سقف و کف بالاتر (روند صعودی)."], ["SMC", "مفاهیم پول هوشمند: جمع‌آوری نقدینگی، اوردربلاک، گپ ارزش منصفانه."], ["OI", "Open Interest: مجموع پوزیشن‌های باز آتی."], ["Funding", "پرداخت دوره‌ای بین خریداران و فروشندگان آتی؛ مثبت زیاد یعنی ازدحام لانگ."], ["Brier", "معیار خطای پیش‌بینی احتمال؛ هرچه کمتر بهتر."], ["کالیبراسیون", "سنجش اینکه وقتی مدل می‌گوید ۷۰٪، واقعاً حدود ۷۰٪ مواقع درست درآمده یا نه."], ["مدل سایه (Shadow)", "مدل آزمایشی که کنار مدل فعال یاد می‌گیرد و فقط با برتری واقعی جایگزین می‌شود."], ["PROMOTED / ROLLED_BACK", "ارتقای مدل جدید / برگشت به مدل قبلی."], ["WebSocket / REST", "WebSocket اتصال زنده و سریع؛ REST پرسش‌های مکرر و کندتر."]]], ["منوهای برنامه (بر اساس عکس‌هایی که فرستادی)", [["تب‌ها", "پنل، سیگنال، تحلیل، راهنما، پیام، درباره."], ["کادرهای پنل (کشویی)", "با «باز کردن همه» و «بستن همه» همه‌ی کادرهای پنل را باز یا بسته می‌کنی."], ["مرکز رویدادها", "علت نبود سیگنال و لاگ خطا. شمارنده‌ی قرمز تعداد خطاها و چراغ سبز «بازار جهانی باز» است. دکمه‌ها: به‌روزرسانی، کپی لاگ، پاک کردن."], ["تاریخچه هشدارها", "فهرست سیگنال‌های صادرشده با نماد، جهت، ورود، SL، TP1، اعتبار و RSI. ساعت ثبت‌شده در برنامه ممکن است ساعت دیده‌شدن باشد نه ساعت صدور."], ["همگام‌سازی", "تلاش برای یکی‌کردن اطلاعات دستگاه‌ها با سرور. «رمز اشتباه» یعنی رمز ذخیره‌شده در برنامه با رمز مدیر فعلی یکی نیست."], ["تنظیمات اتصال", "اتصال ایران، سرور و هشدار. «مشکل در اتصال» یعنی برنامه به سرور یا منابع قیمت نمی‌رسد."], ["اشتراک: N روز مانده", "روزهای باقی‌مانده‌ی اشتراک حساب فعلی."], ["دکمه‌ی 👑 مدیر", "ورود به بخش‌های مدیریتی برنامه."]]]];
  var cfg = { v: -1, brain: {}, css: {} }, appliedCss = {};
  var B = function (k, d) { var v = cfg.brain[k]; return v === undefined || v === null ? d : v; };
  var view = 'status', open = false, busy = false, chat = [], prop = null, rows = [], rev = null, statusHtml = '', dot = '#888', timer;

  var host = document.createElement('div');
  host.style.cssText = TOOLS ? 'position:relative;display:block;margin:12px 0;direction:rtl;font-family:inherit' : 'position:fixed;right:12px;bottom:16px;z-index:2147483000;direction:rtl;font-family:inherit';
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<style>' +
    '*{box-sizing:border-box}.w{direction:ltr;display:flex;flex-direction:column;align-items:flex-start;color:var(--fg,#e6edf3)}' +
    '.b{width:var(--sz,46px);height:var(--sz,46px);border-radius:50%;border:2px solid var(--c,#888);background:var(--bg,#0d1117);color:var(--fg,#fff);font-size:calc(var(--sz,46px)*.48);cursor:pointer;position:relative;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px #0008;padding:0}' +
    '.b::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid var(--c,#888);opacity:0;animation:p 2.4s infinite}@keyframes p{0%{transform:scale(.85);opacity:.55}100%{transform:scale(1.25);opacity:0}}' +
    '.p{display:none;direction:rtl;text-align:right;max-height:72vh;overflow:auto;width:310px;max-width:calc(100vw - 28px);margin:0 0 10px;background:var(--bg,#0d1117);border:1px solid var(--bd,#30363d);border-radius:12px;padding:10px;font-size:12.5px;line-height:1.7;box-shadow:0 6px 24px #000a}' +
    '.o .p{display:block}.t{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px}.t button{flex:1 1 22%;font-size:11.5px;padding:5px;border-radius:7px;border:1px solid var(--bd,#30363d);background:transparent;color:var(--mut,#8b949e);cursor:pointer;font:inherit}' +
    '.t button.a{background:var(--ac,#58a6ff);color:#fff;border-color:var(--ac,#58a6ff)}h4{margin:0 0 6px;font-size:14px;display:flex;justify-content:space-between;align-items:center}' +
    '.d{width:10px;height:10px;border-radius:50%;display:inline-block}.r{display:flex;justify-content:space-between;gap:8px;border-top:1px solid var(--bd,#30363d);padding:3px 0}.r span:first-child{color:var(--mut,#8b949e)}' +
    'svg{display:block;width:100%;height:34px;margin:6px 0 2px}.s{color:var(--mut,#8b949e);font-size:11px}.h{color:var(--ac,#58a6ff);font-size:11.5px;margin-top:8px}' +
    '.ms{max-height:190px;overflow:auto;margin-bottom:6px}.u,.a2{padding:5px 8px;border-radius:8px;margin:3px 0;max-width:92%}.u{background:var(--ac,#58a6ff);color:#fff;margin-right:auto}.a2{background:var(--bd,#30363d);margin-left:auto}' +
    '.pc{border:1px solid var(--ac,#58a6ff);border-radius:8px;padding:6px;margin:6px 0}textarea,input{width:100%;margin:4px 0;padding:6px;border-radius:6px;border:1px solid var(--bd,#30363d);background:transparent;color:inherit;font:inherit}' +
    '.chip{display:inline-block;border:1px solid var(--bd,#30363d);border-radius:12px;padding:1px 8px;margin:2px;font-size:11px}.gd{max-height:300px;overflow:auto}.gd b{color:var(--ac,#58a6ff)}button.k{padding:6px 10px;border-radius:6px;border:0;background:#238636;color:#fff;cursor:pointer;font:inherit;margin:2px 0}button.k.x{background:#6e7681}button.k.u2{background:#9a6700;padding:1px 8px;font-size:11px}.ls{margin:3px 0}' +
    '</style><div class="w" id="w"><div class="p" id="p"><div class="t"><button id="cl" style="flex:0 0 34px">✕</button><button data-v="status">وضعیت</button><button data-v="chat">دستیار</button><button data-v="review">مرور</button><button data-v="users">کاربران</button><button data-v="health">سلامت</button><button data-v="pw">رمز</button><button data-v="upd">به‌روزرسانی</button><button data-v="theme">تم</button><button data-v="coins">ارزها</button><button data-v="guide">راهنما</button></div><div id="c"></div></div><button class="b" id="b" title="مغز GOLBIT">🧠</button></div>';
  var $ = function (id) { return root.getElementById(id); };
  var wrap = $('w');
  Array.prototype.forEach.call(root.querySelectorAll('.t button[data-v]'), function (b) { if ((TOOL_VIEWS.indexOf(b.getAttribute('data-v')) >= 0) !== TOOLS) b.parentNode.removeChild(b); });
  if (TOOLS) {
    var tst = document.createElement('style');
    tst.textContent = '.w{align-items:stretch!important;width:100%}.p{width:100%!important;max-width:none!important;max-height:none!important}.b.hd{width:100%!important;height:auto!important;border-radius:16px!important;padding:14px 16px!important;font-size:15px!important;justify-content:space-between!important;border-width:1px!important}.b.hd::after{display:none!important}';
    root.appendChild(tst); $('b').className = 'b hd'; $('b').textContent = '🛠 ابزارهای مدیر ▾';
  }
  var all = function (sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); };

  if (TOOLS) view = 'users';
  function applyCfg() {
    var dark = B('theme', 'dark') !== 'light', st = host.style, side = B('side', 'right') === 'right', top = B('vertical', 'bottom') === 'top';
    st.left = st.right = st.top = st.bottom = 'auto';
    st[side ? 'right' : 'left'] = (+B('offsetX', 12)) + 'px'; st[top ? 'top' : 'bottom'] = 'calc(' + (+B('offsetY', 16)) + 'px + env(safe-area-inset-' + (top ? 'top' : 'bottom') + ',0px))';
    wrap.style.flexDirection = top ? 'column-reverse' : 'column'; wrap.style.alignItems = side ? 'flex-end' : 'flex-start';
    var set = function (k, v) { wrap.style.setProperty(k, v); };
    set('--bg', dark ? '#0d1117' : '#ffffff'); set('--fg', dark ? '#e6edf3' : '#1f2328'); set('--bd', dark ? '#30363d' : '#d0d7de');
    set('--mut', dark ? '#8b949e' : '#656d76'); set('--ac', B('accent', '#58a6ff')); set('--sz', (+B('size', 44)) + 'px');
    var hid = B('hidden', false), bt = $('b');
    bt.textContent = hid ? '' : B('icon', '🧠'); bt.style.opacity = hid ? '.35' : '1';
    bt.style.width = bt.style.height = hid ? '12px' : ''; bt.style.borderWidth = hid ? '1px' : '';
    var ap = cfg.app || {}, fm = { tahoma: 'Tahoma,sans-serif', segoe: '"Segoe UI",Tahoma,sans-serif', arial: 'Arial,sans-serif', system: 'system-ui,sans-serif' };
    try { document.documentElement.style.fontSize = ap.fontScale && ap.fontScale !== 100 ? ap.fontScale + '%' : ''; document.body.style.fontFamily = fm[ap.fontFamily] || ''; } catch (e) {}
    Object.keys(appliedCss).forEach(function (k) { if (!(k in cfg.css)) { document.documentElement.style.removeProperty(k); delete appliedCss[k]; } });
    Object.keys(cfg.css).forEach(function (k) { document.documentElement.style.setProperty(k, cfg.css[k]); appliedCss[k] = 1; });
  }
  var _applyCfg = applyCfg;
  applyCfg = function () {
    _applyCfg();
    if (TOOLS) { var hs = host.style; hs.left = hs.right = hs.top = hs.bottom = 'auto'; hs.position = 'relative'; wrap.style.flexDirection = 'column-reverse'; wrap.style.alignItems = 'stretch'; var hb = $('b'); hb.textContent = '🛠 ابزارهای مدیر ▾'; hb.style.width = hb.style.height = ''; hb.style.opacity = '1'; }
  };
  function row(a, b) { return '<div class="r"><span>' + a + '</span><span>' + b + '</span></div>'; }
  function keyForm() { return '<div class="s">برای استفاده، کلید ادمین را یک‌بار وارد کن:</div><input id="ki" type="password" placeholder="ADMIN_KEY"><button class="k" id="kb">ذخیره</button>'; }
  function bindKey() { var kb = $('kb'); if (kb) kb.onclick = function () { var v = $('ki').value.trim(); if (v) { setKey(v); rows = []; rev = null; tick(); show(view); } }; }

  function spark(ev) {
    if (!ev || !ev.length) return '<div class="s">هنوز رویدادی ثبت نشده</div>';
    var a = ev.slice(0, 40).reverse(), w = 286, step = w / 40, h = 34, out = '';
    a.forEach(function (e, i) {
      var col = e.status === 'done' ? (e.label === 1 ? '#3fb950' : '#f85149') : e.status === 'open' ? '#d29922' : '#6e7681', bh = 6 + Math.round(26 * Math.max(0, Math.min(1, e.pa || 0)));
      out += '<rect x="' + (i * step).toFixed(1) + '" y="' + (h - bh) + '" width="' + (step - 1.5).toFixed(1) + '" height="' + bh + '" rx="1.5" fill="' + col + '"/>';
      if (e.alerted) out += '<circle cx="' + (i * step + step / 2).toFixed(1) + '" cy="3" r="2.2" fill="#58a6ff"/>';
    });
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' + out + '</svg><div class="s">ارتفاع = امتیاز · 🟢برد 🔴باخت 🟡باز ⚪فیلترشده · نقطه‌ی آبی = هشدار</div>';
  }
  function bars(items, label) {
    if (!items || !items.length) return '';
    var w = 286, step = w / items.length, out = '';
    items.forEach(function (x, i) { var bh = Math.max(1, Math.round(30 * (x.w || 0))); out += '<rect x="' + (i * step + 2).toFixed(1) + '" y="' + (32 - bh) + '" width="' + Math.max(2, step - 4).toFixed(1) + '" height="' + bh + '" fill="' + (x.n >= 20 ? '#58a6ff' : '#484f58') + '"/>'; });
    return '<div class="s" style="margin-top:6px">' + label + '</div><svg viewBox="0 0 ' + w + ' 32" preserveAspectRatio="none">' + out + '</svg>';
  }

  function computeStatus(eng, rs, rl, needKey) {
    var col = '#3fb950', notes = [], ed = eng.j && !eng.j.error ? eng.j : null, st = rs.s === 200 ? rs.j : null;
    if (!ed && !st) { col = '#f85149'; notes.push('اتصال به سرور (api.sgzco.ir) برقرار نیست؛ اینترنت یا سرور را بررسی کن'); }
    else {
      if (!ed) { col = '#d29922'; notes.push('موتور v14 پاسخ نمی‌دهد'); }
      if (!st) { col = '#d29922'; notes.push(needKey ? 'کلید ادمین لازم است' : 'رادار پاسخ نمی‌دهد'); } else if (st.wsAgeSec > 120) { col = '#d29922'; notes.push('داده‌ی رادار کهنه است'); }
      if (ed && ed.health && ed.health.status === 'DEGRADED') { col = '#d29922'; notes.push('موتور v14: افت کیفیت'); }
    }
    dot = col;
    var h = '<h4><span>🧠 مغز GOLBIT</span><span class="d" style="background:' + col + '"></span></h4>';
    if (notes.length) h += '<div class="s" style="color:#d29922">' + esc(notes.join(' · ')) + '</div>';
    if (ed && B('showEngine', true)) {
      var v = ed.v14 || {}, run = (v.runs || [])[0], n = 0, w = 0, l = 0, hs = ed.health && ed.health.status, hm = { HEALTHY: 'سالم', WARMING_UP: 'در حال گرم‌شدن', DEGRADED: 'افت کیفیت', NO_DB: 'بدون دیتابیس' };
      (v.samples || []).forEach(function (x) { n += +x.n || 0; w += +x.w || 0; l += +x.l || 0; });
      h += '<div class="h">موتور اصلی (v14)</div>';
      if (hs) h += row('وضعیت', esc(hm[hs] || hs));
      h += row('نمونه‌های یادگیری', fa(n) + (w + l ? ' (برد ' + fa(w) + ' / باخت ' + fa(l) + ')' : ''));
      if (run) h += row('آخرین مرور یادگیری', ago(+run.ran_at) + (run.decision ? ' · ' + esc(String(run.decision).slice(0, 14)) : ''));
      if (v.nextLearnAt) h += row('مرور بعدی', left(v.nextLearnAt));
    }
    if (st && B('showRadar', true)) {
      var m = st.model || {}, br = st.brier || {};
      h += '<div class="h">رادار پامپ/دامپ</div>';
      h += row('داده‌ی بازار', (st.mode === 'ws' ? 'زنده (WebSocket)' : 'REST') + ' · ' + fa(st.symbols) + ' نماد · ' + fa(st.wsAgeSec) + ' ثانیه پیش');
      h += row('نمونه‌های برچسب‌خورده', fa(st.labeled) + ' · باز: ' + fa(st.open));
      h += row('نرخ موفقیت', st.labeled ? pc(st.winRate) : '—');
      h += row('نسخه‌ی مدل', 'v' + fa(m.activeVersion || 0) + (br.active != null ? ' · خطا ' + fa(br.active, 3) : ''));
      if (B('showSpark', true)) h += spark(rl && rl.s === 200 ? rl.j : []);
      if (B('showBars', true)) h += bars((st.buckets || []).map(function (x) { return { w: x.w, n: x.n }; }), 'نرخ موفقیت واقعی به‌تفکیک امتیاز (۰ تا ۱۰۰)');
    } else if (needKey) h += keyForm();
    statusHtml = h;
  }
  function paintStatus() { $('c').innerHTML = statusHtml || '<div class="s">در حال دریافت…</div>'; bindKey(); }

  function bubble(m) { return '<div class="' + (m.r === 'u' ? 'u' : 'a2') + '">' + esc(m.t) + '</div>'; }
  function diffHtml(d) { return d.map(function (x) { return row(esc(x.label), esc(fv(x.old)) + ' ← ' + esc(fv(x.new)).replace(/^/, '')); }).join('').replace(/ ← /g, ' → '); }
  function logHtml() {
    if (!rows.length) return '<div class="s">هنوز تغییری ثبت نشده</div>';
    return rows.slice(0, 5).map(function (r) {
      var act = r.status === 'applied' ? '<button class="k u2" data-u="' + r.id + '">برگردان</button>' : '<span class="s">' + (r.status === 'undone' ? 'برگردانده شد' : r.status === 'undo' ? 'برگشت' : '') + '</span>';
      return '<div class="r"><span>' + esc(String(r.msg).slice(0, 32)) + ' · ' + ago(r.t) + '</span><span>' + act + '</span></div>';
    }).join('');
  }
  var aiSet = null;
  var AIBLK = '<div class="pc"><div class="s">دستیار هنوز به هوش مصنوعی وصل نیست. کلید رایگان Gemini را از aistudio.google.com/apikey بگیر (با AIza یا AQ. شروع می‌شود) و اینجا بگذار:</div><input id="ak" type="password" placeholder="کلید (AIza... یا AQ....)"><button class="k" id="akb">ذخیره‌ی کلید</button></div>';
  function loadAi() { var k = getKey(); if (!k) return; req('GET', '/gb/ai-key', null, k, 10000).then(function (r) { if (r.s === 200 && r.j) { var was = aiSet; aiSet = !!r.j.set; if (was !== aiSet && open && view === 'chat') paintChat(); } }); }
  function saveAi() {
    var v = ($('ak').value || '').trim(); if (!v) return;
    req('POST', '/gb/ai-key', { key: v }, getKey(), 15000).then(function (r) {
      var ok = r.j && r.j.ok; chat.push({ r: 'a', t: ok ? 'کلید هوش مصنوعی ذخیره شد ✅ حالا سؤالت را بپرس.' : '❌ ' + ((r.j && r.j.error) || 'کلید ذخیره نشد') }); if (ok) aiSet = true; paintChat();
    });
  }
  function domMap() {
    var out = [], n = 0;
    (function walk(el, d) {
      if (n > 220 || d > 8 || el === host || el.nodeType !== 1) return;
      var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
      var r = el.getBoundingClientRect(); if (r.width < 6 || r.height < 6) return;
      var tag = el.tagName.toLowerCase(); if (tag === 'script' || tag === 'style') return;
      var cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.') : '';
      var txt = ''; for (var i = 0; i < el.childNodes.length; i++) if (el.childNodes[i].nodeType === 3) txt += el.childNodes[i].textContent;
      txt = txt.replace(/\s+/g, ' ').trim().slice(0, 30);
      out.push(new Array(d + 1).join(' ') + tag + (el.id ? '#' + el.id : '') + (cls ? '.' + cls : '') + (txt ? ' «' + txt + '»' : '') + (tag === 'canvas' || tag === 'svg' ? ' [نمودار]' : '')); n++;
      for (var c = el.firstElementChild; c; c = c.nextElementSibling) walk(c, d + 1);
    })(document.body, 0);
    return out.join('\n');
  }
  function copyText(t) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return false; }); } catch (e) {}
    return new Promise(function (res) { try { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); document.body.removeChild(ta); res(ok); } catch (e) { res(false); } });
  }
  function paintChat() {
    var key = getKey(); if (!key) { $('c').innerHTML = keyForm(); bindKey(); return; }
    var keep = $('ci') ? $('ci').value : '';
    var h = '<div class="ms" id="ms">' + (chat.length ? chat.map(bubble).join('') : '<div class="s">بنویس چه چیزی را عوض کنم؛ مثلاً «آیکون مغز را ببر سمت راست» یا «آستانه‌ی هشدار رادار را ۷۵ کن». هر تغییر اول پیش‌نمایش می‌شود و فقط با تأیید تو اعمال می‌شود.</div>') + '</div>';
    if (prop) h += '<div class="pc"><div class="s">پیش‌نمایش تغییر:</div>' + diffHtml(prop.diff) + '<button class="k" id="pa">✅ تأیید و اعمال</button> <button class="k x" id="pr">✖ لغو</button></div>';
    if (aiSet === false) h += AIBLK;
    h += '<textarea id="ci" rows="2" placeholder="دستور خود را بنویس…"></textarea><button class="k" id="cs">' + (busy ? 'در حال فکر کردن…' : 'ارسال') + '</button>';
    h += '<div class="h">تغییرات اخیر</div>' + logHtml();
    $('c').innerHTML = h; $('ci').value = keep; if ($('akb')) $('akb').onclick = saveAi; var ms = $('ms'); ms.scrollTop = ms.scrollHeight;
    $('cs').onclick = send; if ($('pa')) { $('pa').onclick = function () { decide('apply'); }; $('pr').onclick = function () { decide('reject'); }; }
    all('[data-u]', function (b) { b.onclick = function () { undo(+b.getAttribute('data-u')); }; });
  }
  function send() {
    var m = $('ci').value.trim(); if (!m || busy) return;
    chat.push({ r: 'u', t: m }); busy = true; prop = null; $('ci').value = ''; paintChat();
    req('POST', '/radar/copilot/chat', { message: m, history: chat.slice(-7, -1) }, getKey(), 50000).then(function (r) {
      busy = false;
      if (r.s === 401) chat.push({ r: 'a', t: 'کلید ادمین اشتباه است؛ از تب «وضعیت» دوباره وارد کن.' });
      else if (r.j) {
        chat.push({ r: 'a', t: r.j.reply || '—' }); prop = r.j.proposal || null;
        if (r.j.rejected && r.j.rejected.length) chat.push({ r: 'a', t: 'این موارد پذیرفته نشد: ' + r.j.rejected.map(function (x) { return x.key + ' (' + x.err + ')'; }).join('، ') });
      } else chat.push({ r: 'a', t: r.s === 0 ? 'اتصال به سرور برقرار نیست؛ اینترنت یا روشن بودن سرور را بررسی کن.' : 'سرور پاسخ نامعتبر داد (کد ' + r.s + ').' });
      paintChat();
    });
  }
  function decide(kind) {
    if (!prop) return; var id = prop.id; busy = true; paintChat();
    req('POST', '/radar/copilot/' + kind, { id: id }, getKey(), 15000).then(function (r) {
      busy = false; prop = null;
      chat.push({ r: 'a', t: kind === 'apply' ? (r.j && r.j.ok ? 'اعمال شد ✅ — برای برگشت از «تغییرات اخیر» استفاده کن.' : 'اعمال نشد: ' + ((r.j && r.j.error) || 'خطا')) : 'لغو شد.' });
      if (kind === 'apply') { refreshCfg(); } loadLog();
    });
  }
  function undo(id) { req('POST', '/radar/copilot/undo', { id: id }, getKey(), 15000).then(function (r) { chat.push({ r: 'a', t: r.j && r.j.ok ? 'برگردانده شد ↩️' : 'برگشت ممکن نشد: ' + ((r.j && r.j.error) || 'خطا') }); refreshCfg(); loadLog(); }); }
  function loadLog() { if (!getKey()) return; req('GET', '/radar/copilot/log', null, getKey()).then(function (r) { if (r.s === 200 && r.j) rows = r.j.rows || []; if (open && view === 'chat') paintChat(); }); }
  function refreshCfg() { return req('GET', '/ui/config').then(function (r) { if (r.s === 200 && r.j && r.j.brain && r.j.v !== cfg.v) { cfg = r.j; cfg.css = cfg.css || {}; applyCfg(); } }); }

  function paintReview() {
    var key = getKey(); if (!key) { $('c').innerHTML = keyForm(); bindKey(); return; }
    var R = rev, h = '<button class="k" id="rr">' + (busy ? 'در حال مرور…' : 'اجرای مرور جدید') + '</button>';
    if (!R) h += '<div class="s">در حال دریافت…</div>';
    else if (R.none) h += '<div class="s">هنوز مروری انجام نشده؛ مرور خودکار هر ۲۲ ساعت اجرا می‌شود.</div>';
    else {
      h += row('زمان مرور', ago(R.t)) + row('بازه', fa(R.days) + ' روز') + row('رویدادها', fa(R.n)) + row('نرخ موفقیت', pc(R.overall && R.overall.win));
      h += bars((R.weekly || []).map(function (x) { return { w: x.win, n: x.n }; }), 'نرخ موفقیت هفته‌به‌هفته (قدیمی ← جدید)');
      h += '<div class="h">درس‌های این مرور</div>' + (R.lessons || []).map(function (t) { return '<div class="ls">• ' + esc(t) + '</div>'; }).join('');
      if (R.regime) h += '<div class="h">عملکرد در رژیم‌های بازار (BTC)</div>' + Object.keys(R.regime).map(function (k) { var x = R.regime[k]; return row(esc(k), pc(x.win) + ' · ' + fa(x.n)); }).join('');
      (R.suggestions || []).forEach(function (s) { h += '<div class="pc"><div class="s">پیشنهاد مرور: ' + esc(s.text) + '</div>' + diffHtml(s.diff) + '<button class="k" data-sa="' + s.id + '">✅ تأیید و اعمال</button></div>'; });
    }
    $('c').innerHTML = h; bindKey();
    $('rr').onclick = function () { if (busy) return; busy = true; paintReview(); req('POST', '/radar/review/run', {}, key, 50000).then(function (r) { busy = false; if (r.j) rev = r.j; paintReview(); }); };
    all('[data-sa]', function (b) { b.onclick = function () { req('POST', '/radar/copilot/apply', { id: +b.getAttribute('data-sa') }, key, 15000).then(function () { rev = null; refreshCfg(); loadReview(); loadLog(); }); }; });
  }
  function loadReview() { var k = getKey(); if (!k) return; req('GET', '/radar/review', null, k, 15000).then(function (r) { if (r.s === 200) rev = r.j; if (open && view === 'review') paintReview(); }); }

  var users = null, hc = null, umsg = '', pwMsg = '';
  var stFa = { 'new': 'جدید (هنوز وارد نشده)', active: 'فعال', expired: 'منقضی', revoked: 'لغوشده', deleted: 'حذف‌شده' };
  function lic(b) { return req('POST', '/lic/acct', b, getKey(), 15000); }
  function loadUsers() { if (!getKey()) return; lic({ op: 'list' }).then(function (r) { users = r.j && r.j.list ? r.j.list : []; if (open && view === 'users') paintUsers(); }); }
  function paintUsers() {
    var key = getKey(); if (!key) { $('c').innerHTML = keyForm(); bindKey(); return; }
    var ids = ['un', 'uu', 'up', 'ud'], keep = ids.map(function (i) { return $(i) ? $(i).value : ''; });
    var h = '<div class="s">ساخت حساب موقت (نام کاربری یا رمز را خالی بگذاری، خودکار ساخته می‌شود)</div><input id="un" placeholder="نام طرف"><input id="uu" placeholder="نام کاربری (انگلیسی/عدد)"><input id="up" placeholder="رمز (حداقل ۴ کاراکتر)"><input id="ud" type="number" placeholder="تعداد روز"><button class="k" id="uc">ساخت حساب</button><div class="s">' + esc(umsg) + '</div><div class="h">حساب‌ها</div>';
    h += users ? (users.length ? users.map(function (x) {
      var u = esc(x.user), b = function (a, t) { return '<button class="k u2" data-ua="' + a + '" data-us="' + u + '">' + t + '</button> '; };
      return '<div class="pc"><b>' + u + '</b> · ' + esc(x.name || '—') + ' · ' + (stFa[x.status] || esc(x.status)) + (x.until ? ' · تا ' + new Date(x.until).toLocaleDateString('fa-IR') : '') + '<div class="s">رمز: ' + esc(x.pass || '—') + '</div>' + b('ext', '+۷ روز') + b('pw', 'رمز') + b('nm', 'نام') + b('rv', 'لغو') + '</div>';
    }).join('') : '<div class="s">حسابی نیست</div>') : '<div class="s">در حال دریافت…</div>';
    $('c').innerHTML = h; ids.forEach(function (id, i) { $(id).value = keep[i] || (id === 'ud' ? '7' : ''); });
    $('uc').onclick = function () {
      var d = { op: 'create', name: $('un').value.trim(), days: +$('ud').value || 7 }, u = $('uu').value.trim(), p = $('up').value.trim(); if (u) d.user = u; if (p) d.pass = p;
      lic(d).then(function (r) { var j = r.j || {}; umsg = j.ok ? '✅ ساخته شد — نام کاربری: ' + j.user + ' | رمز: ' + j.pass : '⚠️ ' + (j.error || 'خطا'); if (j.ok) ids.forEach(function (id) { if ($(id)) $(id).value = ''; }); loadUsers(); paintUsers(); });
    };
    all('[data-ua]', function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-ua'), u = b.getAttribute('data-us'), body = { user: u };
        if (a === 'ext') { body.op = 'extend'; body.days = 7; }
        else if (a === 'pw') { var np = window.prompt('رمز جدید برای ' + u + ' (حداقل ۴ کاراکتر):'); if (!np) return; body.op = 'edit'; body.pass = np; }
        else if (a === 'nm') { var nn = window.prompt('نام جدید طرف:'); if (nn === null) return; body.op = 'edit'; body.name = nn; }
        else { if (!window.confirm('حساب ' + u + ' لغو شود؟')) return; body.op = 'revoke'; }
        lic(body).then(function (r) { umsg = r.j && r.j.error ? '⚠️ ' + r.j.error : '✅ انجام شد'; loadUsers(); });
      };
    });
  }
  function paintHealth() {
    var key = getKey(); if (!key) { $('c').innerHTML = keyForm(); bindKey(); return; }
    var h = '<button class="k" id="hb">' + (busy ? 'در حال بررسی…' : 'بررسی همه‌ی بخش‌ها') + '</button>';
    if (hc && hc.summary) {
      var sm = hc.summary; h += '<div class="s" style="margin:4px 0">' + fa(sm.ok) + ' سالم · ' + fa(sm.warn) + ' هشدار · ' + fa(sm.bad) + ' خراب (از ' + fa(sm.total) + ') · ' + ago(hc.t) + '</div>';
      [['important', 'مهم'], ['medium', 'متوسط'], ['normal', 'معمولی']].forEach(function (g) {
        h += '<div class="h">' + g[1] + '</div>';
        hc.items.filter(function (x) { return x.group === g[0]; }).forEach(function (x) {
          h += row((x.ok === true ? '✅ ' : x.ok === 'warn' ? '⚠️ ' : '❌ ') + esc(x.name), '<span class="s">' + esc(x.detail) + '</span>');
          if (x.ok !== true && x.fix) h += '<div class="s" style="color:#d29922">↳ ' + esc(x.fix) + '</div>';
        });
      });
      h += '<button class="k x" id="ta">ارسال پیام آزمایشی رادار به تلگرام</button>';
    } else if (hc && hc.error) h += '<div class="s">⚠️ ' + esc(hc.error) + '</div>';
    $('c').innerHTML = h;
    $('hb').onclick = function () {
      if (busy) return; busy = true; paintHealth();
      req('GET', '/gb/check', null, key, 30000).then(function (r) { busy = false; hc = r.s === 200 ? r.j : { error: r.s === 401 ? 'کلید ادمین اشتباه است' : r.s === 0 ? 'اتصال به سرور برقرار نیست' : 'خطا ' + r.s }; paintHealth(); });
    };
    if ($('ta')) $('ta').onclick = function () { var bt = $('ta'); req('POST', '/radar/test-alert', {}, key, 15000).then(function (r) { bt.textContent = r.j && r.j.ok ? 'ارسال شد ✅ (تلگرام را ببین)' : 'ارسال نشد ❌'; }); };
  }
  function paintPw() {
    $('c').innerHTML = '<div class="s">تغییر رمز مدیر (رمز فعلی = رمزی که الان با آن وارد می‌شوی)</div><input id="p0" type="password" placeholder="رمز فعلی"><input id="p1" type="password" placeholder="رمز جدید (حداقل ۸ کاراکتر)"><input id="p2" type="password" placeholder="تکرار رمز جدید"><button class="k" id="pb">تغییر رمز</button><div class="s">' + esc(pwMsg) + '</div><div class="s">کلید اضطراری ADMIN_KEY داخل فایل .env همیشه کار می‌کند.</div>';
    $('pb').onclick = function () {
      var o = $('p0').value, n = $('p1').value; if (n !== $('p2').value) { pwMsg = 'تکرار رمز یکسان نیست'; return paintPw(); }
      req('POST', '/gb/password', { old: o, new: n }, null, 15000).then(function (r) {
        if (r.j && r.j.ok) { setKey(n); pwMsg = '✅ رمز تغییر کرد. ویجت با رمز جدید کار می‌کند؛ در برنامه‌ی اصلی هم رمز جدید را وارد کن.'; } else pwMsg = '⚠️ ' + ((r.j && r.j.error) || 'خطا');
        paintPw();
      });
    };
  }

  var upd = null, updMsg = '', pendSvc = {}, updPrev = null;
  function loadUpd() { var k = getKey(); if (!k) return; req('GET', '/gb/update/list', null, k, 15000).then(function (r) { upd = r.s === 200 ? r.j : { error: r.s === 401 ? 'کلید ادمین اشتباه است' : r.s === 0 ? 'اتصال به سرور برقرار نیست' : 'خطا ' + r.s }; if (open && view === 'upd') paintUpd(); }); }
  function paintUpd() {
    var key = getKey(); if (!key) { $('c').innerHTML = keyForm(); bindKey(); return; }
    var h = '<div class="s">فایل جدید (مثلاً worker-v14.5.mjs) را انتخاب کن. اول بررسی نحوی می‌شود و از نسخه‌ی قبلی پشتیبان گرفته می‌شود. اسم فایل باید دقیقاً همان اسم اصلی باشد.</div>';
    if (upd && upd.error) h += '<div class="s">⚠️ ' + esc(upd.error) + '</div>';
    else if (upd) {
      if (!upd.enabled) h += '<div class="pc s" style="color:#d29922">به‌روزرسانی از راه دور خاموش است. در فایل .env بنویس: ALLOW_REMOTE_UPDATE=1 و یک‌بار سرور را دستی ری‌استارت کن.</div>';
      h += '<input id="uf" type="file" multiple accept=".mjs,.json"><button class="k" id="up">🔍 پیش‌نمایش تغییرات</button>' + prevHtml() + '<div class="s">' + esc(updMsg) + '</div>';
      var need = Object.keys(pendSvc);
      if (need.length) h += '<button class="k" id="ur">' + (upd.canRestart ? '🔄 ری‌استارت ' + esc(need.join(' + ')) : 'ری‌استارت دستی لازم است') + '</button>';
      h += '<div class="h">فایل‌های فعلی</div>' + upd.files.map(function (f) { return row(esc(f.name), '<span class="s">' + (f.bytes ? fa(f.bytes / 1024, 1) + 'KB · ' + esc(f.sha) : 'ندارد') + '</span> <button class="k u2" data-rb="' + esc(f.name) + '">برگردان</button>'); }).join('');
      h += '<div class="h">تاریخچه</div>' + (upd.history.length ? upd.history.map(function (x) { return row((x.action === 'apply' ? 'اعمال ' : 'برگشت ') + esc(x.name), '<span class="s">' + ago(x.t) + '</span>'); }).join('') : '<div class="s">هنوز چیزی ثبت نشده</div>');
    } else h += '<div class="s">در حال دریافت…</div>';
    $('c').innerHTML = h; bindKey();
    if ($('up')) $('up').onclick = function () {
      var fl = Array.prototype.slice.call(($('uf').files || [])); if (!fl.length) { updMsg = 'اول فایل را انتخاب کن'; return paintUpd(); }
      updMsg = 'در حال بررسی…'; paintUpd(); updPrev = [];
      fl.reduce(function (pr, f) { return pr.then(function () { return f.text().then(function (t) { return req('POST', '/gb/update/preview', { name: f.name, content: t }, key, 60000).then(function (r) { updPrev.push({ name: f.name, text: t, res: r.j || { ok: false, error: 'پاسخی نرسید' } }); }); }); }); }, Promise.resolve()).then(function () { updMsg = ''; paintUpd(); });
    };
    if ($('ub')) $('ub').onclick = function () {
      var out = [], items = (updPrev || []).filter(function (p) { return p.res && p.res.ok && p.res.syntax; }); updMsg = 'در حال اعمال…'; paintUpd();
      items.reduce(function (pr, p) { return pr.then(function () { return req('POST', '/gb/update/apply', { name: p.name, content: p.text }, key, 60000).then(function (r) { var j = r.j || {}; out.push((j.ok ? '✅ ' : '❌ ') + p.name + (j.ok ? '' : ' — ' + (j.error || 'خطا'))); if (j.ok && j.svc) pendSvc[j.svc] = 1; }); }); }, Promise.resolve()).then(function () { updMsg = out.join(' | '); updPrev = null; loadUpd(); });
    };
    if ($('ur')) $('ur').onclick = function () { if (!upd.canRestart) return; req('POST', '/gb/update/restart', { svcs: Object.keys(pendSvc) }, key, 15000).then(function (r) { updMsg = (r.j && r.j.note) || 'انجام شد'; pendSvc = {}; paintUpd(); }); };
    all('[data-rb]', function (b) { b.onclick = function () { if (!window.confirm('نسخه‌ی قبلی ' + b.getAttribute('data-rb') + ' برگردانده شود؟')) return; req('POST', '/gb/update/rollback', { name: b.getAttribute('data-rb') }, key, 15000).then(function (r) { var j = r.j || {}; updMsg = j.ok ? '↩️ برگردانده شد' : '❌ ' + (j.error || 'خطا'); if (j.ok && j.svc) pendSvc[j.svc] = 1; loadUpd(); }); }; });
  }

  function prevHtml() {
    if (!updPrev) return '';
    var h = '<div class="h">ساختار تغییرات</div>', okc = 0;
    updPrev.forEach(function (p) {
      var r = p.res || {};
      if (!r.ok) { h += '<div class="pc"><b>' + esc(p.name) + '</b><div class="s" style="color:#f85149">❌ ' + esc(r.error || 'خطا') + '</div></div>'; return; }
      if (r.syntax) okc++;
      h += '<div class="pc"><b>' + esc(p.name) + '</b> ' + (r.isNew ? '(فایل جدید)' : '') + '<div class="s">' + (r.syntax ? '✅ نحو سالم' : '❌ ' + esc(r.syntaxError)) + (r.svc ? ' · سرویس: ' + esc(r.svc) : '') + '</div>' +
        row('حجم', fa(r.bytesOld / 1024, 1) + 'KB ← ' + fa(r.bytesNew / 1024, 1) + 'KB') + row('خطوط', '+' + fa(r.added) + ' / −' + fa(r.removed)) +
        (r.fAdded.length ? row('توابع جدید', esc(r.fAdded.join('، '))) : '') + (r.fChanged.length ? row('توابع تغییرکرده', esc(r.fChanged.join('، '))) : '') +
        (r.fRemoved.length ? row('توابع حذف‌شده', esc(r.fRemoved.join('، '))) : '') + (r.newFlags.length ? row('گزینه‌های تازه', esc(r.newFlags.join('، '))) : '') + '</div>';
    });
    return h + (okc ? '<button class="k" id="ub">✅ اعمال ' + fa(okc) + ' فایل سالم</button>' : '');
  }

  // ---------- تم و رنگ ----------
  var themeVars = null, themePend = {}, themeApp = {}, themeMsg = '';
  function toHex(v) {
    var m = String(v).trim().match(/^#([0-9a-f]{3})$/i); if (m) return '#' + m[1].split('').map(function (c) { return c + c; }).join('');
    if (/^#[0-9a-f]{6}$/i.test(v)) return String(v).toLowerCase();
    m = String(v).match(/^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/i); if (m) return '#' + [m[1], m[2], m[3]].map(function (x) { return ('0' + (+x).toString(16)).slice(-2); }).join('');
    return null;
  }
  function discoverVars() {
    var out = {};
    try {
      var cs = getComputedStyle(document.documentElement);
      Array.prototype.forEach.call(document.styleSheets, function (ss) {
        var rules; try { rules = ss.cssRules; } catch (e) { return; }
        Array.prototype.forEach.call(rules || [], function (r) {
          if (r.style && r.selectorText && /(^|,)\s*(:root|html|body)\s*(,|$)/.test(r.selectorText)) for (var i = 0; i < r.style.length; i++) { var n = r.style[i]; if (/^--[a-z0-9-]{1,30}$/.test(n)) { var v = cs.getPropertyValue(n).trim(); if (toHex(v)) out[n] = v; } }
        });
      });
    } catch (e) {}
    return out;
  }
  function paintTheme() {
    var key = getKey(); if (!key) { $('c').innerHTML = keyForm(); bindKey(); return; }
    if (!themeVars) themeVars = discoverVars();
    var names = Object.keys(themeVars).slice(0, 30), ap = cfg.app || {};
    var h = '<div class="s">رنگ‌های برنامه (از متغیرهای CSS خود صفحه خوانده می‌شود). با تغییر، همان لحظه می‌بینی؛ «ذخیره» برای همه‌ی دستگاه‌ها اعمال می‌کند.</div>';
    h += names.length ? names.map(function (n) { return '<div class="r"><span>' + esc(n) + '</span><input type="color" data-cv="' + esc(n) + '" value="' + (toHex(themePend[n] || themeVars[n]) || '#000000') + '" style="width:46px;height:26px;padding:0;margin:0"></div>'; }).join('') : '<div class="s">متغیر رنگی قابل‌ویرایش پیدا نشد. برای تنظیم رنگ، فایل index.html لازم است یا از تب دستیار کمک بگیر.</div>';
    h += '<div class="h">فونت و اندازه</div><select id="tf" style="width:100%;padding:6px;margin:4px 0;background:transparent;color:inherit;border:1px solid var(--bd,#30363d);border-radius:6px"><option value="default">پیش‌فرض برنامه</option><option value="tahoma">Tahoma</option><option value="segoe">Segoe UI</option><option value="arial">Arial</option><option value="system">فونت سیستم</option></select>';
    h += '<div class="r"><span>اندازه‌ی نوشته‌ها</span><span id="tsv">' + fa(themeApp.fontScale || ap.fontScale || 100) + '٪</span></div><input id="ts" type="range" min="80" max="140" step="5" value="' + (themeApp.fontScale || ap.fontScale || 100) + '">';
    h += '<button class="k" id="tsave">💾 ذخیره برای همه‌ی دستگاه‌ها</button><div class="s">' + esc(themeMsg) + '</div><div class="s">برگشت: تب «دستیار» ← تغییرات اخیر ← برگردان.</div>';
    $('c').innerHTML = h; $('tf').value = themeApp.fontFamily || ap.fontFamily || 'default';
    all('[data-cv]', function (i) { i.oninput = function () { var n = i.getAttribute('data-cv'); themePend[n] = i.value; try { document.documentElement.style.setProperty(n, i.value); } catch (e) {} }; });
    $('ts').oninput = function () { themeApp.fontScale = +$('ts').value; $('tsv').textContent = fa(themeApp.fontScale) + '٪'; try { document.documentElement.style.fontSize = themeApp.fontScale + '%'; } catch (e) {} };
    $('tf').onchange = function () { themeApp.fontFamily = $('tf').value; };
    $('tsave').onclick = function () {
      var ch = Object.keys(themePend).map(function (n) { return { key: 'ui.css.' + n, value: themePend[n] }; });
      if (themeApp.fontScale) ch.push({ key: 'ui.app.fontScale', value: themeApp.fontScale }); if (themeApp.fontFamily) ch.push({ key: 'ui.app.fontFamily', value: themeApp.fontFamily });
      if (!ch.length) { themeMsg = 'چیزی تغییر نکرده'; return paintTheme(); }
      req('POST', '/radar/copilot/direct', { changes: ch, msg: 'ویرایش تم' }, key, 15000).then(function (r) { themeMsg = r.j && r.j.ok ? '✅ ذخیره شد' : '❌ ' + ((r.j && r.j.error) || 'خطا'); if (r.j && r.j.ok) { themePend = {}; themeApp = {}; refreshCfg(); loadLog(); } paintTheme(); });
    };
  }

  // ---------- انتخاب ارزها ----------
  var coins = null, coinMsg = '';
  function loadCoins() { req('GET', '/coins', null, null, 9000).then(function (r) { coins = r.s === 200 && r.j && r.j.scan ? { scan: r.j.scan.slice(), scalp: (r.j.scalp || []).slice() } : { error: 'دریافت فهرست ارزها ممکن نشد' }; if (open && view === 'coins') paintCoins(); }); }
  function paintCoins() {
    var key = getKey(); if (!key) { $('c').innerHTML = keyForm(); bindKey(); return; }
    if (!coins) { $('c').innerHTML = '<div class="s">در حال دریافت…</div>'; return loadCoins(); }
    if (coins.error) { $('c').innerHTML = '<div class="s">⚠️ ' + esc(coins.error) + '</div>'; return; }
    var h = '<div class="s">ارزهایی که موتور بررسی می‌کند (هر فهرست حداکثر ۱۶، فقط جفت‌ارز USDT مثل BTCUSDT). بعد از «ذخیره» از چرخه‌ی بعدی اعمال می‌شود.</div>';
    [['scan', 'اسکنر / کوانت'], ['scalp', 'اسکالپ']].forEach(function (g) {
      h += '<div class="h">' + g[1] + ' (' + fa(coins[g[0]].length) + ')</div>' + coins[g[0]].map(function (c) { return '<span class="chip">' + esc(c) + ' <b data-cx="' + g[0] + ':' + esc(c) + '" style="cursor:pointer">✕</b></span>'; }).join('') +
        '<input id="ca-' + g[0] + '" placeholder="افزودن، مثلاً SOLUSDT"><button class="k u2" data-ca="' + g[0] + '">افزودن</button>';
    });
    h += '<button class="k" id="csave">💾 ذخیره</button><div class="s">' + esc(coinMsg) + '</div>';
    $('c').innerHTML = h;
    all('[data-cx]', function (b) { b.onclick = function () { var p = b.getAttribute('data-cx').split(':'); coins[p[0]] = coins[p[0]].filter(function (x) { return x !== p[1]; }); paintCoins(); }; });
    all('[data-ca]', function (b) { b.onclick = function () { var k = b.getAttribute('data-ca'), v = ($('ca-' + k).value || '').trim().toUpperCase(); if (!/^[A-Z0-9]{2,12}USDT$/.test(v)) { coinMsg = 'قالب نماد درست نیست (مثل SOLUSDT)'; return paintCoins(); } if (coins[k].length >= 16) { coinMsg = 'حداکثر ۱۶ ارز'; return paintCoins(); } if (coins[k].indexOf(v) < 0) coins[k].push(v); coinMsg = ''; paintCoins(); }; });
    $('csave').onclick = function () { req('GET', '/coins?scan=' + encodeURIComponent(coins.scan.join(',')) + '&scalp=' + encodeURIComponent(coins.scalp.join(',')), null, key, 15000).then(function (r) { coinMsg = r.j && r.j.ok ? '✅ ذخیره شد' : '❌ ' + ((r.j && r.j.error) || 'ذخیره نشد'); paintCoins(); }); };
  }

  // ---------- راهنمای مدیر ----------
  function guideList(q) {
    var h = '', n = 0; q = (q || '').trim();
    GUIDE.forEach(function (sec) {
      var it = sec[1].filter(function (x) { return !q || (x[0] + ' ' + x[1] + ' ' + sec[0]).indexOf(q) >= 0; });
      if (!it.length) return; n++;
      h += '<div class="h">' + esc(sec[0]) + '</div>' + it.map(function (x) { return '<div class="ls"><b>' + esc(x[0]) + ':</b> ' + esc(x[1]) + '</div>'; }).join('');
    });
    return n ? h : '<div class="s">چیزی پیدا نشد</div>';
  }
  function paintGuide() {
    $('c').innerHTML = '<input id="gs" placeholder="جستجو در راهنما (مثلاً نرخ موفقیت)"><div class="gd" id="gl">' + guideList('') + '</div>';
    $('gs').oninput = function () { $('gl').innerHTML = guideList($('gs').value); };
    $('c').innerHTML += '<button class="k x" id="dm">📋 کپی ساختار این صفحه (برای تحلیل و ساخت تغییر ظاهر)</button><div class="s" id="dmm">اول به همان تب برنامه برو که می‌خواهی تغییر کند (مثلاً «تحلیل»)، بعد ویجت را باز کن و این دکمه را بزن، و در چت پیست کن.</div>';
    $('gs').oninput = function () { $('gl').innerHTML = guideList($('gs').value); };
    $('dm').onclick = function () { copyText(domMap()).then(function (ok) { $('dmm').textContent = ok ? 'کپی شد ✅ حالا در چت پیست کن.' : 'کپی نشد؛ دوباره امتحان کن.'; }); };
  }

  function show(v) {
    view = v; all('.t button[data-v]', function (b) { b.className = b.getAttribute('data-v') === v ? 'a' : ''; });
    if (v === 'status') paintStatus(); else if (v === 'chat') { paintChat(); loadLog(); loadAi(); }
    else if (v === 'review') { paintReview(); if (!rev) loadReview(); }
    else if (v === 'users') { paintUsers(); loadUsers(); } else if (v === 'health') paintHealth(); else if (v === 'upd') { paintUpd(); loadUpd(); } else if (v === 'theme') paintTheme(); else if (v === 'coins') paintCoins(); else if (v === 'guide') paintGuide(); else paintPw();
  }
  all('.t button[data-v]', function (b) { b.onclick = function () { show(b.getAttribute('data-v')); }; });
  $('cl').onclick = function () { open = false; wrap.classList.remove('o'); };
  $('b').onclick = function () { open = !open; wrap.classList.toggle('o', open); if (open) { show(view); tick(); } };

  function tick() {
    var key = getKey();
    Promise.all([refreshCfg(), req('GET', '/engine/status'), key ? req('GET', '/radar/stats', null, key) : Promise.resolve({ s: 401, j: null }), key ? req('GET', '/radar/latest?limit=40', null, key) : Promise.resolve({ s: 401, j: null })])
      .then(function (r) {
        computeStatus(r[1], r[2], r[3], !key || r[2].s === 401); host.style.setProperty('--c', dot);
        if (open && view === 'status') paintStatus();
      });
  }
  function loop() { clearTimeout(timer); timer = setTimeout(function () { if (!document.hidden) tick(); loop(); }, 1000 * (open ? +B('refreshOpenSec', 15) : +B('refreshClosedSec', 45))); }

  // ---- ابزارهای مدیر: کارت کشویی داخل تب «پنل» ----
  function mountTools() {
    var tries = 0;
    function findCard() {
      var els = document.body.querySelectorAll('div,section,details,article'), h = null, i;
      for (i = 0; i < els.length; i++) { var e = els[i], t = (e.textContent || '').replace(/\s+/g, ' ').trim(); if (t.length < 120 && t.indexOf('تنظیمات اتصال') >= 0 && e.getBoundingClientRect().width > 0) { if (!h || h.contains(e)) h = e; } }
      if (!h) return null;
      var c = h; while (c.parentElement && c.parentElement !== document.body) { var cs = getComputedStyle(c), r = c.getBoundingClientRect(); if (r.width >= window.innerWidth * 0.8 && (parseFloat(cs.borderTopLeftRadius) || 0) >= 8) break; c = c.parentElement; }
      return c;
    }
    function place() {
      if (document.body.contains(host)) return;
      var c = findCard();
      if (c && c.parentNode) c.parentNode.insertBefore(host, c.nextSibling);
      else if (++tries > 6) document.body.appendChild(host);
    }
    place(); setInterval(place, 2500);
  }
  // ---- زنگوله‌ی هشدار کنار «آنلاین»، حذف نوار خطای بالا، تنظیم لبه‌ی نشان مدیر ----
  function uiTweaks() {
    var css = document.createElement('style');
    css.textContent = '@keyframes gbshake{0%,100%{transform:rotate(0)}15%{transform:rotate(18deg)}30%{transform:rotate(-16deg)}45%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}75%{transform:rotate(4deg)}}.gb-bell{position:relative;width:42px;height:42px;border-radius:50%;border:1px solid rgba(120,150,220,.45);background:rgba(20,30,55,.85);color:#e6edf3;font-size:20px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;margin:0 8px;vertical-align:middle;padding:0}.gb-bell.on{animation:gbshake 1.1s ease-in-out 3;border-color:#f85149}.gb-bell b{position:absolute;top:-5px;left:-5px;min-width:18px;height:18px;border-radius:9px;background:#f85149;color:#fff;font:700 11px/18px sans-serif;text-align:center;padding:0 4px}.gb-pop{position:absolute;z-index:2147483001;width:min(280px,86vw);max-height:50vh;overflow:auto;background:#0d1117;color:#e6edf3;border:1px solid #30363d;border-radius:12px;padding:8px;font-size:13px;direction:rtl;box-shadow:0 8px 28px #000a}.gb-pop div{padding:5px 4px;border-bottom:1px solid #21262d}';
    document.head.appendChild(css);
    var seen = 0, items = [], down = false, bell = null, pop = null, shakeT = 0;
    try { seen = +(localStorage.getItem('gb_bell_seen') || 0); } catch (e) {}
    var ms = function (v) { v = +v; return v < 1e12 ? v * 1000 : v; };
    function count() { var n = 0; items.forEach(function (x) { if (ms(x.created_at) > seen) n++; }); return n; }
    function render() {
      if (!bell) return; var n = count(), badge = down ? '!' : n ? (n > 9 ? '9+' : String(n)) : '';
      bell.innerHTML = '🔔' + (badge ? '<b>' + badge + '</b>' : ''); bell.title = down ? 'اتصال به سرور برقرار نیست' : n ? n + ' هشدار جدید' : 'هشدار جدیدی نیست';
      if ((n || down) && Date.now() - shakeT > 20000) { shakeT = Date.now(); bell.classList.remove('on'); void bell.offsetWidth; bell.classList.add('on'); }
    }
    function loadBell() { req('GET', '/gb/history?limit=15', null, null, 9000).then(function (r) { down = r.s === 0; if (r.s === 200 && r.j && r.j.rows) items = r.j.rows; render(); }); }
    function togglePop() {
      if (pop) { pop.parentNode.removeChild(pop); pop = null; return; }
      pop = document.createElement('div'); pop.className = 'gb-pop';
      pop.innerHTML = down ? '<div>اتصال به سرور برقرار نیست؛ اینترنت یا فیلترشکن را بررسی کن.</div>' : (items.length ? items.slice(0, 10).map(function (x) { return '<div><b>' + esc(x.symbol) + '</b> ' + (x.signal_type === 'LONG' ? '🟢 لانگ' : '🔴 شورت') + ' · امتیاز ' + fa(x.confidence_score || 0) + ' · ' + ago(ms(x.created_at)) + '</div>'; }).join('') : '<div>هشداری ثبت نشده</div>');
      var r = bell.getBoundingClientRect(); document.body.appendChild(pop);
      pop.style.top = (r.bottom + window.scrollY + 6) + 'px'; pop.style.left = Math.max(8, Math.min(window.innerWidth - 290, r.left + window.scrollX - 120)) + 'px';
      seen = Date.now(); try { localStorage.setItem('gb_bell_seen', String(seen)); } catch (e) {} render();
    }
    function findPill() {
      var els = document.body.querySelectorAll('div,span,a,button'), best = null, ba = 1e12, i;
      for (i = 0; i < els.length; i++) {
        var e = els[i]; if (e.className === 'gb-bell' || (e.closest && e.closest('.gb-pop'))) continue;
        var t = (e.textContent || '').replace(/\s+/g, ' ').trim(); if (t.length > 18 || !/[0-9۰-۹]+\s*آنلاین|آنلاین\s*[0-9۰-۹]+/.test(t)) continue;
        var cs = getComputedStyle(e), r = e.getBoundingClientRect();
        if ((parseFloat(cs.borderTopLeftRadius) || 0) >= 10 && (parseFloat(cs.borderTopWidth) || 0) >= 1 && r.width * r.height < ba && r.width > 0) { best = e; ba = r.width * r.height; }
      }
      return best;
    }
    function hideBanner() {
      var els = document.body.querySelectorAll('div,span,p,section'), i;
      for (i = 0; i < els.length; i++) {
        var e = els[i]; if (e.getAttribute('data-gb-hid')) continue;
        var t = (e.textContent || '').replace(/[\s⚠️⚠]+/g, ''); if (!t || t.length > 26 || t.indexOf('api.sgzco.ir') < 0) continue;
        var c = e; while (c.parentElement && c.parentElement !== document.body) { if (c.getBoundingClientRect().width >= window.innerWidth * 0.8) break; c = c.parentElement; }
        var r = c.getBoundingClientRect(), cs = getComputedStyle(c), m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(cs.borderTopColor + ' ' + cs.backgroundColor + ' ' + cs.borderColor);
        if (r.height < 140 && r.top + window.scrollY < 700 && m && +m[1] > 140 && +m[2] < 120) { c.style.display = 'none'; c.setAttribute('data-gb-hid', '1'); e.setAttribute('data-gb-hid', '1'); }
      }
    }
    function fixBadge() {
      var els = document.body.querySelectorAll('div,span,button,a'), i;
      for (i = 0; i < els.length; i++) {
        var e = els[i], t = (e.textContent || '').replace(/\s+/g, ''); if (t.length > 9 || t.indexOf('👑') < 0 || t.indexOf('مدیر') < 0) continue;
        var c = e, k; for (k = 0; k < 4; k++) { if (getComputedStyle(c).position === 'fixed') break; if (!c.parentElement || c.parentElement === document.body) break; c = c.parentElement; }
        if (getComputedStyle(c).position === 'fixed') { c.style.setProperty('left', '12px', 'important'); c.style.setProperty('right', 'auto', 'important'); c.style.setProperty('top', 'auto', 'important'); c.style.setProperty('bottom', 'calc(16px + env(safe-area-inset-bottom))', 'important'); }
      }
    }
    function place() {
      try { hideBanner(); fixBadge(); } catch (e) {}
      try {
        if (!bell || !document.body.contains(bell)) {
          var pill = findPill(); if (!pill || !pill.parentNode) return;
          bell = document.createElement('button'); bell.className = 'gb-bell'; bell.type = 'button'; bell.onclick = togglePop;
          pill.parentNode.insertBefore(bell, pill.nextSibling); render();
        }
      } catch (e) {}
    }
    document.addEventListener('click', function (ev) { if (pop && bell && !bell.contains(ev.target) && !pop.contains(ev.target)) { pop.parentNode.removeChild(pop); pop = null; } });
    place(); setInterval(place, 1800); loadBell(); setInterval(loadBell, 60000);
  }
  function boot() {
    if (TOOLS) { mountTools(); applyCfg(); refreshCfg(); return; }
    document.body.appendChild(host); applyCfg(); tick(); loop(); uiTweaks();
  }
  try { if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot); } catch (e) { console.error('GolbitBrain:', e); }
}
GB('brain'); GB('tools');
