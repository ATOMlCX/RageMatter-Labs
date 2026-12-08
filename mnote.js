/* v10: restore scroll after the motion-setting reload, and show the one-time reduce-motion note. */
(function(){
try{var y=sessionStorage.getItem('rm-scroll');if(y!==null){sessionStorage.removeItem('rm-scroll');var n=+y;var go=function(){scrollTo(0,n)};addEventListener('load',function(){setTimeout(go,300);setTimeout(go,1200)})}}catch(e){}
if(!window.__RMOS)return;
try{if(sessionStorage.getItem('rm-note-x'))return}catch(e){}
function show(){
var n=document.createElement('div');n.className='mnote';n.setAttribute('role','region');n.setAttribute('aria-label','Motion setting');
n.innerHTML='<p>Animations are paused because your device is set to reduce motion (common on laptops in battery saver).</p><button type="button" class="on">Turn animations on</button><button type="button" class="x">Keep off</button>';
n.querySelector('.on').onclick=function(){try{localStorage.setItem('rm-motion','on');sessionStorage.setItem('rm-scroll',String(scrollY))}catch(e){}location.reload()};
n.querySelector('.x').onclick=function(){try{sessionStorage.setItem('rm-note-x','1');localStorage.setItem('rm-motion','off')}catch(e){}n.remove()};
document.body.appendChild(n)}
show();
})();
