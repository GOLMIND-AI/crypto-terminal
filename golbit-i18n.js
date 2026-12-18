/* ===== GOLBIT Deep i18n Engine (FA / EN + Extensible) ===== */
(function () {
  const LS_KEY = 'gl_lang';
  const urlLang = new URLSearchParams(location.search).get('lang');
  let lang = (urlLang === 'en' || urlLang === 'fa') ? urlLang : (localStorage.getItem(LS_KEY) || 'fa');
  if (urlLang === 'en' || urlLang === 'fa') {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
  }

  const FA_DIGITS = { '۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9','٪':'%','٫':'.','،':', ' };
  const toEnDigits = s => String(s).replace(/[۰-۹٪٫،]/g, c => FA_DIGITS[c] || c);

  /* دیکشنری دقیق و تخصصی (قابل توسعه برای زبان‌های دیگر) */
  const EN_EXACT = {
    'ترمینال هوشمند': 'Smart Terminal',
    'در حال اتصال...': 'Connecting...',
    'آنلاین (لحظه‌ای)': 'Live',
    'خطای ارتباط؛ در حال بازیابی...': 'Connection error; reconnecting...',
    'اینترنت دستگاه قطع است': 'Device offline',
    'انس جهانی طلا (PAXG)': 'Global Gold (PAXG)',
    'بیت‌کوین': 'Bitcoin',
    'پنل': 'Panel',
    'سیگنال': 'Signals',
    'تحلیل': 'Analysis',
    'راهنما': 'Guide',
    'پیام': 'Chat',
    'درباره': 'About',
    'اسکالپ ۱۰ تا ۲۰ دقیقه': 'Scalp (10–20 min)',
    'اسکنر فرصت معامله': 'Opportunity Scanner',
    'در حال دریافت...': 'Loading...',
    'در حال اسکن بازار...': 'Scanning market...',
    'در حال اسکن...': 'Scanning...',
    'در انتظار داده': 'Waiting for data',
    'در انتظار اتصال': 'Waiting for connection',
    'جمع‌آوری داده...': 'Collecting data...',
    'داده دریافت نشد': 'No data received',
    'خطا در اسکن': 'Scan error',
    'بدون سیگنال معتبر': 'No valid signal',
    'ورود ممنوع': 'No Entry',
    'منتظر تأیید': 'Waiting for confirmation',
    '🔴 زنده': '🔴 Live',
    '⭐ پیشنهادهای اخیر': '⭐ Recent Setups',
    '🔄 دنبال بهترین': '🔄 Auto Best',
    'ورود تا حداکثر': 'Entry → Max Entry',
    'حد ضرر': 'Stop Loss (SL)',
    'حد سود': 'Take Profit (TP)',
    'حد سود (TP)': 'Take Profit (TP)',
    'حد ضرر (SL)': 'Stop Loss (SL)',
    'RR خالص': 'Net R:R',
    'جزئیات تحلیل': 'Analysis Details',
    'دلایل': 'Reasons',
    '📈 روی نمودار': '📈 Open Chart',
    'روی نمودار': 'Open Chart',
    'ماشین‌حساب': 'Calculator',
    'اسکن دوباره': 'Rescan',
    '✓ همه گیت‌ها': '✓ All Gates Passed',
    '✓ سیگنال': '✓ Signal',
    '✓ تأیید': '✓ Confirmed',
    '📉 قدرت کم': '📉 Low Score',
    '۱ دقیقه': '1m',
    '۵ دقیقه': '5m',
    '۱۵ دقیقه': '15m',
    '۱ ساعت': '1h',
    'نمودار دامیننس تتر (USDT.D)': 'Tether Dominance (USDT.D)',
    'تأیید چندتایم‌فریم': 'Multi-Timeframe Confirmation',
    '۱ ساعته': '1 Hour',
    '۴ ساعته': '4 Hours',
    'روزانه': 'Daily',
    'صعودی ▲': 'Bullish ▲',
    'نزولی ▼': 'Bearish ▼',
    'مختلط': 'Mixed',
    'تحلیل مشتقات': 'Derivatives Analysis',
    'نرخ فاندینگ': 'Funding Rate',
    'اختلاف مارک و ایندکس': 'Mark / Index Basis',
    'تغییر اوپن‌اینترست ۲۴س': '24h Open Interest',
    'نسبت لانگ به شورت': 'Long / Short Ratio',
    'قدرت سیگنال': 'Signal Strength',
    'ماشین‌حساب ریسک و حجم': 'Risk & Position Calculator',
    'سرمایه (USDT)': 'Capital (USDT)',
    'ریسک هر معامله (٪)': 'Risk per Trade (%)',
    'لوریج': 'Leverage',
    'جهت': 'Side',
    'قیمت ورود': 'Entry Price',
    'پر کردن از آخرین سیگنال': 'Fill from Last Signal',
    'دفترچه سیگنال و وین‌ریت': 'Signal Journal & Win Rate',
    'بسته‌شده | باز': 'Closed | Open',
    'وین‌ریت': 'Win Rate',
    'میانگین R هر معامله': 'Avg R per Trade',
    'پاک کردن دفترچه': 'Clear Journal',
    'خروجی CSV': 'Export CSV',
    'پشتیبان JSON': 'Backup JSON',
    'بازیابی پشتیبان': 'Restore Backup',
    'کنترل ریسک': 'Risk Control',
    'آزاد': 'Active',
    'قفل فعال': 'Locked',
    'سقف ضرر روزانه (R)': 'Daily Loss Limit (R)',
    'حداکثر ضرر پشت‌سرهم': 'Max Loss Streak',
    'حداکثر معامله‌ی باز': 'Max Open Trades',
    'نتیجه‌ی امروز': 'Today Result',
    'ضرر پشت‌سرهم': 'Loss Streak',
    'معامله‌ی باز': 'Open Trades',
    'بک‌تست اسکنر روی تاریخچه': 'Scanner Historical Backtest',
    'اجرا برای نماد انتخاب‌شده': 'Run for Selected Symbol',
    'بک‌تست اسکنر روی ۱۰ روز اخیر': 'Backtest scanner on last 10 days',
    '📊 آمار نتایج دفترچه': '📊 Journal Performance Stats',
    'به‌تفکیک ارز': 'By Symbol',
    'به‌تفکیک موتور': 'By Engine',
    'به‌تفکیک امتیاز': 'By Score',
    'به‌تفکیک ساعت (تهران)': 'By Hour (Tehran)',
    'تعداد': 'Count',
    'برد': 'Win',
    'باخت': 'Loss',
    'منقضی': 'Expired',
    'جمع R': 'Total R',
    'میانگین R': 'Avg R',
    '🤖 دستیار هوشمند': '🤖 AI Assistant',
    '💬 پیام به مدیر': '💬 Support Chat',
    '🤖 دستیار هوشمند GOLBIT': '🤖 GOLBIT AI Assistant',
    'متصل به داده زنده': 'Live Data Connected',
    'ارسال': 'Send',
    'پاک کردن گفتگو': 'Clear Chat',
    '🔔 هشدار تلگرام': '🔔 Telegram Alerts',
    'اتصال تلگرام': 'Connect Telegram',
    'پیام آزمایشی': 'Test Message',
    'قطع اتصال': 'Disconnect',
    '✓ متصل است': '✓ Connected',
    'متصل نیست': 'Not connected',
    '👤 حساب': '👤 Account',
    'ورود کاربر': 'User Login',
    'ورود مدیر': 'Admin Login',
    '🪙 ارزهای موتور': '🪙 Engine Watchlist',
    'ذخیره و اعمال': 'Save & Apply',
    '🎨 ظاهر': '🎨 Appearance',
    'تم': 'Theme',
    'رنگ تأکید': 'Accent Color',
    'فونت': 'Font',
    'اندازه‌ی نوشته': 'Font Size',
    '🕘 تاریخچه هشدارها': '🕘 Alert History',
    'تلاش دوباره': 'Retry',
    'تست صدا و اعلان': 'Test Sound & Alert',
    'اشتراک نداری': 'No Active Subscription',
    'سالانه': 'Annual',
    'سه‌ماهه': 'Quarterly',
    'ماهانه': 'Monthly',
    'ادامه': 'Continue',
    'فعلاً نه، بعداً': 'Maybe Later',
    '✅ پرداخت کردم، بررسی کن': '✅ I Paid, Verify',
    'تغییر پلن': 'Change Plan',
    'بستن': 'Close',
    'کپی': 'Copy',
    'کپی شد ✓': 'Copied ✓',
    'بازیابی': 'Restore',
    'ورود': 'Login',
    '🔒 بدون اشتراک · خرید': '🔒 Free Mode · Upgrade',
    '👑 مدیر': '👑 Admin',
    'همه‌ی اتصال‌ها سالم است': 'All connections healthy',
    '✅ همه‌ی اتصال‌ها سالم است': '✅ All connections healthy',
    'هشدارهای فنی': 'Technical Alerts'
  };

  /* جایگزینی‌های الگویی برای متن‌های پویا (موتور، ویجت، اعداد) */
  const EN_PATTERNS = [
    [/آنلاین/g, 'Online'],
    [/\(۲۴ساعت\)/g, '(24h)'],
    [/سیگنال معتبر/g, 'Valid Signal(s)'],
    [/سیگنال اسکالپ/g, 'Scalp Signal(s)'],
    [/بدون سیگنال · /g, 'No Signal · '],
    [/ارز$/g, 'coins'],
    [/ارزها/g, 'Coins'],
    [/همه ارزها/g, 'All Coins'],
    [/پیشنهادهای اخیر/g, 'Recent Setups'],
    [/بایاس بازار:/g, 'Market Bias:'],
    [/صعودی/g, 'Bullish'],
    [/نزولی/g, 'Bearish'],
    [/خنثی/g, 'Neutral'],
    [/قدرت /g, 'Score '],
    [/امتیاز /g, 'Score '],
    [/فقط مشاهده/g, 'Watch Only'],
    [/انقضا ۲۰ دقیقه/g, 'Expires in 20m'],
    [/موتور خودکار کوانت/g, 'Auto Quant Engine'],
    [/آماده‌باش/g, 'STANDBY'],
    [/وضعیت بازار:/g, 'Market Status:'],
    [/امتیاز تا ماشه/g, 'pts to trigger'],
    [/مانع اصلی:/g, 'Top Blocker:'],
    [/در کمین سیگنال/g, 'Near Trigger'],
    [/جریان /g, 'Flow '],
    [/قیمت /g, 'Price '],
    [/دفتر /g, 'Book '],
    [/مشتقات /g, 'Deriv '],
    [/اسکالپ/g, 'Scalp'],
    [/اسکنر/g, 'Scanner'],
    [/تتر/g, 'USDT'],
    [/روز مانده/g, 'days left'],
    [/ساعت مانده/g, 'hrs left'],
    [/آزمایشی:/g, 'Trial:'],
    [/اشتراک:/g, 'Pro:'],
    [/نسخه /g, 'Version '],
    [/دقیقه پیش/g, 'm ago'],
    [/الان/g, 'Just now']
  ];

  const COIN_EN = {
    'بیت‌کوین BTC':'Bitcoin BTC','اتریوم ETH':'Ethereum ETH','سولانا SOL':'Solana SOL',
    'بایننس‌کوین BNB':'BNB','ریپل XRP':'XRP','دوج‌کوین DOGE':'Dogecoin DOGE',
    'کاردانو ADA':'Cardano ADA','آوالانچ AVAX':'Avalanche AVAX','چین‌لینک LINK':'Chainlink LINK',
    'پولکادات DOT':'Polkadot DOT','لایت‌کوین LTC':'Litecoin LTC','ترون TRX':'TRON TRX',
    'کازماس ATOM':'Cosmos ATOM','نیر NEAR':'NEAR','سویی SUI':'Sui SUI',
    'آپتوس APT':'Aptos APT','آربیتروم ARB':'Arbitrum ARB','آپتیمیزم OP':'Optimism OP',
    'اینجکتیو INJ':'Injective INJ','آوه AAVE':'Aave AAVE','زیکش ZEC':'Zcash ZEC','طلا PAXG':'Gold PAXG'
  };

  function translateText(raw) {
    if (!raw || !/[\u0600-\u06FF]/.test(raw)) return raw;
    const trimmed = raw.trim();
    if (EN_EXACT[trimmed]) return raw.replace(trimmed, EN_EXACT[trimmed]);
    if (COIN_EN[trimmed]) return raw.replace(trimmed, COIN_EN[trimmed]);
    let out = raw;
    for (const [re, rep] of EN_PATTERNS) out = out.replace(re, rep);
    out = toEnDigits(out);
    return out;
  }

  function walkAndTranslate(root) {
    if (lang !== 'en' || !root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const p = node.parentElement;
      if (!p || p.tagName === 'SCRIPT' || p.tagName === 'STYLE') continue;
      const v = node.nodeValue;
      if (!v || !/[\u0600-\u06FF]/.test(v)) continue;
      const nv = translateText(v);
      if (nv !== v) node.nodeValue = nv;
    }
    if (root.querySelectorAll) {
      root.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(el => {
        if (el.placeholder && /[\u0600-\u06FF]/.test(el.placeholder)) {
          if (el.id === 'aiIn') el.placeholder = 'Ask anything about markets, coins, risk, or GOLBIT...';
          else if (el.id === 'chatIn') el.placeholder = 'Write your message...';
          else el.placeholder = translateText(el.placeholder);
        }
      });
    }
  }

  function injectCss() {
    let st = document.getElementById('gb-i18n-css');
    if (!st) {
      st = document.createElement('style');
      st.id = 'gb-i18n-css';
      document.head.appendChild(st);
    }
    st.textContent = `
      #gbLangBtn{cursor:pointer;font-weight:800;letter-spacing:.4px;padding:2px 8px!important;font-size:11px!important;border-color:var(--accent)!important;color:#fff!important;background:rgba(108,155,255,.16)!important}
      html[lang="en"] body{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif!important}
      html[lang="en"] .r4>.card:has(#usdIr),html[lang="en"] .r4>.card:has(#goldIr){display:none!important}
      html[lang="en"] .r4{grid-template-columns:1fr 1fr!important}
      html[lang="en"] .toast .x,html[lang="en"] #gl-modal .x{left:auto;right:10px}
      html[lang="en"] #gl-modal,html[lang="en"] .terms{direction:ltr}
      html[lang="en"] #gl-chip{left:auto!important;right:14px!important}
    `;
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    injectCss();
    const conn = document.querySelector('header .conn');
    if (conn) {
      let btn = document.getElementById('gbLangBtn');
      if (!btn) {
        btn = document.createElement('button');
        btn.id = 'gbLangBtn';
        btn.type = 'button';
        btn.className = 'chip';
        btn.addEventListener('click', () => {
          const next = lang === 'fa' ? 'en' : 'fa';
          try { localStorage.setItem(LS_KEY, next); } catch (e) {}
          const u = new URL(location.href);
          u.searchParams.set('lang', next);
          location.href = u.toString();
        });
        conn.prepend(btn);
      }
      btn.textContent = lang === 'fa' ? '🌐 EN' : '🌐 فا';
      btn.title = lang === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی';
    }
    if (lang === 'en') {
      walkAndTranslate(document.body);
      const obs = new MutationObserver(muts => {
        for (const m of muts) {
          if (m.type === 'characterData' && m.target.nodeValue) {
            const nv = translateText(m.target.nodeValue);
            if (nv !== m.target.nodeValue) m.target.nodeValue = nv;
          } else if (m.addedNodes && m.addedNodes.length) {
            m.addedNodes.forEach(n => {
              if (n.nodeType === 1) walkAndTranslate(n);
              else if (n.nodeType === 3 && n.nodeValue) {
                const nv = translateText(n.nodeValue);
                if (nv !== n.nodeValue) n.nodeValue = nv;
              }
            });
          }
        }
      });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  window.GL_I18N = { getLang: () => lang, translateText, EN_EXACT };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyLang);
  else applyLang();
})();
