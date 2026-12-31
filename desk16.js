(()=>{
 const host=document.querySelector('#tp-dash')
 if(!host)return
 const desk=document.createElement('section')
 desk.id='gb16';desk.className='card';desk.dir='rtl'
 desk.innerHTML=`<style>
 #gb16{padding:16px;line-height:1.8;min-width:0;overflow:hidden}
 #gb16 .bar16{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}
 #gb16 :is(input,button,select){background:var(--panel,#142339);color:var(--text,#eee);font:inherit;border:1px solid #64748b70;border-radius:9px;padding:7px;max-width:100%}
 #gb16 button{cursor:pointer}#gb16 button:hover,#gb16 button.active{color:#071b24;background:#60d7bc}
 #gb16 table{border-collapse:collapse;white-space:nowrap;width:100%;font-size:12px;text-align:right}
 #gb16 td,#gb16 th{padding:6px 10px;border-bottom:1px solid #93a4ba38}
 #gb16 .sc16{max-height:310px;overflow:auto;margin-block:8px}#gb16 th{position:sticky;top:0;background:var(--panel,#142339)}
 #gb16 .grid16{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px}
 #gb16 label{display:flex;flex-direction:column;font-size:12px}#gb16 h4{margin:12px 0 4px}
 #gb16 .amount16{color:#45ccb1;font-size:19px;font-weight:bold;direction:ltr;text-align:right}
 #gb16 p{font-size:13px}#gb16 .err16{color:#faab64;overflow-wrap:anywhere}
 </style>
 <div class="bar16"><strong dir="ltr">GOLBIT / 16.4</strong><select aria-label="دوره گزارش"><option value="7">۷ روز</option><option value="30" selected>۳۰ روز</option><option value="90">۹۰ روز</option><option value="365">۳۶۵ روز</option></select><button id="reload16">به‌روزرسانی</button></div>
 <nav class="bar16"></nav><div role="status" class="err16"></div><div class="view16"></div>`
 host.prepend(desk)
 const nav=desk.querySelector('nav'),msg=desk.querySelector('[role=status]'),view=desk.querySelector('.view16'),period=desk.querySelector('select')
 const get=k=>localStorage.getItem(k)||'',adminKey=()=>sessionStorage.getItem('gl_adm')||(get('gl_adm_auto')==='1'?get('gl_adm_keep'):'')
 let tab='public',renderId=0
 const fmt=v=>v==null?'—':typeof v==='number'?Number(v.toFixed(4)).toLocaleString('en-US',{maximumFractionDigits:4}):String(v)
 const date=t=>t?new Date(t).toLocaleString('fa-IR'):'—'
 function node(tag,text='',parent=view,cls=''){const e=document.createElement(tag);e.textContent=text;e.className=cls;parent.append(e);return e}
 function btn(title,fn,parent=view){const b=node('button',title,parent);b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){msg.textContent=e.message}finally{b.disabled=false}};return b}
 function table(labels,rows,actions){
  if(!rows.length){node('p','هنوز رکوردی در این بازه وجود ندارد.');return}
  const tb=node('table','',node('div','',view,'sc16')),head=node('tr','',node('thead','',tb)),body=node('tbody','',tb)
  for(const l of labels)node('th',l,head)
  rows.forEach((row,i)=>{const tr=node('tr','',body);for(const x of row)node('td',fmt(x),tr);if(actions)actions(node('td','',tr),i)})
 }
 function download(name,data){const a=document.createElement('a');a.download=name+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
 async function api(path,data){
  const headers={'X-GB-Uid':get('gl_uid')}
  if(get('gbToken'))headers.Authorization='Bearer '+get('gbToken')
  if(adminKey()&&['arena','admin','watch','alerts164'].includes(path)&&GL_API==='https://api.sgzco.ir')headers['X-Key']=adminKey()
  if(data)headers['Content-Type']='application/json'
  const res=await fetch(GL_API+'/v16/'+path+'?days='+period.value,{headers,method:data?'POST':'GET',body:data?JSON.stringify(data):undefined,cache:'no-store',signal:AbortSignal.timeout(20000)})
  const r=await res.json();if(!res.ok)throw Error(r.error||'خطای دریافت');return r
 }
 function stats(r){
  node('p','از شروع ثبت نسخه ۱۶ • '+r.signals+' سیگنال • آخرین پایش '+date(r.lastTick))
  table(['موتور','بسته','مثبت','منفی','صفر','باز','ورود از دست رفته','وقفه','خالص R','EV','PF','افت R'],r.lines.map(x=>[x.mode,x.n,x.w,x.l,x.flat,x.open,x.missed,x.gaps,x.net,x.ev,x.pf,x.dd]))
  node('p','کارنامه شبیه‌سازی با قیمت میانی نمونه‌برداری‌شده، هزینه ۰٫۱۷٪ و فاندینگ فرضی ۰٫۰۱٪ در ۸ ساعت. وقفه‌های بیش از یک دقیقه از آمار بسته حذف می‌شوند. کوانت سرور ۱۵ دقیقه‌ای مستقل از نمایشگر مرورگر است. این اعداد سود واقعی مشتری نیستند.')
 }
 function portfolio(r){
  const {b,advice,history,tier,floating}=r,c=b.cfg
  node('h4','حساب مجازی • '+tier)
  node('div',fmt(b.balance)+' USDT   /   P&L '+fmt(floating),view,'amount16')
  node('p','موجودی تسویه‌شده و سود یا زیان شناور تقریبی • هیچ سفارشی به صرافی نمی‌رود. فعال‌سازی، فقط سیگنال‌های جدید را دنبال می‌کند.')
  table(['نماد','جهت','ورود','قیمت','حد','هدف','لیکویید تقریبی','مارجین'],b.pos.map(q=>[q.symbol,q.dir>0?'LONG':'SHORT',q.entry,q.mark,q.sl,q.tp,q.liq,q.margin]))
  const grid=node('div','',view,'grid16'),fields={}
  for(const [k,title] of Object.entries({cash:'سرمایه اولیه USDT',risk:'ریسک هر ورود ٪',leverage:'اهرم',max:'سقف پوزیشن',total:'سقف ریسک کل ٪',correlation:'سقف همبستگی ۰ تا ۱',fee:'کارمزد رفت و برگشت ٪',slip:'لغزش کل ٪',funding:'فاندینگ ۸ ساعت ٪',maintenance:'مارجین نگهداری ٪',delay:'تأخیر ورود ثانیه'})){
   const f=fields[k]=node('input','',node('label',title,grid));f.type='number';f.step='any';f.value=c[k]
  }
  const exit=node('select','',node('label','خروج',grid))
  for(const [value,text] of Object.entries({fixed:'ثابت',be:'سربه‌سر',trail:'دنباله‌رو',partial:'خروج نصف'}))node('option',text,exit).value=value
  exit.value=c.exit
  const sym=node('input','',node('label','نمادهای مجاز با کاما، خالی یعنی همه',view));sym.value=c.symbols.join(',');sym.placeholder='BTCUSDT,ETHUSDT'
  const checks=node('div','',view,'bar16')
  function check(k,v){const f=node('input','',node('label',k,checks));f.type='checkbox';f.checked=v;return f}
  const list=['scan','scalp','quant','radar'].map(k=>[k,check(k,c.engines.includes(k))])
  const enabled=check('ورود خودکار مجازی',c.auto)
  async function save(reset){
   const cfg={exit:exit.value,auto:enabled.checked,engines:list.filter(x=>x[1].checked).map(x=>x[0]),symbols:sym.value.toUpperCase().split(/[,،\s]+/).filter(Boolean)}
   for(const [k,f] of Object.entries(fields))cfg[k]=f.value===''?null:+f.value
   if(reset&&!confirm('موجودی مجازی بازنشانی شود؟ سوابق حفظ می‌شوند.'))return
   await api('book',{cfg,reset});await load()
  }
  const bar=node('div','',view,'bar16');btn('ذخیره تنظیمات',()=>save(false),bar);btn('بازنشانی موجودی',()=>save(true),bar)
  node('p','همبستگی بر اساس بازده ۵ دقیقه‌ای است. داده ناکافی، ورود هم‌جهت دوم را محدود می‌کند. عدد ۱ این فیلتر را خاموش می‌کند. توقف ورود خودکار معاملات باز را نمی‌بندد.')
  node('h4','دستیار ریسک')
  for(const a of advice)node('p',a)
  table(['زمان','موتور','نماد','وضعیت','خروج','سود USDT','موجودی'],history.map(x=>[date(x.t),x.mode,x.symbol,x.status||x.state,x.close,x.pnl,x.balance]))
  btn('دانلود سابقه حساب',()=>download('portfolio',r))
  if(['admin','elite'].includes(tier)){
   node('h4','API • فقط خواندن سیگنال‌ها')
   const field=node('input');field.readOnly=true;field.dir='ltr'
   btn('ساخت کلید جدید',async()=>{if(confirm('کلید قبلی لغو شود؟'))field.value=(await api('key',{revoke:false})).key})
   btn('لغو کلید',async()=>{await api('key',{revoke:true});field.value=''})
  }
 }
 function alertsPanel(r){
  node('h4','دفتر هشدارها و آزمون خروج • ۷ روز')
  node('p','browser هشدار مرورگر، server رکورد موتور سرور، base163 و paper164 شبیه‌سازی لیست انتظارند. history بازپخش قدیم و forward داده تازه است.')
  node('p','در انتظار '+r.pending+' • وقفه '+r.gaps+' • خطا '+r.errors+' '+r.last)
  if(typeof alerts164!=='undefined'){const [pending,bad]=alerts164.counts();node('p','ارسال‌نشده روی این دستگاه '+pending+' • ردشده '+bad)}
  table(['بازه','نوع','تعداد ۱۶.۳','تعداد ۱۶.۴','مشترک','میانگین ۱۶.۳ مشترک','میانگین ۱۶.۴ مشترک'],(r.paired||[]).map(x=>[x.phase,x.mode,x.n163,x.n164,x.matched,x.base.ev,x.next.ev]))
  table(['روش و منبع','آزمون','تعداد','برد ٪','خالص R','میانگین','پایه مشترک','افت'],r.groups.map(x=>[x.key,x.method,x.n,x.winPct,x.net,x.ev,x.pairedEV,x.dd]))
  table(['زمان','منبع','نماد','نوع','ورود','هدف اول','حد','بیشینه R','نتیجه ثابت R','۱۶.۴'],r.recent.map(x=>[date(x.t),x.origin,x.sym,x.mode,x.p.e,x.p.a,x.p.s,x.result?.fixed?.mfe,x.result?.fixed?.r,x.result?.v164?.r]))
  btn('دریافت گزارش',()=>download('alerts164',r))
 }
 function watchPanel(r){
  const reasons={quality:'امتیاز',room_after_cost:'فضای خالص',risk_distance:'فاصلهٔ توقف',await_trigger:'منتظر تأیید',pullback:'برگشت و تأیید',breakout:'شکست سطح',continuation:'ادامه روند',deadline:'پایان مهلت',stop:'ابطال قیمت',changed:'تغییر مدل یا جهت یا بازار',weak:'افت قدرت',stale:'وقفهٔ داده'}
  node('h4','لیست انتظار پایه ۱۶.۳ • برای مقایسه دفتر هشدار ۱۶.۴ را ببین')
  node('p','آخرین بررسی '+date(r.last)+' • تأخیر در تسویه '+r.pending+' • وقفه '+r.gaps+' • خطا '+r.errors)
  node('p','تأیید این فهرست یک ورود مجازی است. برای دیدن آخرین وضعیت، به‌روزرسانی را بزن.')
  const group=(st,title)=>{
   const a=r.active.filter(x=>x.state===st)
   node('h4',title+' ('+a.length+')')
   table(['نماد','موتور','جهت','رژیم','امتیاز وزنی','رویداد','قیمت','سطح مرجع','پایان'],a.map(x=>[x.sym,x.mode,x.dir===1?'LONG':'SHORT',x.regime,x.quality,reasons[x.reason]||x.reason,x.price,x.level??x.plan?.a,date(x.until)]))
  }
  group('waiting','زیر نظر');group('confirmed','تأییدهای اخیر در افق ارزیابی')
  node('h4','مقایسهٔ هفت روز اخیر • بازده خالص به واحد ریسک')
  node('p','history داده‌های قبل از نصب و forward مشاهدات جدید است. fixed همان ورود ۱۶.۳ با خروج ثابت است. combined ترکیب مجازی روش قبلی و فهرست با اولویت روش قبلی در زمان برابر است. تصمیم مربوط به این ترکیب است.')
  table(['گروه','روش','تعداد','برد ٪','میانگین','خالص','افت','تصمیم'],r.comparison.flatMap(g=>['v162','fixed','v163','combined'].map(k=>[g.key,k,g[k].n,g[k].winPct,g[k].ev,g[k].net,g[k].dd,g.decision])))
  node('h4','ورودهای اضافه • ارزیابی زمانی')
  node('p','در هر گروه، ۲۰ نتیجهٔ قبلی برای انتخاب ۱۰ مورد بعدی بررسی می‌شود. تعداد صفر یعنی هنوز نتیجهٔ انتخاب‌شده نداریم.')
  table(['گروه','کل','دوره','آزمون','میانگین آزمون','انتخاب','میانگین انتخاب'],(r.study||[]).map(z=>[z.key,z.n,z.folds,z.held.n,z.held.ev,z.selected.n,z.selected.ev]))
  table(['دوره','وضعیت','علت','تعداد تغییر'],r.events.map(z=>[z.phase,z.state,reasons[z.reason]||z.reason,z.n]))
  btn('ذخیرهٔ گزارش',()=>download('watch163',r))
 }
 function admin(r){
  btn('لیست انتظار هوشمند ۱۶.۴',()=>{tab='watch';return load()})
  btn('آزمایشگاه ۱۶.۲ • مقایسه هفت روز اخیر',async()=>{
   const id=renderId,x=await api('arena')
   if(id!==renderId)return
   view.replaceChildren()
   node('h4','مقایسهٔ شبیه‌سازی پیش از محدودیت ارسال')
   node('p','زمان آخرین بررسی '+date(x.last)+' • خطا '+x.errors+' • هر مشاهده ممکن است با مشاهده قبلی هم‌پوشانی داشته باشد. بازده به واحد ریسک است.')
   table(['موتور','بررسی','ثبت','کامل','بدون طرح','ناقص'],x.coverage.map(c=>[c.mode,c.observed,c.recorded,c.complete,c.noPlan,c.gaps]))
   table(['گروه','روش','تعداد','برد ٪','میانگین R','افت R','موارد مشترک','قبلی','جدید'],x.comparison.map(z=>[z.key,z.name,z.n,z.winPct,z.ev,z.dd,z.paired,z.pairedBase,z.pairedNew]))
   node('h4','اعتبارسنجی بدون هم‌پوشانی در هر گروه')
   table(['گروه','روز','تعداد قبلی','تعداد جدید','R قبلی','R جدید','نتیجه'],x.forward.map(z=>[z.key,z.days,z.base.n,z.candidate.n,z.base.ev,z.candidate.ev,z.decision]))
   table(['نوع هشدار اسکالپ','تعداد'],x.delivery.map(z=>[z.decision,z.n]))
   table(['موتور','علت رد','تعداد'],x.reasons.map(z=>[z.mode,z.reason,z.n]))
   btn('ذخیره گزارش',()=>download('golbit162',x))
   btn('بازگشت',load)
  })
  node('p','۳۰ روز • صاحبان فاکتور '+r.conversion.buyers+' • خریدار '+r.conversion.paid+' • پایان آخرین اعتبار فاکتور '+r.churn.expired)
  table(['پلن','خرید','دریافت ناخالص USDT'],r.plans.map(x=>[x.plan,x.n,x.gross]))
  node('h4','پیگیری مشتریان')
  const edit=(row,invoice)=>async()=>{
    const choices=invoice?'review, resolved, refund_requested':'new, followup, active, support, lost'
    const stage=prompt(choices,row.stage||row.state||(invoice?'review':'followup'));if(!stage)return
    const note=prompt('یادداشت داخلی',row.note||'');if(note==null)return
    await api('admin',{[invoice?'invoice':'id']:row.id,stage,note});await load()
  }
  table(['مشتری','پلن','انقضا','مرحله','یادداشت',''],r.people.map(x=>[x.name,x.tier,date(x.until),x.stage,x.note]),(cell,i)=>btn('ویرایش',edit(r.people[i],false),cell))
  node('h4','فاکتورهای اخیر • ثبت پیگیری پول منتقل نمی‌کند')
  table(['فاکتور','زمان','تتر','تسویه','TXID','پیگیری','یادداشت',''],r.payments.map(x=>[x.id,date(x.issued),x.amount,date(x.paid_at),x.tx,x.state,x.note]),(cell,i)=>btn('ثبت',edit(r.payments[i],true),cell))
  node('h4','تلگرام • نتیجه پذیرش سرویس');table(['وضعیت','تعداد'],r.queue.map(x=>[x.state,x.n]))
 }
 async function load(){
  const id=++renderId;msg.textContent='در حال دریافت…';view.replaceChildren()
  for(const b of nav.children)b.classList.toggle('active',b.dataset.tab===tab)
  try{
   const r=await api(tab==='research'?'book':tab)
   if(id!==renderId)return
   msg.textContent=''
   if(tab==='public')stats(r)
   if(tab==='book')portfolio(r)
   if(tab==='admin')admin(r)
   if(tab==='alerts164')alertsPanel(r)
   if(tab==='watch')watchPanel(r)
   if(tab==='ledger'){
    table(['زمان','شناسه','نماد','ورود','حد','هدف','نسخه','خروج','نتیجه R'],r.rows.map(x=>[date(x.t),x.id,x.symbol,x.entry,x.sl,x.tp,x.version,x.trade?.status||x.result,x.r]))
    btn('خروجی تا ۲۰۰۰ سیگنال',()=>download('ledger',r))
   }
   if(tab==='research'){
    stats(r.report);node('h4','مقایسه روی معاملات مشترک')
    table(['سیاست','تأخیر هدف','تأخیر میانگین','نمونه','EV پایه','EV جدید','افت R'],r.report.comparisons.map(x=>[x.policy,x.delay,x.meanDelay,x.n,x.control,x.ev,x.dd]))
    node('h4','مدل پایه و روش خروج رقیب')
    node('p','از ۱۰۰ معامله مشترک به بعد، انتخاب روش روی بخش قدیمی و مقایسه روی ۳۰٪ انتهایی انجام می‌شود. review فقط نامزد بازبینی دستی است.')
    table(['موتور','مشترک','آموزش','آزمون','رقیب','EV ثابت','EV رقیب','تصمیم'],r.report.challenges.map(x=>[x.mode,x.eligible,x.train,x.test,x.challenger,x.base,x.ev,x.state]))
    table(['گروه','نمونه','مثبت','منفی','EV','افت R'],r.report.groups.map(x=>[x.name,x.n,x.w,x.l,x.ev,x.dd]))
    node('p','gold یعنی هم‌جهتی ثبت‌شده اسکنر و اسکالپ. مقایسه‌های سایه وزن یا ضریب زنده را تغییر نمی‌دهند. اعداد تأخیر بر حسب ثانیه‌اند.')
    btn('دانلود تحلیل',()=>download('comparison',r.report))
   }
  }catch(e){if(id===renderId)msg.textContent=e.message}
 }
 for(const [k,name] of Object.entries({public:'کارنامه',book:'سبد مجازی',ledger:'دفتر سیگنال',research:'مقایسه روش‌ها',admin:'مدیریت',alerts164:'دفتر هشدار ۱۶.۴',watch:'لیست انتظار ۱۶.۴'})){
  if(['admin','watch','alerts164'].includes(k)&&!adminKey()&&get('gl_isadm')!=='1')continue
  btn(name,()=>{tab=k;return load()},nav).dataset.tab=k
 }
 period.onchange=load;desk.querySelector('#reload16').onclick=load
 load()
})()
