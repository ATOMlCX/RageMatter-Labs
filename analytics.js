/* Analytics readiness. No tracking happens until a real GA4 Measurement ID is set.
   Put it in GA_ID below (looks like 'G-XXXXXXXXXX'). Leave '' to keep analytics off. */
(function(){
var GA_ID='';
window.dataLayer=window.dataLayer||[];
window.__rmEvents=[];
window.rmTrack=function(name,params){
  params=params||{};window.__rmEvents.push({name:name,params:params});
  if(GA_ID&&window.gtag)window.gtag('event',name,params)};
if(GA_ID){
  window.gtag=function(){window.dataLayer.push(arguments)};
  window.gtag('js',new Date());window.gtag('config',GA_ID);
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_ID);document.head.appendChild(s)}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'',t=(a.textContent||'').trim().slice(0,40);
  if(h.indexOf('dc.gg/ragematterlabs')>-1){
    window.rmTrack(/apply/i.test(t)?'recruitment_cta_click':'discord_click',{label:t,page:location.pathname})}
  else if(h.indexOf('/projects/cruising-the-sea')>-1){window.rmTrack('project_cta_click',{label:t,page:location.pathname})}
  else if(/roblox\.com/.test(h)){window.rmTrack('project_cta_click',{label:t,page:location.pathname,target:'roblox'})}
},true);
})();
