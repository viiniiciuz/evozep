/* Evozep — aplica o tema (Automático / Claro / Escuro) antes de a página aparecer */
(function(){
  var K="evozep-tema";
  function get(){try{return localStorage.getItem(K)||"auto"}catch(e){return "auto"}}
  function isDark(t){return t==="dark"||(t!=="light"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)}
  function apply(t){
    var r=document.documentElement;
    if(t==="light"||t==="dark")r.setAttribute("data-theme",t);else r.removeAttribute("data-theme");
    var m=document.querySelector('meta[name="theme-color"]');
    if(m)m.setAttribute("content",isDark(t)?"#121A23":"#E4ECF3");
  }
  window.EvozepTema={get:get,isDark:function(){return isDark(get())},set:function(t){try{localStorage.setItem(K,t)}catch(e){}apply(t)}};
  apply(get());
  try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){apply(get());if(window.EvozepTemaChanged)window.EvozepTemaChanged()})}catch(e){}
})();

/* Evozep — impede zoom por pinça e por toque duplo (o iPhone ignora user-scalable=no) */
(function(){
  var opt={passive:false};
  ["gesturestart","gesturechange","gestureend"].forEach(function(ev){
    document.addEventListener(ev,function(e){e.preventDefault()},opt);
  });
  document.addEventListener("touchmove",function(e){
    if(e.touches&&e.touches.length>1)e.preventDefault();
    else if(typeof e.scale==="number"&&e.scale!==1)e.preventDefault();
  },opt);
  var last=0;
  document.addEventListener("touchend",function(e){
    var now=Date.now();
    if(now-last<300){
      var t=e.target;
      if(!(t&&t.closest&&t.closest("input,textarea,select,[contenteditable]")))e.preventDefault();
    }
    last=now;
  },opt);
})();
