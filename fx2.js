/* v10: studio stamp "typed-in" reveal. Purely visual (CSS clip-path); the real text is never changed,
   so screen readers and keyboard users always get stable text. Occasional: once on first view, then at most every 8s on pointer hover. */
(function(){
function calm(){return window.__RM&&window.__RM()}
var COOL=8000;
function run(el){
  if(calm()||el._run||(el._t&&performance.now()-el._t<COOL))return;
  el._run=1;el._t=performance.now();el.classList.add('sc-run');
  var done=function(){el._run=0;el.classList.remove('sc-run');el.removeEventListener('animationend',done)};
  el.addEventListener('animationend',done);setTimeout(done,700)}
document.addEventListener('pointerover',function(e){
  if(e.pointerType==='touch')return;
  var t=e.target.closest&&e.target.closest('.stamp');
  if(!t||(e.relatedTarget&&t.contains(e.relatedTarget)))return;run(t)});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){io.unobserve(en.target);run(en.target)}})},{threshold:.6});
var root=document.getElementById('root');
function scan(){document.querySelectorAll('.stamp:not([data-sc])').forEach(function(s){s.setAttribute('data-sc','1');io.observe(s)})}
if(root){new MutationObserver(scan).observe(root,{childList:true,subtree:true});scan()}
})();
