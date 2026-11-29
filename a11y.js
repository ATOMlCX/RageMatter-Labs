/* Mobile menu: dialog semantics, focus moved in, Tab trapped, Escape closes,
   focus returns to the MENU button, page behind the drawer is inert. */
(function(){
var root=document.getElementById('root');if(!root)return;
var open=false,btn=null,drawer=null,inerted=[];
function has(el,keep){return keep.some(function(k){return el===k||el.contains(k)})}
function lock(keep){
  var seen=[];
  keep.forEach(function(k){var n=k;while(n&&n!==document.body){var p=n.parentNode;if(!p)break;
    Array.prototype.forEach.call(p.children,function(s){if(!has(s,keep)&&seen.indexOf(s)<0&&s.tagName!=='SCRIPT'){seen.push(s);s.setAttribute('inert','');s.setAttribute('aria-hidden','true')}});n=p}});
  inerted=seen}
function unlock(){inerted.forEach(function(s){s.removeAttribute('inert');s.removeAttribute('aria-hidden')});inerted=[]}
function ring(){return Array.prototype.slice.call(drawer.querySelectorAll('a[href],button')).concat([btn])}
function key(e){
  if(e.key==='Escape'){e.preventDefault();btn.click();return}
  if(e.key!=='Tab')return;
  var r=ring(),i=r.indexOf(document.activeElement);
  e.preventDefault();
  r[(i+(e.shiftKey?-1:1)+r.length)%r.length].focus()}
function onOpen(){
  btn=document.querySelector('.nav .menu');if(!btn)return;
  drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');drawer.setAttribute('aria-label','Site menu');
  lock([drawer,document.querySelector('header.nav')]);
  document.addEventListener('keydown',key,true);
  var f=drawer.querySelector('a[href]');if(f)f.focus()}
function onClose(){
  document.removeEventListener('keydown',key,true);unlock();
  /* Always return focus to the trigger, including Escape from a drawer link. */
  if(btn&&typeof btn.focus==='function')btn.focus()}
function check(){
  var d=document.getElementById('drawer');
  if(d&&!open){open=true;drawer=d;onOpen()}
  else if(!d&&open){open=false;drawer=null;onClose()}}
new MutationObserver(check).observe(root,{childList:true,subtree:true});
})();
