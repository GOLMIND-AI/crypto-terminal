(()=>{
 const root=document.createElement('section')
 root.className='card';root.id='gblab';root.dir='rtl'
 root.innerHTML=`<style>#gblab{padding:16px;line-height:1.9}#gblab input,#gblab select{max-width:130px;padding:6px;background:var(--panel,#152039);color:inherit;border:1px solid #64748b;border-radius:8px}#gblab label{display:inline-flex;flex-direction:column;margin:6px}#gblab button{margin:5px 0}#gblab table{font-size:12px;width:100%;white-space:nowrap}#gblab td,#gblab th{padding:5px;text-align:center}#gblab svg{width:100%;height:94px}</style>
 <details><summary style="cursor:pointer;font-weight:bold">آزمایشگاه مجازی • GOLBIT 16.0</summary>
 <p>بازپخش معاملات بسته‌شده بدون ارسال سفارش. هر بار یک معامله و بدون مدل‌سازی اهرم. معاملات هم‌زمان جدا شمرده می‌شوند و در منحنی نمی‌آیند.</p>
 <label>موتور<select id="lbmode"><option value="scan">Scanner</option><option value="scalp">Scalper</option><option value="radar">Radar</option><option value="quant">Quant</option></select></label>
 <label>سرمایه USDT<input id="lbcap" type="number" value="10000"></label>
 <label id="lblimit">درصد ریسک یا تخصیص<input id="lbrisk" type="number" value="1" step=".1"></label>
 <label>هزینه ٪ رادار / کوانت<input id="lbfee" type="number" value=".17" step=".01"></label>
 <p class="m">اسکنر و اسکالپ با R خالص ثبت‌شده و درصد ریسک روی سرمایه محاسبه می‌شوند. برای رادار درصد تخصیص سرمایه است. کوانت از زمان نصب در همین مرورگر ذخیره می‌شود. برای تعیین نتیجه، بازپخش را اجرا کن. مبنا اولین کندل کامل یک‌دقیقه‌ای بعد از هشدار، هدف اول و اولویت حد ضرر است.</p>
 <button class="btn" id="lbrun">اجرای بازپخش</button><p role="status" id="lbinfo"></p>
 <div id="lbplot"></div><div style="overflow:auto;max-height:300px"><table><thead><tr><th>زمان</th><th>نماد</th><th>جهت</th><th>مدل</th><th>نتیجه</th><th>سرمایه</th></tr></thead><tbody></tbody></table></div>
 <button class="btn ghost" id="lbexport" hidden>دانلود گزارش JSON</button></details>`
 document.querySelector('#tp-dash')?.prepend(root)
 const el=id=>root.querySelector('#lb'+id),key=()=> 'gbq146_'+localStorage.getItem('gl_uid')
 const read=k=>JSON.parse(localStorage.getItem(k)||'[]')
 window.addEventListener('gb-quant',e=>{
   const q=e.detail,k=key()
   if(window.GL_PRO&&[q.entry,q.tp,q.sl,q.ttl].every(x=>Number.isFinite(x)&&x>0))
     localStorage.setItem(k,JSON.stringify([q,...read(k)].slice(0,500)))
 })
 async function quant(cost){
   const k=key(),all=read(k),todo=all.filter(q=>!q.end&&q.ts+q.ttl*60000<=Date.now()).reverse().slice(0,10)
   for(const q of todo){
     try{
       let start=Math.ceil(q.ts/60000)*60000
       const end=q.ts+q.ttl*60000,dir=q.dir==='LONG'?1:-1
       for(let i=0;i<8&&!q.end&&start+60000<=end;i++){
         const url='https://data-api.binance.vision/api/v3/klines?interval=1m&limit=1000&symbol='+encodeURIComponent(q.sym)+'&startTime='+start+'&endTime='+end
         const bars=await (await fetch(url,{signal:AbortSignal.timeout(8000)})).json()
         if(!bars.length)break
         for(const b of bars){
           if(+b[0]!==start)throw Error('gap')
           if(start+60000>end)break
           const [t,o,h,l,c]=b.map(Number)
           if(![o,h,l,c].every(x=>x>0&&Number.isFinite(x)))throw Error('invalid')
           const stop=dir>0?l<=q.sl:h>=q.sl,hit=dir>0?h>=q.tp:l<=q.tp
           start+=60000
           if(stop||hit||start+60000>end){
             q.exit=stop?(dir>0?Math.min(o,q.sl):Math.max(o,q.sl)):hit?q.tp:c
             q.end=start;break
           }
         }
       }
     }catch{}
   }
   const updated=read(k).map(q=>all.find(x=>x.ts===q.ts&&x.sym===q.sym)||q)
   localStorage.setItem(k,JSON.stringify(updated))
   return updated.map(q=>({t:q.ts,symbol:q.sym,direction:q.dir,version:q.model,end:q.end,r:((q.dir==='LONG'?1:-1)*(q.exit-q.entry)-cost*q.entry)/(Math.abs(q.entry-q.sl)+cost*q.entry)}))
 }
 el('run').onclick=async()=>{
   const cap=+el('cap').value,risk=+el('risk').value/100,cost=+el('fee').value/100,mode=el('mode').value
   const info=el('info'),body=root.querySelector('tbody')
   body.replaceChildren();el('plot').replaceChildren();el('export').hidden=true
   if(!window.GL_PRO){info.textContent='اشتراک فعال لازم است';return}
   if(!(cap>0&&cap<=1e10&&risk>0&&risk<=1&&cost>=0&&cost<1)){info.textContent='سرمایه و درصدها را بررسی کن';return}
   el('run').disabled=true;info.textContent='بررسی تاریخچه…'
   try{
     let rows
     if(mode==='quant')rows=await quant(cost)
     else{
       const r=await fetch(GL_API+'/lab/history',{signal:AbortSignal.timeout(15000)})
       if(!r.ok)throw Error()
       const d=await r.json()
       rows=mode==='radar'?d.radar:d.samples.filter(x=>x.mode===mode)
     }
     let bal=cap,peak=cap,dd=0,win=0,loss=0,until=0,skip=0,open=0
     const series=[cap],log=[]
     for(const x of rows.sort((a,b)=>a.t-b.t)){
       const net=mode==='radar'?x.ret-cost:x.r
       if(!Number.isFinite(net)||!(x.end>x.t)){open++;continue}
       if(x.t<until||bal<=0){skip++;continue}
       until=x.end;bal=Math.max(0,bal*(1+risk*net));peak=Math.max(peak,bal);dd=Math.max(dd,1-bal/peak)
       if(net>0)win++;if(net<0)loss++
       log.push({...x,net,bal});series.push(bal)
       const tr=body.insertRow(0)
       for(const v of [new Date(x.t).toLocaleString('fa-IR'),x.symbol,x.direction,x.version,mode==='radar'?(100*net).toFixed(2)+'%':net.toFixed(3)+'R',bal.toFixed(2)])tr.insertCell().textContent=v
     }
     info.textContent='کل '+rows.length+' • اجرا '+log.length+' • مثبت '+win+' • منفی '+loss+' • بدون تغییر '+(log.length-win-loss)+' • کنارگذاشته '+skip+' • باز یا ناقص '+open+' • سرمایه '+bal.toFixed(2)+' USDT • افت '+(dd*100).toFixed(2)+'٪'
     if(!rows.length)return
     const min=Math.min(...series),pts=series.map((v,i)=>[600*i/(series.length-1||1),95-90*(v-min)/(peak-min||1)].join(',')).join(' ')
     el('plot').innerHTML='<svg viewBox="0 0 600 100" preserveAspectRatio="none"><polyline points="'+pts+'" stroke="#28bcad" stroke-width="2" fill="none"/></svg>'
     el('export').hidden=false
     el('export').onclick=()=>{const a=document.createElement('a');a.download=mode+'-lab.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({mode,cap,risk,cost,rows,log})],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
   }catch{info.textContent='داده در دسترس نیست. ارتباط و اشتراک را بررسی کن.'}
   finally{el('run').disabled=false}
 }
})()
