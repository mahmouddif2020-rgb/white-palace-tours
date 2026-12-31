/* White Palace: identify WhatsApp lead source (page/placement + inbound UTM). Number unchanged. */
(function(){
  var SITE='موقع وايت بالاس';
  function utm(){try{var q=new URLSearchParams(location.search),o={},s=sessionStorage.getItem('wp_utm');
    ['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(k){if(q.get(k))o[k]=q.get(k)});
    if(Object.keys(o).length)sessionStorage.setItem('wp_utm',JSON.stringify(o));else if(s)o=JSON.parse(s);
    return Object.keys(o).map(function(k){return k+'='+o[k]}).join('&');}catch(e){return ''}}
  function page(){var p=(location.pathname+' '+location.hash).toLowerCase();
    if(/umrah|programmes|programs/.test(p))return 'صفحة العمرة';
    if(/hajj/.test(p))return 'صفحة الحج';
    if(/flight|airline|ticket/.test(p))return 'صفحة الطيران';
    if(/visa/.test(p))return 'صفحة التأشيرات';
    if(/faq/.test(p))return 'الأسئلة الشائعة';
    if(/about/.test(p))return 'من نحن';
    if(/contact/.test(p))return 'اتصل بنا';
    if(/article|blog/.test(p))return 'المقالات';
    if(location.pathname==='/'||location.pathname==='')return 'الرئيسية';
    return location.pathname.replace(/^\/|\.html$/g,'');}
  function tag(a){try{var u=new URL(a.href);if(!/(^|\.)wa\.me$/.test(u.hostname))return;
    var t=(u.searchParams.get('text')||'').replace(/\s*\|\s*المصدر:[^|]*$/,'').trim();
    var label=((a.getAttribute('aria-label')||a.textContent||'').replace(/\s+/g,' ').trim());
    if(label.length>45||/^[0-9+ ]+$/.test(label))label='';
    var src='المصدر: '+SITE+' - '+page()+(label?' (زر: '+label+')':'');
    var m=utm();if(m)src+=' ['+m+']';
    u.searchParams.set('text',t?t+' | '+src:'استفسار من '+SITE+' - '+page()+' | '+src);
    a.href=u.toString();}catch(e){}}
  function run(){document.querySelectorAll('a[href*="wa.me/"]').forEach(tag)}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(a)tag(a)},true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  var n=0;new MutationObserver(function(){if(++n<200)setTimeout(run,300)}).observe(document.documentElement,{childList:true,subtree:true});
})();
