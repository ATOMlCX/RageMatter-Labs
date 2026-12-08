/* v10: subtle pointer tilt on large headings. transform only; no CSS variables on :root.
   Runs only on large fine-pointer screens with no reduced-motion preference, and never when MOTION is off. */
(function(){
var mq=matchMedia('(min-width:1000px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
var SEL='.wordmark,.s1 .big,.mega,.wm',vis=new Set(),raf=0,px=0,py=0,idle=0,bound=0;
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?vis.add(e.target):(vis.delete(e.target),e.target.style.transform='')})},{threshold:0});
function on(){return mq.matches&&!(window.__RM&&window.__RM())}
function mark(){document.querySelectorAll(SEL).forEach(function(e){if(!e._x&&!e.closest('[aria-hidden="true"]')){e._x=1;e.classList.add('x3d');io.observe(e)}})}
function reset(){vis.forEach(function(e){e.style.transform='';e.classList.remove('live')})}
function tick(){raf=0;if(!on()){reset();return}
var t='perspective(1100px) rotateX('+(-py*3).toFixed(2)+'deg) rotateY('+(px*4).toFixed(2)+'deg)';
vis.forEach(function(e){e.classList.add('live');e.style.transform=t});
clearTimeout(idle);idle=setTimeout(function(){vis.forEach(function(e){e.classList.remove('live')})},1500)}
function move(e){if(!on())return;px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;if(!raf)raf=requestAnimationFrame(tick)}
function bind(){if(bound)return;bound=1;addEventListener('pointermove',move,{passive:true})}
function init(){mark();bind()}
var root=document.getElementById('root')||document.body;
new MutationObserver(mark).observe(root,{childList:true,subtree:true});
(mq.addEventListener?mq.addEventListener('change',function(){if(!mq.matches)reset()}):0);
init();
})();
