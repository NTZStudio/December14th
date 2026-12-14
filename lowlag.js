/* Chế độ giảm lag: phải được nạp TRƯỚC các script khác */
(function(){
  var root=document.documentElement,KEY='lowlag',on=false;
  try{var s=localStorage.getItem(KEY);
    on=s!==null?s==='1':(navigator.deviceMemory||8)<=3;}catch(e){}

  /* 1. Canvas vẽ ở độ phân giải thấp hơn */
  var d=Object.getOwnPropertyDescriptor(window,'devicePixelRatio'),real=window.devicePixelRatio||1;
  try{Object.defineProperty(window,'devicePixelRatio',{configurable:true,get:function(){
    var v=d&&d.get?d.get.call(window):real;return on?Math.min(v,1):v;}});}catch(e){}

  /* 2. Bỏ phát sáng trên canvas */
  var P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype,
      sb=P&&Object.getOwnPropertyDescriptor(P,'shadowBlur');
  if(sb&&sb.set)Object.defineProperty(P,'shadowBlur',{configurable:true,get:sb.get,
    set:function(v){sb.set.call(this,on?0:v);}});

  /* 3. Tắt hiệu ứng CSS nặng */
  var css=document.createElement('style');
  css.textContent=
    'html.lite *,html.lite *::before,html.lite *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;text-shadow:none!important}'+
    'html.lite .orb{display:none!important}'+
    'html.lite .bento::before,html.lite .bento::after,html.lite .stick::before,html.lite .g,html.lite .pcw,'+
    'html.lite .big.bd .ly.f .col span,html.lite .tl.tin .pc,html.lite .tl.tin .pci img,html.lite .tl.tin .pci::before,'+
    'html.lite .fin.on .fin-bg img,html.lite .card-quan-trong .hfr::before,html.lite .card-quan-trong .hfr::after,'+
    'html.lite .fs-c .fc-ring,html.lite .mt-dm .r2,html.lite .rb,html.lite .mvi.on::before{animation:none!important}'+
    '#llbtn{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147483647;'+
    'padding:7px 11px;border-radius:99px;border:1px solid #fff5;background:#000a;color:#fff;font:600 12px system-ui,sans-serif;cursor:pointer}';
  document.head.appendChild(css);
  root.classList.toggle('lite',on);

  document.addEventListener('DOMContentLoaded',function(){
    var b=document.createElement('button');b.id='llbtn';b.type='button';
    function label(){b.textContent=on?'⚡ Giảm lag: Bật':'⚡ Giảm lag: Tắt';b.setAttribute('aria-pressed',on);}
    b.onclick=function(e){
      e.stopPropagation();on=!on;root.classList.toggle('lite',on);label();
      try{localStorage.setItem(KEY,on?'1':'0');}catch(x){}
      dispatchEvent(new Event('resize'));
    };
    label();document.body.appendChild(b);
  });
})();
