/* ===== CẢNH CUỐI (ảnh zoom): dựng chữ theo CFG.zscene, dùng chung cho index.html và editor-canh-cuoi.html ===== */
(function(){
  var FONTS={
    sys:'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
    black:'"Arial Black","Segoe UI Black",Impact,system-ui,sans-serif',
    serif:'Georgia,"Times New Roman",serif',
    mono:'ui-monospace,Consolas,"Courier New",monospace',
    round:'"Trebuchet MS","Segoe UI",system-ui,sans-serif',
    bric:'"Bricolage Grotesque",system-ui,sans-serif'
  };
  var CSS=''+
  '#zmin{display:block;container-type:inline-size}.zst{container-type:inline-size}'+
  '.zi{position:absolute;white-space:pre;text-align:center;line-height:1;margin:0;pointer-events:none;font-size:calc(var(--s,10)*1cqw);color:var(--c,#fff);opacity:0;scale:1.25;'+
  'transform:translate(var(--tx,-50%),-50%) perspective(var(--p,900px)) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) rotateZ(var(--rz,0deg));transform-origin:var(--ax,50%) 50%;'+
  'will-change:transform,opacity;transition:opacity .9s ease,scale 1.1s cubic-bezier(.2,.8,.2,1),translate 1.1s cubic-bezier(.2,.8,.2,1),rotate 1.1s cubic-bezier(.2,.8,.2,1)}'+
  /* hiệu ứng VÀO (it.an): trạng thái bắt đầu của từng kiểu; trạng thái "on" bên dưới đưa về nguyên vị trí */
  '.zi[data-an=up]{translate:0 .7em;scale:1}.zi[data-an=down]{translate:0 -.7em;scale:1}.zi[data-an=left]{translate:-1.6em 0;scale:1}.zi[data-an=right]{translate:1.6em 0;scale:1}'+
  '.zi[data-an=zoom]{scale:.3}.zi[data-an=pop]{scale:2.4}.zi[data-an=spin]{scale:.5;rotate:-28deg}.zi[data-an=none]{scale:1;transition:none}'+
  '.zv.on #zmin>.zi,.zst:not(.rep) .zi{opacity:var(--o,1);scale:1;translate:0 0;rotate:0deg;transition-delay:calc(.9s + var(--k,0)*.16s)}'+
  '.zsl.on .zi,.zst.rep.on .zi{opacity:var(--o,1);scale:1;translate:0 0;rotate:0deg;transition-delay:calc(.25s + var(--dl,0s) + var(--k,0)*.16s)}'+
  '.zst:not(.rep) .zi,.zst:not(.rep) .zback{transition-delay:0s!important}'+
  '.zst .zi,.zst .zback{pointer-events:auto;cursor:move;z-index:1}'+
  '.zi.zg{color:transparent;-webkit-background-clip:text;background-clip:text;background-image:linear-gradient(var(--ga,100deg),var(--c,#fff),var(--c2,#9fb4ff))}'+
  '.zi.zs{color:transparent;-webkit-background-clip:text;background-clip:text;background-size:260% 100%;background-image:linear-gradient(100deg,var(--c,#fff) 0%,var(--c,#fff) 38%,#fff 50%,var(--c2,#9fb4ff) 62%,var(--c2,#9fb4ff) 100%);animation:zShine 3.4s linear infinite}'+
  '.zi.zo{color:transparent;-webkit-text-stroke:var(--sw,2px) var(--sc,#fff)}'+
  '.zi.zf{animation:zFloat 4.6s ease-in-out infinite}.zi.zn{animation:zNeon 3s linear infinite}'+
  '.zi.sel,.zback.sel{outline:1px dashed #8fb0ff;outline-offset:.2em}'+
  '.zback{position:absolute;transform:translate(-50%,-50%);font-size:calc(var(--s,1)*1cqw);font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:var(--c,#fff);'+
  'padding:.9em 1.9em;border:0;border-radius:999px;cursor:pointer;pointer-events:auto;opacity:0;white-space:nowrap;font-family:ui-monospace,Consolas,monospace;'+
  'background:linear-gradient(135deg,rgba(255,255,255,.24),rgba(255,255,255,.06)),color-mix(in srgb,var(--bg,#080a14) 28%,transparent);'+
  '-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);'+
  'box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.12),0 12px 34px -12px rgba(0,0,0,.6);'+
  'text-shadow:0 1px 8px rgba(0,0,0,.35);transition:opacity .9s ease,filter .3s,box-shadow .3s}'+
  '.zback::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;'+
  'background:linear-gradient(135deg,rgba(255,255,255,.95),rgba(255,255,255,.14) 38%,rgba(255,255,255,.05) 62%,rgba(255,255,255,.6));'+
  '-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}'+
  '.zv.on .zback,.zst .zback{opacity:1;transition-delay:1.7s,0s,0s}.zst .zback{transition-delay:0s}'+
  '.zback:hover{filter:brightness(1.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -1px 0 rgba(255,255,255,.18),0 14px 40px -12px rgba(0,0,0,.65)}'+
  '.zback:active{transform:translate(-50%,-50%) scale(.97);filter:brightness(1.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.12),0 8px 24px -12px rgba(0,0,0,.6)}'+
  '.zbtn{transition:opacity .8s ease,scale 1s cubic-bezier(.2,.8,.2,1),translate 1s cubic-bezier(.2,.8,.2,1),rotate 1s cubic-bezier(.2,.8,.2,1),filter .3s,box-shadow .3s}'+
  '.zbtn[data-an=up]{translate:0 1.4em}.zbtn[data-an=down]{translate:0 -1.4em}.zbtn[data-an=left]{translate:-2.6em 0}.zbtn[data-an=right]{translate:2.6em 0}.zbtn[data-an=zoom]{scale:.2}.zbtn[data-an=pop]{scale:.2;rotate:-12deg}.zbtn[data-an=spin]{scale:.4;rotate:-180deg}'+
  '.zsl .zbtn,.zst .zbtn{z-index:2}.zsl.on .zbtn,.zst:not(.rep) .zbtn,.zst.rep.on .zbtn{opacity:1;scale:1;translate:0 0;rotate:0deg;transition-delay:calc(.6s + var(--dl,0s))}.zst.rep:not(.on) .zbtn{opacity:0}.zsl:not(.on) .zbtn{pointer-events:none}'+
  '.zsl.on .zbtn.zp,.zst:not(.rep) .zbtn.zp,.zst.rep.on .zbtn.zp{animation:zPulse 2s ease-out infinite;animation-delay:calc(1.6s + var(--dl,0s))}'+
  '@keyframes zPulse{0%{box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 12px 34px -12px rgba(0,0,0,.6),0 0 0 0 rgba(255,255,255,.5)}75%,100%{box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 12px 34px -12px rgba(0,0,0,.6),0 0 0 1.1em rgba(255,255,255,0)}}'+
  '@media (prefers-reduced-motion:reduce){.zbtn.zp{animation:none!important}}'+
  '@keyframes zFloat{50%{translate:0 -.09em}}@keyframes zNeon{0%,17%,23%,60%,100%{opacity:var(--o,1)}20%{opacity:.3}21%{opacity:.8}}@keyframes zShine{to{background-position:-260% 0}}'+
  '@media (prefers-reduced-motion:reduce){.zi{animation:none!important;transition:opacity .01s}}';
  var D={text:'',textPast:'',textNow:'',dyn:0,x:50,y:50,size:5,ax:'c',color:'#ffffff',color2:'#9fb4ff',sc:'#ffffff',sw:2,gc:'#6ea0ff',gb:.35,ec:'#1b2347',font:'sys',weight:800,ls:0,rx:0,ry:0,rz:0,p:900,o:1,fx:[],an:'fade',dl:0};
  var B={show:1,label:'Về trang đầu',x:50,y:93,size:.95,color:'#ffffff',bg:'#080a14'};
  function ins(){if(document.getElementById('zs-css'))return;var s=document.createElement('style');s.id='zs-css';s.textContent=CSS;document.head.appendChild(s)}
  function norm(it){for(var k in D)if(it[k]===undefined)it[k]=Array.isArray(D[k])?[]:D[k];return it}
  /* mốc đếm: scene.date (nếu có) > sinh nhật gần nhất (CFG.birth) > ngày gặp nhau.
     sinh nhật: tính ngày tới sinh nhật sắp tới và ngày đã qua kể từ sinh nhật vừa rồi, lấy mốc NÀO GẦN HƠN:
     gần sinh nhật sắp tới => "Còn n ngày"; vừa qua sinh nhật => "Đã qua n ngày". */
  function days(sc,fb,now,bd){
    var t0=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    if(sc.date&&sc.date.y){var n0=Math.round((new Date(sc.date.y,sc.date.m-1,sc.date.d)-t0)/864e5);return{n:Math.abs(n0),mode:n0>0?'future':n0<0?'past':'now'}}
    if(bd&&bd.month){
      var y=t0.getFullYear(),thisB=new Date(y,bd.month-1,bd.day),nextB=thisB>=t0?thisB:new Date(y+1,bd.month-1,bd.day),prevB=thisB<=t0?thisB:new Date(y-1,bd.month-1,bd.day),
          toN=Math.round((nextB-t0)/864e5),sinceP=Math.round((t0-prevB)/864e5);
      if(toN===0)return{n:0,mode:'now'};
      return toN<=sinceP?{n:toN,mode:'future'}:{n:sinceP,mode:'past'};
    }
    var d=fb&&fb.year?{y:fb.year,m:fb.month,d:fb.day}:null;if(!d)return null;
    var n=Math.round((new Date(d.y,d.m-1,d.d)-t0)/864e5);
    return{n:Math.abs(n),mode:n>0?'future':n<0?'past':'now'};
  }
  /* {dd} {mm} = ngày/tháng sinh nhật, {ord} = "17TH", {age} = số tuổi sắp tới, {LoiChuc} = cả lời chúc của năm, {LoiChuc.1} {LoiChuc.2}... = từng dòng (CFG.loiChuc) (truyền qua o.tok: loichuc + lc[]) */
  function tk(t,tok){return tok?String(t).replace(/\{\s*(dd|mm|ord|age|loichuc(?:\s*\.\s*\d+)?)\s*\}/gi,function(m,k){k=k.toLowerCase().replace(/\s/g,'');var q=k.match(/^loichuc\.(\d+)$/);if(q)return(tok.lc&&tok.lc[+q[1]-1]!==undefined)?tok.lc[+q[1]-1]:'';return tok[k]===undefined?m:tok[k]}):String(t)}
  function textOf(it,dd,force,tok){
    if(!it.dyn)return tk(it.text,tok);
    var mode=force||(dd&&dd.mode)||'future',n=force?12:(dd?dd.n:'?'),t=mode==='future'?it.text:mode==='past'?(it.textPast||it.text):(it.textNow||it.text);
    return tk(String(t).replace(/\{\s*n\s*\}/g,n),tok);
  }
  function filt(it){
    var f=['drop-shadow(0 .03em .09em rgba(0,0,0,.45))'],i,e=it.fx||[];
    if(e.indexOf('ext')>-1)for(i=1;i<=7;i++)f.push('drop-shadow('+(i*.011).toFixed(3)+'em '+(i*.011).toFixed(3)+'em 0 '+it.ec+')');
    if(e.indexOf('glow')>-1)f.push('drop-shadow(0 0 '+it.gb+'em '+it.gc+')');
    return f.join(' ');
  }
  function render(box,scene,o){
    o=o||{};ins();box.innerHTML='';
    var dd=days(scene,o.fallback,o.now||new Date(),o.bday);
    (scene.items||[]).forEach(function(raw,i){
      var it=norm(raw),el=document.createElement('div'),e=it.fx||[],cl='zi',ax=it.ax==='l'?'0%':it.ax==='r'?'100%':'50%';
      if(e.indexOf('shine')>-1)cl+=' zs';else if(e.indexOf('grad')>-1)cl+=' zg';
      if(e.indexOf('outline')>-1)cl+=' zo';if(e.indexOf('float')>-1)cl+=' zf';if(e.indexOf('neon')>-1)cl+=' zn';
      if(o.sel===i)cl+=' sel';
      el.className=cl;el.dataset.i=i;el.textContent=textOf(it,dd,o.mode,o.tok);if(it.an&&it.an!=='fade')el.dataset.an=it.an;
      var s=el.style;s.left=it.x+'%';s.top=it.y+'%';
      [['--s',it.size],['--c',it.color],['--c2',it.color2],['--sc',it.sc],['--sw',it.sw+'px'],['--rx',it.rx+'deg'],['--ry',it.ry+'deg'],['--rz',it.rz+'deg'],['--p',it.p+'px'],['--o',it.o],['--k',i],['--dl',(+it.dl||0)+'s'],['--ax',ax],['--tx','-'+ax]].forEach(function(a){s.setProperty(a[0],a[1])});
      s.fontFamily=FONTS[it.font]||FONTS.sys;s.fontWeight=it.weight;s.letterSpacing=it.ls+'em';s.filter=filt(it);
      box.appendChild(el);
    });
    (scene.btns||[]).forEach(function(bn,k){
      var bt=document.createElement('button');bt.type='button';bt.className='zback zbtn'+(bn.pulse?' zp':'')+(o.sel==='n:'+k?' sel':'');bt.dataset.i='n:'+k;if(bn.an&&bn.an!=='fade'&&bn.an!=='none')bt.dataset.an=bn.an;bt.textContent=bn.label||'Bấm';
      bt.style.left=(bn.x==null?50:bn.x)+'%';bt.style.top=(bn.y==null?85:bn.y)+'%';
      bt.style.setProperty('--s',bn.size||1.1);bt.style.setProperty('--c',bn.color||'#ffffff');bt.style.setProperty('--bg',bn.bg||'#080a14');bt.style.setProperty('--dl',(+bn.dl||0)+'s');
      if(o.onGo)bt.addEventListener('click',function(){o.onGo(bn)});box.appendChild(bt)});
    var b=scene.back;
    if(b){for(var k in B)if(b[k]===undefined)b[k]=B[k];
      if(b.show){var bt=document.createElement('button');bt.type='button';bt.className='zback'+(o.sel==='b'?' sel':'');bt.dataset.i='b';bt.textContent=b.label;
        bt.style.left=b.x+'%';bt.style.top=b.y+'%';bt.style.setProperty('--s',b.size);bt.style.setProperty('--c',b.color);bt.style.setProperty('--bg',b.bg);
        if(o.onBack)bt.addEventListener('click',o.onBack);box.appendChild(bt)}}
  }
  window.ZS={FONTS:FONTS,D:D,B:B,render:render,norm:norm,days:days,ins:ins};
})();
