/* Chế độ giảm lag: phải được nạp TRƯỚC các script khác */
(function(){
  var root=document.documentElement,
      full=/[?&]full\b/.test(location.search),
      on=matchMedia('(pointer:coarse)').matches; /* điện thoại: bật, máy tính: tắt */

  /* 1. Canvas vẽ ở độ phân giải thấp hơn */
  var d=Object.getOwnPropertyDescriptor(window,'devicePixelRatio'),real=window.devicePixelRatio||1;
  try{Object.defineProperty(window,'devicePixelRatio',{configurable:true,get:function(){
    var v=d&&d.get?d.get.call(window):real;return on?Math.min(v,1):v;}});}catch(e){}

  /* 2. Bỏ phát sáng trên canvas */
  var P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype,
      sb=P&&Object.getOwnPropertyDescriptor(P,'shadowBlur');
  if(sb&&sb.set)Object.defineProperty(P,'shadowBlur',{configurable:true,get:sb.get,
    set:function(v){sb.set.call(this,on?0:v);}});

  /* Giới hạn 30 khung hình/giây, giữ cancelAnimationFrame hoạt động */
  var raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window),
      ids={},n=0,cur=-1,last=0,ok=true;
  window.requestAnimationFrame=function(cb){
    var id=++n;
    ids[id]=raf(function step(t){
      if(t!==cur){cur=t;ok=!on||t-last>=30;if(ok)last=t;}
      if(!ok){ids[id]=raf(step);return;}
      delete ids[id];cb(t);
    });
    return id;
  };
  window.cancelAnimationFrame=function(id){if(id in ids){caf(ids[id]);delete ids[id];}};

  /* 3. Tắt hiệu ứng CSS nặng */
  var css=document.createElement('style');
  css.textContent=
    'html.lite *,html.lite *::before,html.lite *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;text-shadow:none!important}'+
    'html.lite .orb{display:none!important}'+
    'html.lite .bento::before,html.lite .bento::after,html.lite .stick::before,html.lite .g,html.lite .pcw,'+
    'html.lite .big.bd .ly.f .col span,html.lite .tl.tin .pc,html.lite .tl.tin .pci img,html.lite .tl.tin .pci::before,'+
    'html.lite .fin.on .fin-bg img,html.lite .card-quan-trong .hfr::before,html.lite .card-quan-trong .hfr::after,'+
    'html.lite .fs-c .fc-ring,html.lite .mt-dm .r2,html.lite .rb,html.lite .mvi.on::before{animation:none!important}'+
    'html.lite *,html.lite *::before,html.lite *::after{filter:none!important}'+
    'html.lite .grain,html.lite .gridbg,html.lite .blk .ly:not(.f){display:none!important}'+
    'html.lite .blk{transform:none!important;transform-style:flat!important}'+
    'html.lite .flame,html.lite .hrt .hgrp,html.lite .hrt svg,html.lite .sp,html.lite .trk{animation:none!important}'+
    '#llbtn{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483647;'+
    'width:42px;height:42px;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid #fff5;background:#000a;color:#fff;cursor:pointer}'+
    'html.lite #llbtn{background:#ffd43b;color:#111}';
  document.head.appendChild(css);
  root.classList.toggle('lite',on);

  var btn=null;
  function set(v){
    on=v;root.classList.toggle('lite',on);
    if(btn)btn.setAttribute('aria-pressed',on);
    dispatchEvent(new Event('resize'));
  }

  /* Máy tính: Alt + W để bật/tắt (Ctrl + W bị trình duyệt giữ để đóng tab) */
  addEventListener('keydown',function(e){
    if(e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.repeat&&e.code==='KeyW'){e.preventDefault();set(!on);}
  },true);

  /* Nút chỉ hiện khi vào địa chỉ .../full */
  if(full)document.addEventListener('DOMContentLoaded',function(){
    btn=document.createElement('button');btn.id='llbtn';btn.type='button';
    btn.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 10-13h-7z"/></svg>';
    btn.setAttribute('aria-label','Chế độ giảm lag');btn.setAttribute('aria-pressed',on);
    btn.onclick=function(e){e.stopPropagation();set(!on);};
    document.body.appendChild(btn);
  });
})();
