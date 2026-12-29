/* ===== GOLBIT Deep i18n Engine v2 (FA / EN + Extensible) ===== */
(function () {
  const LS_KEY = 'gl_lang';
  const urlLang = new URLSearchParams(location.search).get('lang');
  const isIranUser = /^fa/i.test(navigator.language || '') || (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Tehran');
let lang = (urlLang === 'en' || urlLang === 'fa') ? urlLang : (localStorage.getItem(LS_KEY) || (isIranUser ? 'fa' : 'en'));
  if (urlLang === 'en' || urlLang === 'fa') {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
  }

  const FA_DIGITS = { '۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9','٪':'%','٫':'.','،':', ' };
  const toEnDigits = s => String(s).replace(/[۰-۹٪٫،]/g, c => FA_DIGITS[c] || c);

  /* ۱. ترجمهٔ کامل صفحات راهنما (Guide) و درباره ما (About) */
  const release = document.querySelector('meta[name="gl-version"]').content;
  const GUIDE_EN = `
    <h2>📖 User Guide (v${release})</h2>
    <p>This tool is for <b>analytical and educational purposes only</b> and is not financial advice. No signal guarantees profit. Always use a Stop Loss (SL) and manage your risk strictly.</p>
    <h3>1. Quick Start</h3>
    <ul>
      <li>Open the terminal; your first 24 hours are free with full access.</li>
      <li>In the <b>Panel</b> tab, select up to 15 coins for each engine and enable audio/push alerts.</li>
      <li>In the <b>Signals</b> tab, the Auto Quant Engine (HUD), 10–20m Scalp Engine, and Opportunity Scanner run automatically with exact Entry, SL, and TP levels.</li>
    </ul>
    <h3>2. Tabs Overview</h3>
    <ul>
      <li><b>Panel:</b> Connection settings, watchlist selection, appearance, device sync, Telegram alerts, and alert history.</li>
      <li><b>Signals:</b> Three live engines side by side — Auto Quant HUD, Scalp (10–20m), and Opportunity Scanner.</li>
      <li><b>Analysis:</b> Live charts for 21 major coins + Gold, USDT.D dominance, Risk Calculator, Signal Journal, Stats, and Backtest.</li>
      <li><b>Chat:</b> Live AI Market Assistant + direct support chat.</li>
    </ul>
    <h3>3. Core Engines & Golden Setup</h3>
    <ul>
      <li><b>🧠 Auto Quant Engine v${release} (HUD):</b> Scans selected coins across 15m/1h using 8 layers (Market Structure, SMC/ICT, Price Action, Momentum, VWAP, Derivatives, MTF Alignment, BTC Correlation) with real exchange fee deduction.</li>
      <li><b>⚡ Scalp (10–20m):</b> Short-term trades based on live order flow, order book imbalance, and 5m structure.</li>
      <li><b>🎯 Opportunity Scanner:</b> Multi-hour setups based on 1h/4h trends and independent confirmations.</li>
      <li><b>🏆 Golden Setup:</b> Triggered when both Trend Scanner and Scalp Engine align simultaneously on the same coin. Rare and not guaranteed.</li>
    </ul>
    <h3>4. Smart Safety Shields</h3>
    <ul>
      <li><b>🔒 US Market Open Lock (±5m):</b> Blocks new signals 5 minutes before/after NYSE open (09:25–09:35 NY time) to avoid whipsaw volatility.</li>
      <li><b>⚖ Crowd / L/S Ratio Filter:</b> Penalizes or blocks overcrowded Long/Short setups to avoid liquidity sweeps.</li>
      <li><b>📍 RSI, VWAP & USDT.D:</b> Prevents chasing overbought/oversold extremes and factors in Tether dominance liquidity flow.</li>
    </ul>
    <h3>5. Key Terms</h3>
    <table>
      <tr><td><b>LONG / SHORT</b></td><td>Betting on price rising (Green) or falling (Red).</td></tr>
      <tr><td><b>Entry / Max Entry</b></td><td>Suggested entry zone. Do not chase if price moves past Max Entry.</td></tr>
      <tr><td><b>SL / TP1 / TP2</b></td><td>Stop Loss and Take Profit targets. TP1 is closer and higher probability.</td></tr>
      <tr><td><b>Net R:R</b></td><td>Reward-to-Risk ratio after deducting trading fees and slippage.</td></tr>
      <tr><td><b>Score (0–100)</b></td><td>Strength of combined confirmations (not a guaranteed win probability).</td></tr>
    </table>
    <h3>6. Subscription & Pricing</h3>
    <table>
      <tr><td><b>Free Trial</b></td><td>24 hours from first visit; all features unlocked.</td></tr>
      <tr><td><b>Monthly</b></td><td>9.99 USDT</td></tr>
      <tr><td><b>Quarterly</b></td><td>26.99 USDT (~10% off)</td></tr>
      <tr><td><b>Annual</b></td><td>89.99 USDT (~25% off)</td></tr>
    </table>
    <p>Payments are processed automatically via <b>USDT (TRC20)</b>. Blockchain payments are irreversible; always test the terminal during the 24h free trial first.</p>
  `;

  const ABOUT_EN = `
    <h2>About GOLBIT</h2>
    <p><b>Follow the market; not guesswork.</b></p>
    <p>GOLBIT is an intelligent financial terminal combining price structure, live order flow, derivatives data, and strict risk management in one unified workspace.</p>
    <h3>What is the Heart of GOLBIT?</h3>
    <p>GOLBIT is not a magic signal generator; it is a <b>multi-layer smart filter</b>. Three independent engines continuously scan your watchlist and stay silent most of the time—only firing when multiple independent confirmations align with a clean R:R setup.</p>
    <ul>
      <li><b>Auto Quant Engine v${release} (HUD):</b> 8-layer automated market analysis with live gate monitoring.</li>
      <li><b>Opportunity Scanner:</b> Multi-hour trend setups with structure, volume, taker delta, funding, and USDT.D checks.</li>
      <li><b>Scalp Engine (10–20m):</b> Real-time order flow, order book depth, and 5m structure with spread/slippage gates.</li>
      <li><b>Self-Learning & Transparency:</b> Tracks real outcomes 24/7, displays losses transparently, and validates updates via Walk-Forward testing.</li>
    </ul>
    <h3>Terms & Privacy</h3>
    <ul>
      <li>GOLBIT is an analytical and educational tool, not financial advice. You are solely responsible for your trades.</li>
      <li>We never ask for your name, phone number, or email—only an anonymous device ID is used.</li>
      <li>Each subscription supports up to 2 devices.</li>
    </ul>
    <p style="text-align:center;margin-top:16px"><b>GOLBIT v${release} | See the Market. Catch the Signal.</b></p>
  `;

  /* ۲. دیکشنری دقیق (تب‌ها، پنل، تحلیل، موتور کوانت، اشتراک) */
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

    /* تب سیگنال */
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
    'هنوز پیشنهادی ثبت نشده. پیشنهادهای نزدیک به سیگنال تا ۳۰ دقیقه اینجا می‌مانند.': 'No recent setups yet. Near-trigger setups stay here for 30 minutes.',

    /* تب تحلیل */
    '۱ دقیقه': '1m', '۵ دقیقه': '5m', '۱۵ دقیقه': '15m', '۱ ساعت': '1h',
    'نمودار دامیننس تتر (USDT.D)': 'Tether Dominance (USDT.D)',
    'تأیید چندتایم‌فریم': 'Multi-Timeframe Confirmation',
    '۱ ساعته': '1 Hour', '۴ ساعته': '4 Hours', 'روزانه': 'Daily',
    'صعودی ▲': 'Bullish ▲', 'نزولی ▼': 'Bearish ▼', 'مختلط': 'Mixed',
    '۱ساعته و ۴ساعته صعودی': '1H & 4H Bullish',
    '۱ساعته و ۴ساعته نزولی': '1H & 4H Bearish',
    'تایم‌فریم‌ها هم‌جهت نیستند': 'Timeframes not aligned',
    'دریافت ناموفق؛ ورود غیرفعال': 'Fetch failed; entry disabled',
    'تحلیل مشتقات': 'Derivatives Analysis',
    'نرخ فاندینگ': 'Funding Rate',
    'اختلاف مارک و ایندکس': 'Mark / Index Basis',
    'تغییر اوپن‌اینترست ۲۴س': '24h Open Interest',
    'نسبت لانگ به شورت': 'Long / Short Ratio',
    'قدرت سیگنال': 'Signal Strength',
    'حد سود / ضرر': 'TP / SL',
    'تا وضوح سیگنال وارد نشو': 'Wait for a clear signal',
    'خنثی · وارد نشو': 'Neutral · No Entry',
    'LONG · لانگ ببند': 'LONG · Bullish',
    'SHORT · شورت ببند': 'SHORT · Bearish',
    'ماشین‌حساب ریسک و حجم': 'Risk & Position Calculator',
    'سرمایه (USDT)': 'Capital (USDT)',
    'ریسک هر معامله (٪)': 'Risk per Trade (%)',
    'لوریج': 'Leverage',
    'جهت': 'Side',
    'قیمت ورود': 'Entry Price',
    'پر کردن از آخرین سیگنال': 'Fill from Last Signal',
    'ریسک هدف': 'Target Risk',
    'ریسک واقعی (با کارمزد و بعد از رند)': 'Actual Risk (incl. fees)',
    'فاصله تا حد ضرر': 'Stop Loss Distance',
    'حجم پوزیشن': 'Position Size',
    'ارزش پوزیشن': 'Position Value',
    'مارجین لازم': 'Required Margin',
    'لیکوییدیشن تقریبی': 'Est. Liquidation',
    'R:R خالص تا TP': 'Net R:R to TP',
    'سود خالص در TP': 'Net Profit at TP',
    'مجموع اگر هر دو هدف بخورند': 'Total if both TPs hit',
    'مقادیر باید معتبر باشند؛ ریسک بین ۰ تا ۱۰۰٪ و لوریج بین ۱ تا ۱۲۵ باشد.': 'Enter valid values (Risk 0–100%, Leverage 1–125x).',
    'سیگنال فعالی برای پر کردن وجود ندارد؛ مقادیر را دستی وارد کن.': 'No active signal to auto-fill; enter values manually.',
    'دفترچه سیگنال و وین‌ریت': 'Signal Journal & Win Rate',
    'ثبت خودکار سیگنال‌ها و ارزیابی با قیمت زنده': 'Auto-logs signals and tracks live outcomes',
    'بسته‌شده | باز': 'Closed | Open',
    'وین‌ریت': 'Win Rate',
    'میانگین R هر معامله': 'Avg R per Trade',
    'پاک کردن دفترچه': 'Clear Journal',
    'خروجی CSV': 'Export CSV',
    'پشتیبان JSON': 'Backup JSON',
    'بازیابی پشتیبان': 'Restore Backup',
    'هنوز سیگنالی ثبت نشده. وقتی اجماع و تایم‌فریم‌ها هم‌زمان تأیید کنند، خودکار ثبت می‌شود.': 'No signals logged yet.',
    'کنترل ریسک': 'Risk Control',
    'آزاد': 'Active', 'قفل فعال': 'Locked',
    'سقف ضرر روزانه (R)': 'Daily Loss Limit (R)',
    'حداکثر ضرر پشت‌سرهم': 'Max Loss Streak',
    'حداکثر معامله‌ی باز': 'Max Open Trades',
    'نتیجه‌ی امروز': 'Today Result',
    'ضرر پشت‌سرهم': 'Loss Streak',
    'معامله‌ی باز': 'Open Trades',
    'R = ریسک هر معامله': 'R = Risk per trade',
    'بک‌تست اسکنر روی تاریخچه': 'Scanner Historical Backtest',
    'اجرا برای نماد انتخاب‌شده': 'Run for Selected Symbol',
    'بک‌تست اسکنر روی ۱۰ روز اخیر': 'Backtest scanner on last 10 days',
    'در حال دریافت تاریخچه...': 'Fetching history...',
    '📊 آمار نتایج دفترچه': '📊 Journal Performance Stats',
    'برد، باخت و منقضی‌شده به‌تفکیک. با نمونه‌ی کمتر از ۲۰ به درصدها اعتماد نکن.': 'Wins, losses, and expired trades breakdown (min 20 samples for reliability).',
    'هنوز معامله‌ی بسته‌شده‌ای ثبت نشده.': 'No closed trades recorded yet.',
    'به‌تفکیک ارز': 'By Symbol',
    'به‌تفکیک موتور': 'By Engine',
    'به‌تفکیک امتیاز': 'By Score',
    'به‌تفکیک ساعت (تهران)': 'By Hour (Tehran)',
    'تعداد': 'Count', 'برد': 'Win', 'باخت': 'Loss', 'منقضی': 'Expired', 'جمع R': 'Total R', 'میانگین R': 'Avg R',

    /* تب پنل */
    '⚙ تنظیمات: اتصال ایران، سرور و هشدار': '⚙ Settings: Server, Connection & Alerts',
    'هزینه رفت‌وبرگشت اسکالپ (٪ کارمزد + لغزش)': 'Scalp Round-Trip Cost (% fee + slippage)',
    'اسکالپ هوشمند روی همهٔ ارزها (یک اتصال زنده برای همهٔ ارزهای انتخاب‌شده)': 'Smart Multi-Coin Scalp (single live stream for watchlist)',
    'تلاش دوباره': 'Retry',
    'تست صدا و اعلان': 'Test Sound & Alert',
    'همه منابع سالم': 'All sources healthy',
    '🔔 هشدار تلگرام': '🔔 Telegram Alerts',
    '«اسکنر فرصت» و «پیشنهاد طلایی» را حتی وقتی برنامه بسته است در تلگرام بگیر. اتصال را بزن، در تلگرام روی Start بزن؛ تمام.': 'Receive Scanner & Golden Setup alerts on Telegram even when the app is closed. Tap Connect and press Start in Telegram.',
    'اتصال تلگرام': 'Connect Telegram',
    'پیام آزمایشی': 'Test Message',
    'قطع اتصال': 'Disconnect',
    '✓ متصل است': '✓ Connected',
    'متصل نیست': 'Not connected',
    '👤 حساب': '👤 Account',
    'اگر مدیر برایت نام کاربری و رمز ساخته، از اینجا وارد شو.': 'If you have a username and password, log in here.',
    'ورود کاربر': 'User Login',
    'ورود مدیر': 'Admin Login',
    '🪙 ارزهای موتور': '🪙 Engine Watchlist',
    'با تیک زدن، ارزهای هر موتور را انتخاب کن. «پیشنهاد طلایی» فقط برای ارزی است که در هر دو فهرست باشد.': 'Select coins for each engine. Golden Setups only trigger for coins selected in both lists.',
    '⚡ اسکالپ': '⚡ Scalp',
    '🎯 اسکنر فرصت': '🎯 Opportunity Scanner',
    'حداکثر ۱۵ ارز هم‌زمان.': 'Max 15 coins simultaneously.',
    'حداکثر ۱۵ ارز هم‌زمان؛ ارز کمتر یعنی سرعت بیشتر و مصرف کمتر باتری (برای شروع ۶ تا ۸ ارز کافی است).': 'Max 15 coins; fewer coins mean faster updates and lower battery usage (6–8 recommended).',
    'ذخیره و اعمال': 'Save & Apply',
    '🎨 ظاهر': '🎨 Appearance',
    'تم': 'Theme', 'شب': 'Night', 'مشکی': 'Black', 'خاکستری': 'Gray', 'بنفش شب': 'Violet Night',
    'رنگ تأکید': 'Accent Color', 'آبی': 'Blue', 'سبز': 'Green', 'بنفش': 'Purple', 'کهربایی': 'Amber', 'صورتی': 'Pink', 'فیروزه‌ای': 'Cyan', 'زمردی': 'Emerald',
    'فونت': 'Font', 'پیش‌فرض': 'Default', 'سیستم': 'System', 'ساده': 'Clean', 'نوشتاری': 'Serif',
    'اندازه‌ی نوشته': 'Font Size', 'کوچک': 'Small', 'متوسط': 'Medium', 'بزرگ': 'Large',
    '🕘 تاریخچه هشدارها': '🕘 Alert History',
    'هنوز هشداری نبوده.': 'No alerts recorded yet.',
    '🔄 همگام‌سازی خودکار دستگاه‌های مدیر': '🔄 Admin Multi-Device Auto-Sync',
    'همگام‌سازی فوری الان': 'Sync Now',
    'پاک کردن رمز ذخیره‌شده': 'Clear Saved Key',
    '👥 کاربران موقت': '👥 Temporary Users',
    'ساخت حساب': 'Create Account',
    '🩺 وضعیت سیستم': '🩺 System Health',
    'بررسی': 'Check',

    /* تب پیام و هوش مصنوعی */
    '🤖 دستیار هوشمند': '🤖 AI Assistant',
    '💬 پیام به مدیر': '💬 Support Chat',
    '🤖 دستیار هوشمند GOLBIT': '🤖 GOLBIT AI Assistant',
    'متصل به داده زنده': 'Live Data Connected',
    'تحلیل لحظه‌ای ارزها، بازار ایران و حباب طلا، محاسبه ریسک و حجم، وضعیت موتور یادگیری و راهنمای برنامه.': 'Live crypto analysis, risk & position sizing, learning engine status, and app guide.',
    'ارسال': 'Send',
    'پاک کردن گفتگو': 'Clear Chat',
    'تحلیل لحظه‌ای بیت‌کوین': 'Live Bitcoin Analysis',
    'وضعیت دلار و حباب طلا': 'Gold & Macro Status',
    'گزارش یادگیری و ریسک': 'Learning & Risk Report',
    'محاسبه حجم با سرمایه من': 'Calculate Position Size',
    'راهنمای اشتراک و تلگرام': 'Subscription & Telegram Guide',

    /* اشتراک و وضعیت */
    'اشتراک نداری': 'No Active Subscription',
    'سالانه': 'Annual', 'سه‌ماهه': 'Quarterly', 'ماهانه': 'Monthly',
    'ادامه': 'Continue', 'فعلاً نه، بعداً': 'Maybe Later',
    '✅ پرداخت کردم، بررسی کن': '✅ I Paid, Verify',
    'تغییر پلن': 'Change Plan', 'بستن': 'Close',
    'کپی': 'Copy', 'کپی شد ✓': 'Copied ✓', 'بازیابی': 'Restore', 'ورود': 'Login',
    '🔒 بدون اشتراک · خرید': '🔒 Free Mode · Upgrade',
    '👑 مدیر': '👑 Admin',
    'همه‌ی اتصال‌ها سالم است': 'All connections healthy',
    '✅ همه‌ی اتصال‌ها سالم است': '✅ All connections healthy',
    'هشدارهای فنی': 'Technical Alerts',
    'داده: بایننس، CoinGecko، mempool.space، نوبیتکس. ابزار تحلیلی است، نه توصیه مالی؛ همیشه حد ضرر بگذار.': 'Data: Binance, CoinGecko, mempool.space. Analytical tool only, not financial advice; always use a Stop Loss.',
    '«طمع به خاک فرو می‌برد حریصان را»': '"Greed buries the reckless."',
    'قبل از شروع': 'Before You Start',
    'خواندم و می‌پذیرم': 'I have read and agree'
  };

  /* ۳. الگوهای هوشمند برای متن‌های پویا (موتور کوانت، ویجت‌ها، دلایل، اعداد) */
  const EN_PATTERNS = [
    [/هشدار صوتی و اعلان سیگنال معتبر \(اسکنر و اسکالپ\): روشن/g, 'Sound & Push Alerts (Scanner & Scalp): ON'],
    [/هشدار صوتی و اعلان سیگنال معتبر \(اسکنر و اسکالپ\): خاموش/g, 'Sound & Push Alerts (Scanner & Scalp): OFF'],
    [/موتور خودکار کوانت/g, 'Auto Quant Engine'],
    [/آماده‌باش/g, 'STANDBY'],
    [/رژیم بازار:/g, 'Market Regime:'],
    [/رژیم:/g, 'Regime:'],
    [/بازار رنج/g, 'Range Market'],
    [/روند صعودی/g, 'Uptrend'],
    [/روند نزولی/g, 'Downtrend'],
    [/کندل برگشتی صعودی/g, 'Bullish Reversal Candle'],
    [/کندل برگشتی نزولی/g, 'Bearish Reversal Candle'],
    [/چرخش RSI از ناحیه‌ی اشباع/g, 'RSI Turn from Extreme Zone'],
    [/داشبورد یادگیری پویا/g, 'Dynamic Learning Dashboard'],
    [/داشبورد یادگیری/g, 'Learning Dashboard'],
    [/وضعیت بازار:/g, 'Market Status:'],
    [/امتیاز تا ماشه/g, 'pts to trigger'],
    [/مانع اصلی:/g, 'Top Blocker:'],
    [/در کمین سیگنال/g, 'Near Trigger'],
    [/آنلاین/g, 'Online'],
    [/\(۲۴ساعت\)/g, '(24h)'],
    [/\(متصل\)/g, '(Connected)'],
    [/\(مشکل در اتصال\)/g, '(Connection Issue)'],
    [/سیگنال معتبر/g, 'Valid Signal(s)'],
    [/سیگنال اسکالپ/g, 'Scalp Signal(s)'],
    [/بدون سیگنال · /g, 'No Signal · '],
    [/همه ارزها/g, 'All Coins'],
    [/ارزها/g, 'Coins'],
    [/ارز\)/g, 'coins)'],
    [/ارز$/g, 'coins'],
    [/پیشنهادهای اخیر/g, 'Recent Setups'],
    [/بایاس بازار:/g, 'Market Bias:'],
    [/صعودی/g, 'Bullish'],
    [/نزولی/g, 'Bearish'],
    [/خنثی/g, 'Neutral'],
    [/قدرت /g, 'Score '],
    [/امتیاز /g, 'Score '],
    [/فقط مشاهده/g, 'Watch Only'],
    [/انقضا ۲۰ دقیقه/g, 'Expires in 20m'],
    [/انقضا/g, 'Expires'],
    [/اعتبار:/g, 'Validity:'],
    [/ساعت تهران:/g, 'Tehran Time:'],
    [/جریان /g, 'Flow '],
    [/قیمت /g, 'Price '],
    [/دفتر /g, 'Book '],
    [/مشتقات /g, 'Deriv '],
    [/اسکالپ/g, 'Scalp'],
    [/اسکنر/g, 'Scanner'],
    [/اجماع/g, 'Consensus'],
    [/تتر/g, 'USDT'],
    [/روز مانده/g, 'days left'],
    [/ساعت مانده/g, 'hrs left'],
    [/آزمایشی:/g, 'Trial:'],
    [/اشتراک:/g, 'Pro:'],
    [/نسخه /g, 'Version '],
    [/دقیقه پیش/g, 'm ago'],
    [/ثانیه پیش/g, 's ago'],
    [/از ۱۵/g, 'of 15'],
    [/از ۱۶/g, 'of 16'],
    [/معامله/g, 'trades'],
    [/وین‌ریت /g, 'Win Rate '],
    [/واحد$/g, 'units'],
    [/سرمایه\)/g, 'capital)'],
    [/خروج پله‌ای:/g, 'Partial Exit:'],
    [/سپس SL به سربه‌سر/g, 'Then move SL to Breakeven'],
    [/آخرین تأیید/g, 'Last Confirmed'],
    [/اولین مشاهده/g, 'First Seen'],
    [/چرا هشدار نشد/g, 'Why Not Alerted'],
    [/معتبر بود/g, 'Was Valid'],
    [/مشاهده/g, 'Watch'],
    [/حداکثر ورود/g, 'Max Entry'],
    [/ورود/g, 'Entry'],
    [/تأیید/g, 'Confirmed'],
    [/گیت‌ها/g, 'Gates'],
    [/گیت/g, 'Gate'],
    [/مسدود/g, 'Blocked'],
    [/فعال/g, 'Active'],
    [/غیرفعال/g, 'Inactive'],
    [/به‌روزرسانی/g, 'Update'],
    [/در حال بارگذاری/g, 'Loading'],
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
          else if (el.id === 'proxyUrl') el.placeholder = 'Worker URL (e.g. https://api.example.com)';
          else if (el.id === 'notifyKey') el.placeholder = 'Telegram Notify Key (optional)';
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
      const gBox = document.querySelector('#tp-guide .gd');
      if (gBox) gBox.innerHTML = GUIDE_EN;
      const aBox = document.querySelector('#tp-about .gd');
      if (aBox) aBox.innerHTML = ABOUT_EN;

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
      /* بازبینی دوره‌ای سبک برای ویجت‌های بیرونی مثل موتور کوانت */
      setInterval(() => walkAndTranslate(document.body), 1500);
    }
  }

  window.GL_I18N = { getLang: () => lang, translateText, EN_EXACT };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyLang);
  else applyLang();
})();
